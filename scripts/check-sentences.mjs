import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

// Run after the deferred papers are installed: comparison works on their text too.
export function checkSentences(context) {
  const {activities, tracks, units, letters, sentenceErrors, sentenceChecks, isSentenceGroup,
    sentenceReport, sentenceChanges, reviewPair, emptyAttempt, restoreAttempt} = runInContext(
    `({activities, tracks, units, letters, sentenceErrors, sentenceChecks, isSentenceGroup,
       sentenceReport, sentenceChanges, reviewPair, emptyAttempt, restoreAttempt})`, context);
  assert.equal(tracks.sentences.length, units.length);
  const prompts = new Set();
  const tags = new Set();
  for (const [i,activity] of tracks.sentences.entries()) {
    assert.equal(activity.id, `cau-${i+1}`);
    assert(activity.label.includes(units[i].title) && activity.focus?.trim());
    assert.deepEqual(Array.from(activity.groups, g => [g.type,g.questions.length]), [['equivalent',2],['cues',2]]);
    for (const [j,q] of activity.questions.entries()) {
      const ref = `${activity.id} Q${j+1}`;
      assert.equal(q.prompt.includes(' / '), j >= 2, ref);
      assert(!prompts.has(q.prompt), ref);
      prompts.add(q.prompt);
      const {grammarId,skill,other,traps} = q.detail;
      assert.equal(activities.get(grammarId)?.track, 'grammar', ref);
      assert.equal(activities.get(grammarId).title, skill, ref);
      assert.equal(Object.keys(other).join(''), letters.replace(q.key,''), ref);
      assert.equal(Object.keys(traps).join(''), letters.replace(q.key,''), ref);
      for (const [key,tag] of Object.entries(traps)) {
        assert(other[key].trim() && sentenceErrors[tag] && sentenceChecks[tag], ref);
        tags.add(tag);
      }
    }
  }
  assert.equal(tags.size, 6);
  const changes = (a,b) => Array.from(sentenceChanges(a,b), row => Array.from(row, t => t.text));
  assert.deepEqual(changes('I asked her to go.', 'I asked her not to go.'), [[],['not']]);
  assert.deepEqual(changes('I don’t know.', 'I didn’t know!'), [['don’t','.'],['didn’t','!']]);
  assert.deepEqual(changes('The girls are here.', 'The girl is here.'), [['girls','are'],['girl','is']]);
  assert.deepEqual(changes('You said you knew.', 'You said you knew.'), [[],[]]);
  assert.deepEqual(changes('where she was', 'where was she'), [['she'],['she']]);
  const counts = {exams:0, drills:0, sentences:0};
  for (const activity of activities.values()) {
    for (const group of activity.groups.filter(isSentenceGroup)) {
      counts[activity.track] += group.questions.length;
      for (const q of group.questions) {
        assert.equal(q.choices.length, 4, activity.id);
        assert(q.choices.every(c => !/[\[\]]/.test(c)), `Expected plain options: ${activity.id}`);
        assert.equal(reviewPair(q, null, true).length, 0);
        for (const key of letters) {
          assert.equal(reviewPair(q, key, false).length, 0, 'Draft disclosed a comparison');
          const expected = q.key === '?' || q.key === key ? [] : [key,q.key];
          assert.deepEqual(Array.from(reviewPair(q, key, true)), expected);
        }
        for (const [i,left] of q.choices.entries()) {
          for (const right of q.choices.slice(i+1)) {
            const edits = sentenceChanges(left,right);
            edits.forEach((row,n) => {
              const source = n ? right : left;
              for (const {start,text} of row) assert.equal(source.slice(start,start+text.length), text);
            });
          }
        }
      }
    }
  }
  assert.deepEqual(counts, {exams:195, drills:8, sentences:48});
  // Only submitted choices count, and the same question can indicate different errors.
  const first = tracks.sentences[0];
  const report = (answers, graded) => sentenceReport(a => a === first ?
    restoreAttempt(a, {part:1,answers,graded}) : emptyAttempt(a));
  assert.equal(report(['A','C','C',null], true).length, 0);
  assert.equal(report(['A','C','C','C'], false).length, 0);
  assert.equal(report(first.questions.map(q => q.key), true).length, 0);
  const rows = report(['A','C','C','C'], true);
  assert.deepEqual(Array.from(rows, r => [r.tag, ...r.examples.map(e => e.number)]),
    [['agreement',2,3],['meaning',1]]);
  assert.equal(report(['C','D','A','C'], true)[0].tag, 'form');
}
