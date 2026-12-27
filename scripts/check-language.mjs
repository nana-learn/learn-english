import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

export function checkLanguage(context) {
  const {tracks,activities,isLanguageGroup,languagePieces,letters} = runInContext(
    '({tracks,activities,isLanguageGroup,languagePieces,letters})',context);
  let double = 0, disputed = 0;
  const totals = {exams:0,drills:0};
  for (const activity of [...tracks.exams,...tracks.drills]) {
    for (const group of activity.groups.filter(isLanguageGroup)) {
      for (const [j,q] of group.questions.entries()) {
        const ref = `${activity.id} Q${group.start+j+1}`;
        totals[activity.track]++;
        if (q.key === '?') disputed++;
        const gaps = q.prompt.split('___').length-1;
        assert(gaps === 1 || gaps === 2,ref);
        if (gaps === 2) double++;
        for (const letter of letters) {
          const parts = languagePieces(q,letter);
          assert.equal(parts.length,2*gaps+1,ref);
          assert(parts.every((s,i) => !(i%2) || s.trim()),ref);
          assert(!/_|\.\.|[?!]\.|no article/i.test(parts.join('')),ref);
        }
      }
    }
  }
  assert.deepEqual(totals,{exams:419,drills:16});
  assert.deepEqual([double,disputed],[16,14]);
  const {contrastReport,emptyAttempt,units,languageTransfer} = runInContext(
    '({contrastReport,emptyAttempt,units,languageTransfer})',context);
  assert.equal(tracks.language.length,units.length);
  const prompts = new Set();
  for (const [i,a] of tracks.language.entries()) {
    assert.equal(a.id,`cap-${i+1}`);
    assert(a.label.includes(units[i].title) && a.count === 8);
    assert.deepEqual(Array.from(a.groups,g=>[g.type,g.questions.length]),[['language',4],['language',4]]);
    for (const [j,q] of a.questions.entries()) {
      const {cue,peer,topic,unit} = q.contrast, other = a.questions[peer];
      const ref = `${a.id} Q${j+1}`;
      assert.equal(unit,i+1);
      assert(!prompts.has(q.prompt) && !/[\[\]]/.test(q.prompt),ref);
      prompts.add(q.prompt);
      assert(cue && q.prompt.includes(cue) && !cue.includes('_'),ref);
      assert.equal(activities.get(`grammar-${topic}`).track,'grammar');
      assert.equal(other.contrast.peer,j,ref);
      assert.notEqual(j<4,peer<4,ref);
      assert.deepEqual(q.choices.slice().sort(),other.choices.slice().sort(),ref);
      assert.notEqual(q.choices[letters.indexOf(q.key)],other.choices[letters.indexOf(other.key)],ref);
      for(const letter of letters) {
        const parts = languagePieces(q,letter);
        assert(parts && parts.every(p=>!p.includes('___')),ref);
      }
    }
  }
  assert.equal(prompts.size,96);
  for (const [id,refs] of Object.entries(languageTransfer)) {
    for(const [number,[unit,index]] of Object.entries(refs)) {
      const q = activities.get(id).questions[number-1];
      assert.equal(q.transfer,`cap-${unit}/${index}`);
      assert(activities.get(`cap-${unit}`).questions[index-1].contrast);
    }
  }
  assert.equal(contrastReport(emptyAttempt).both,0);
  const solved = a => ({graded:true,answers:a.questions.map(q=>q.key)});
  assert.equal(contrastReport(solved).both,48);
  const first = tracks.language[0];
  const data = solved(first);
  for(const i of [1,5,7]) data.answers[i] = data.answers[i] === 'A' ? 'B' : 'A';
  const sample = contrastReport(a=> a === first ? data : emptyAttempt(a));
  assert.deepEqual([sample.both,sample.one,sample.neither],[2,1,1]);
  assert.equal(sample.review.find(r=>r.partial).number,6);
  function answer(id,n) {
    const q = activities.get(id).questions[n-1];
    return languagePieces(q,q.key).join('');
  }
  assert.match(answer('cap-7',8),/mustn’t take stones/);
  assert.match(answer('cap-7',5),/guides have a first-aid/);
  assert.match(answer('cap-8',4),/for three years/);
  assert.equal(answer('2025-011',10),'If the cost of public transportation decreases, more people will use it regularly.');
  assert.match(answer('2021-119',7),/met each other.*have been friends/);
  assert.match(answer('hn26-06',12),/B: “Thanks\. That would be great/);
  assert.match(answer('hn26-15',5),/highly nutritious meals/);
  assert.match(answer('hn26-30',5),/family gatherings,/);
  assert.match(answer('hn26-34',10),/a close friend of mine\./);
  assert.match(answer('hn26-34',12),/Duy: "I hope so too/);
  assert.match(answer('hn26-38',12),/borrowed the book/);
  assert.equal(languagePieces(activities.get('hn26-14').questions[10],'D')[1],'∅');
  assert.equal(languagePieces({prompt:'No slot',choices:['text']},'A'),null);
  assert.equal(languagePieces({prompt:'___ with ___',choices:['one']},'A'),null);
}
