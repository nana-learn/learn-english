import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

export function checkRecall(context) {
  const {recallCards,recallPlan,recalled,newRecall,restoreRecall,checkRecall,tracks,emptyAttempt} = runInContext(
    '({recallCards,recallPlan,recalled,newRecall,restoreRecall,checkRecall,tracks,emptyAttempt})',context);
  assert.equal(recallCards.size,266);
  const now = 1800000000000;
  const day = 86400000;
  const copy = book => restoreRecall(JSON.parse(JSON.stringify(book)));
  const records = {};
  for(const [id,card] of recallCards) {
    assert.equal(card.prompt.split('___').length,2,id);
    assert.equal(card.prompt.replace('___',card.answer),card.sentence,id);
    assert(recalled(card,` ${card.answer.toUpperCase()}! `),id);
    assert(!recalled(card,'unrelated answer'),id);
    const book = {records,session:newRecall([id])};
    assert(!checkRecall(book,false,now),id);
    book.session.draft = card.answer;
    assert(checkRecall(book,false,now),id);
    assert(!checkRecall(book,false,now+1),id);
    assert.equal(records[id].due,now+day);
  }
  const waiting = recallPlan(records,emptyAttempt,now);
  assert.equal(waiting.waiting.length,266);
  assert.equal(waiting.next.length,5);
  assert.equal(recallPlan(records,emptyAttempt,now+day).due.length,266);
  assert(recalled(recallCards.get('3:counsellor'),'counselor'));
  assert(recalled(recallCards.get('11:3D printer'),'3-D printer'));
  assert(recalled(recallCards.get('12:agriculture engineering'),'agricultural engineering'));
  assert.notEqual(recallCards.get('4:observe').meaning,recallCards.get('10:observe').meaning);
  for(let i=1;i<=12;i++) assert(recallPlan({},emptyAttempt,now,i).next.every(id=>recallCards.get(id).unit===i));
  const quiz = tracks.words[0];
  const result = {answers:quiz.questions.map(q=>q.key),graded:false};
  result.answers[4] = result.answers[4] === 'A' ? 'B' : 'A';
  const get = a => a === quiz ? result : emptyAttempt(a);
  assert.equal(recallPlan({},get,now).missed.length,0);
  result.graded = true;
  const plan = recallPlan({},get,now);
  assert.equal(plan.next[0],'1:cut down on');
  const book = {records:{},session:newRecall(plan.next)};
  book.session.draft = '<student draft>';
  assert.equal(copy(book).session.draft,book.session.draft);
  assert(checkRecall(book,true,now));
  assert.equal(book.records[plan.next[0]].due,now+600000);
  assert.equal(copy(book).session.answers[0],'');
  assert.equal(restoreRecall({...book,records:{}}).session,null);
  assert.equal(restoreRecall({session:{...book.session,index:20}}).session,null);
  assert.equal(newRecall(['missing']),null);
  assert.equal(newRecall([plan.next[0],plan.next[0]]),null);
  assert.equal(newRecall([...recallCards.keys()].slice(0,6)),null);
}
