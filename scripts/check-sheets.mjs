import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

// A printed code and its 40 keys must suffice; the sheet editor is usable before
// loading a paper's content. No student name, candidate number or exam run here.
export function checkSheets(context) {
  const {mockPapers,activities,practiceCode,sheetPath,blankSheet,restoreSheet,sheetBlock,sheetResult} = runInContext(
    '({mockPapers,activities,practiceCode,sheetPath,blankSheet,restoreSheet,sheetBlock,sheetResult})',context);
  const {revisionSource,mistakeIndex,skillReport,emptyAttempt,phrasePriorities} = runInContext(
    '({revisionSource,mistakeIndex,skillReport,emptyAttempt,phrasePriorities})',context);
  const none = () => null;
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
    const onPaper = () => partial;
    const older = () => ({graded:true,submittedAt:10,answers:keys});
    const newer = () => ({graded:true,submittedAt:15,answers:keys});
    const timed = () => ({started:5,ended:8,answers:keys});
    assert.equal(revisionSource(p,older,none,onPaper).mode,'sheet');
    assert.equal(revisionSource(p,newer,none,onPaper).mode,'study');
    assert.equal(revisionSource(p,older,timed,onPaper).mode,'timed');
    assert.equal(revisionSource(p,older,()=>({ended:null}),onPaper),null);
    assert.equal(mistakeIndex([p],older,timed,onPaper).size,0);
    const entries = mistakeIndex([p],older,none,onPaper);
    assert.equal(entries.size,4);
    assert(entries.get(`${p.id}:10`).multiple);
    assert(!entries.get(`${p.id}:9`).multiple);
    const report = skillReport([p],older,none,onPaper);
    assert.equal(report.paperCount,1);
    const sum = name => [...report.stats.values()].reduce((total,row) => total+row[name],0);
    assert.deepEqual([sum('total'),sum('correct'),sum('blank'),sum('multiple')],[40,36,2,1]);
    if (p.id === 'hanoi-02') {
      const phrase = {...full,answers:keys.with(18,null)};
      assert.deepEqual([...phrasePriorities(emptyAttempt,none,a => a===p ? phrase : null)],['take-part-in']);
    }
    if (p.paper) assert(!p.loaded);
  }
}
