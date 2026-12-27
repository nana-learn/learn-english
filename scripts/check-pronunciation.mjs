import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

// The answer must be the one sound / primary stress position unlike the other
// three. Confirm this independently of the question builder and of audio support.
export function checkPronunciation(context) {
  const {tracks, letters, pronunciationSets, pronunciationReport, spokenWord, soundExamples, isPronunciationGroup,
    emptyAttempt, restoreAttempt, score, missingIndex, hasPronunciationNotes} = runInContext(
    `({tracks,letters,pronunciationSets,pronunciationReport,spokenWord,soundExamples,isPronunciationGroup,
       emptyAttempt,restoreAttempt,score,missingIndex,hasPronunciationNotes})`, context);
  const previous = new Set();
  const signature = q => q.choices.map(spokenWord).sort().join('|');
  let eligible = 0, disputed = 0;
  for (const activity of [...tracks.exams,...tracks.drills]) {
    for (const group of activity.groups.filter(isPronunciationGroup)) {
      for (const q of group.questions) {
        assert(!q.models, 'Do not show predictions during exams');
        previous.add(signature(q));
        assert(q.choices.every(c => /^[a-z-]+$/i.test(spokenWord(c))), activity.id);
        if (q.key === '?') disputed++;
        else eligible++;
      }
    }
  }
  assert.equal(eligible, 196);
  assert.equal(disputed, 12);
  assert.equal(tracks.pronunciation.length, 12);
  const seen = new Set();
  for (const [i,a] of tracks.pronunciation.entries()) {
    assert.equal(a.id, `am-${i+1}`);
    assert(a.focus && a.count === 4);
    assert.deepEqual(Array.from(a.groups, g => [g.type,g.questions.length]), [['sound',2],['stress',2]]);
    for (const [n,q] of a.questions.entries()) {
      const ref = `${a.id} Q${n+1}`;
      const type = n < 2 ? 'sound' : 'stress';
      const row = pronunciationSets[i][type][n%2];
      assert.equal(row.length, n < 2 ? 6 : 5, ref);
      assert(!previous.has(signature(q)), `Already in a paper: ${ref}`);
      assert.equal(q.models.length, 4, ref);
      const counts = new Map();
      for (const [j,word] of q.models.entries()) {
        assert.equal(word.choice, q.choices[j]);
        const plain = spokenWord(word.choice);
        assert(/^[a-z]+$/i.test(plain) && !seen.has(plain), plain);
        seen.add(plain);
        assert(word.ipa && !/[\[\]\s]/.test(word.ipa) && word.buttons[word.target], plain);
        assert.equal(new Set(word.buttons).size, word.buttons.length, plain);
        assert.equal(word.stress, type === 'stress', plain);
        if (word.stress) {
          assert.equal(word.buttons.join(''),plain);
          assert.equal(word.ipa.split('ˈ').length,2, plain);
          assert.equal(word.ipa.split(/[.ˌˈ]/).filter(Boolean).length, word.buttons.length, plain);
          assert.equal(word.ipa.split('ˈ')[0].split(/[.ˌ]/).filter(Boolean).length, word.target, plain);
        } else {
          assert.match(word.choice,/^[a-z]*\[[a-z]+\][a-z]*$/i);
          assert.deepEqual(word.buttons,q.models[0].buttons);
          assert(word.buttons.every(symbol => soundExamples[symbol]?.includes('[')), plain);
          const phone = row[j+1].split(' ')[1].match(/\[([^\]]*)\]/)[1];
          assert.equal(word.buttons[word.target],phone ? `/${phone}/` : 'Âm câm', plain);
        }
        counts.set(word.target,(counts.get(word.target) || 0)+1);
      }
      assert.deepEqual([...counts.values()].sort(),[1,3],ref);
      assert.equal(counts.get(q.models[letters.indexOf(q.key)].target),1,ref);
    }
  }
  assert.equal(seen.size,192);
  for (const example of Object.values(soundExamples)) assert(!seen.has(spokenWord(example)),example);
  const [first,second,third] = tracks.pronunciation;
  assert.equal(first.questions[0].key,'C'); // wait ends in /t/
  assert.equal(second.questions[3].models[2].target,2); // en-gi-NEER, not secondary stress
  assert.equal(third.questions[0].models[0].buttons[1],'Âm câm');
  const draft = emptyAttempt(first);
  assert(!hasPronunciationNotes(draft));
  draft.notes[0][0] = 0;
  draft.notes[0][1] = 1;
  assert(hasPronunciationNotes(draft));
  assert.equal(missingIndex(first,draft.answers),0);
  const restored = restoreAttempt(first,JSON.parse(JSON.stringify(draft)));
  assert.deepEqual(restored.notes,draft.notes);
  const report = data => pronunciationReport(a => a === first ? data : emptyAttempt(a));
  assert.equal(report(restored).tried,0);
  const answers = first.questions.map(q => q.key);
  const graded = restoreAttempt(first,{...draft,answers,graded:true});
  assert.equal(score(first,graded.answers).grade,10);
  const result = report(graded);
  assert.deepEqual([result.sound,result.stress,result.tried,result.matched],[2,2,2,1]);
  assert.deepEqual(Array.from(result.retry,entry => entry.word.choice),['miss[ed]']);
  const invalid = restoreAttempt(first,{...graded,notes:[['0',-1,3,1.5],null]});
  assert(invalid.graded && !hasPronunciationNotes(invalid));
  assert.equal(report(invalid).retry.length,0);
  graded.answers[0] = 'B';
  assert.deepEqual(Array.from(report(graded).retry,entry => entry.word.choice),['miss[ed]','wait[ed]']);
  const perfect = pronunciationReport(a => ({...emptyAttempt(a),graded:true,answers:a.questions.map(q => q.key)}));
  assert.deepEqual([perfect.sound,perfect.stress,perfect.retry.length],[24,24,0]);
}
