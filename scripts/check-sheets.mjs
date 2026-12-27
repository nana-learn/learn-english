import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

// A printed code and its 40 keys must suffice; the sheet editor is usable before
// loading a paper's content. No student name, candidate number or exam run here.
export function checkSheets(context) {
  const {mockPapers,activities,practiceCode,sheetPath,blankSheet,restoreSheet,sheetBlock,sheetResult} = runInContext(
    '({mockPapers,activities,practiceCode,sheetPath,blankSheet,restoreSheet,sheetBlock,sheetResult})',context);
  assert.equal(sheetBlock('a b c d — xABDC'),'ABCD-XABDC');
  for (const bad of ['ABACQ','ABC?','ABCDABCDABCD','0123456789','A<>']) assert.equal(sheetBlock(bad),null);
  assert.equal(restoreSheet({blocks:['A','','',''],submittedAt:10}).submittedAt,null);
  assert.equal(restoreSheet({blocks:['A','B','C','DX?']}).blocks.join(''),'');
  assert.equal(restoreSheet({blocks:['A','B','C','D']}).blocks.join(''),'ABCD');
  for (const p of mockPapers) {
    assert.equal(sheetPath(p),`#/cham-phieu/${practiceCode(p)}`);
    assert.equal(sheetResult(p,blankSheet()),null);
    const keys = p.questions.map(q=>q.key);
    const blocks = keys.join('').match(/.{10}/g);
    const sheet = restoreSheet({blocks,submittedAt:12,name:'ignored',number:'ignored'});
    assert.deepEqual(Object.keys(sheet),['blocks','submittedAt']);
    const full = sheetResult(p,sheet);
    assert.deepEqual([full.correct,full.grade,full.wrong,full.blank,full.multiple],[40,10,0,0,0]);
    const marks = [...keys];
    marks[0] = keys[0] === 'A' ? 'B' : 'A';
    marks[9] = '-'; marks[10] = 'X'; marks[39] = '-';
    const input = restoreSheet({blocks:marks.join('').match(/.{10}/g),submittedAt:12});
    const partial = sheetResult(p,input);
    assert.deepEqual([partial.correct,partial.grade,partial.wrong,partial.blank,partial.multiple],[36,9,1,2,1]);
    assert.deepEqual(Array.from(partial.missed),[0,9,10,39]);
    assert.equal(partial.answers[11],keys[11]);
    assert.equal(partial.answers[10],null);
    assert.equal(sheetResult(activities.get('2026-019'),input),null);
    if (p.paper) assert(!p.loaded);
  }
}
