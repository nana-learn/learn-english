import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

// A fresh booklet must be identical whether or not keys and feedback exist.
export function checkPrint(context) {
  const {mockPapers,practiceCode,questionBooklet,answerPage,printPath} = runInContext(
    '({mockPapers,practiceCode,questionBooklet,answerPage,printPath})',context);
  assert.equal(new Set(mockPapers.map(practiceCode)).size,mockPapers.length);
  const numbers = Array.from({length:40},(_,i) => i+1);
  for (const paper of mockPapers) {
    assert.match(practiceCode(paper),/^\d{3}$/);
    assert.equal(printPath(paper,'phieu'),`#/in-de/${paper.id}/phieu`);
    const sheet = answerPage({title:paper.title});
    assert.deepEqual([...sheet.matchAll(/data-answer="(\d+)"/g)].map(m=>Number(m[1])),numbers);
    assert.equal(sheet.match(/class="digit-box"/g).length,9);
    assert.equal(sheet.match(/class="bubble">[A-D]/g).length,160);
    assert.equal(sheet.match(/class="bubble">\d/g).length,90);
    const clean = {...paper,groups:paper.groups.map(group => ({...group,
      questions:group.questions.map(({prompt,choices}) => ({prompt,choices}))}))};
    const html = questionBooklet(paper);
    assert.equal(html,questionBooklet(clean),paper.id);
    assert.deepEqual([...html.matchAll(/data-number="(\d+)"/g)].map(m=>Number(m[1])),numbers);
    assert.equal(html.match(/class="paper-section/g).length,11);
    assert.equal(html.match(/class="paper-options/g).length,37,'One shared bank for the four final gaps');
    assert(html.includes('Mã luyện '+practiceCode(paper)));
    assert(!/class="feedback|<mark>|<input|<button|undefined|Đáp án[: ]+[A-D]\b|tự sửa/i.test(html),paper.id);
    assert((html.match(/<u>/g)||[]).length >= 8,'Missing underlines: '+paper.id);
  }
}
