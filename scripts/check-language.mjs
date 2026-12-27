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
  function answer(id,n) {
    const q = activities.get(id).questions[n-1];
    return languagePieces(q,q.key).join('');
  }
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
