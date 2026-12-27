import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

export function checkPacing(context) {
  const {activities,startMock,restoreMock,answerMock,closeMock,mockSeconds,mockReport,starredReview,retryReport,
    countVisibleTime,reviewReminder,pacingReport} = runInContext(`({activities,startMock,restoreMock,
      answerMock,closeMock,mockSeconds,mockReport,starredReview,retryReport,countVisibleTime,reviewReminder,pacingReport})`,context);
  const paper = activities.get('hanoi-02');
  const start = 1_800_000_000_000;
  const run = startMock(paper,start,3);
  const restore = data => restoreMock(JSON.parse(JSON.stringify(data)));
  const answer = (i,value,seconds) => {
    run.index = i;
    assert(answerMock(run,value,start+seconds*1000));
  };
  assert.equal(pacingReport(paper,run),null,'No results before submission');
  assert(!answerMock(run,'X',start+1000));
  assert(!reviewReminder(run,181));
  assert(reviewReminder(run,180));
  assert(!reviewReminder(run,0));
  run.pace.dismissed = true;
  assert(!reviewReminder(restore(run),100));
  assert(!reviewReminder(startMock(paper,start,0),1));
  assert.equal(startMock(paper,start,-99).pace.minutes,5);
  countVisibleTime(run,start,start+2000);
  answer(0,'C',2);
  answer(0,'A',3); // wrong -> right
  answer(1,'C',4);
  countVisibleTime(run,start+3000,start+7000);
  answer(1,'D',7); // right -> wrong
  answer(2,'A',8);
  answer(2,'C',10); // wrong -> wrong
  countVisibleTime(run,start+7000,start+9500);
  countVisibleTime(run,null,start+10000); // background
  countVisibleTime(run,start+10000,start+45000); // suspended tab
  countVisibleTime(run,start+45000,start+44000); // backwards clock
  assert.equal(run.pace.spent[2],2500);
  const finished = restore(run);
  assert(closeMock(finished,start+60000,true));
  assert(!answerMock(finished,'B',start+62000));
  const report = pacingReport(paper,finished);
  assert.equal(report.rows[0].group.type,'stress');
  assert.deepEqual([report.rows[0].ms,report.rows[0].longest,report.rows[0].correct],[6000,1,1]);
  assert.equal(report.untracked,51500);
  assert.equal(report.left,null);
  assert.deepEqual(structuredClone(report.changes),{improved:[0],lost:[1],stillWrong:[2]});
  assert.equal(mockReport(paper,finished).grade,0.25);
  assert.equal(starredReview(paper,finished),null);
  finished.flags.fill(true,0,4);
  assert.equal(starredReview(paper,{...finished,ended:null}),null);
  const flagged = starredReview(paper,finished);
  assert.deepEqual(Array.from(flagged.queue),[0,1,2,3]);
  assert.deepEqual([flagged.correct,flagged.wrong,flagged.blank],[1,2,1]);
  const retry = retryReport(paper,flagged.queue,finished.answers,['A','C','C','D']);
  assert.deepEqual([retry.correct,retry.repeated,retry.improved],[3,1,2]);
  assert.deepEqual(Array.from(retry.missed),[2]);
  assert.equal(mockReport(paper,finished).grade,0.25);
  for(let i=3;i<40;i++) answer(i,paper.questions[i].key,i+10);
  answer(0,'C',75); // reverted to first answer, not a net change
  assert.equal(run.pace.filledAt,start+49000);
  const full = restore(run);
  assert(closeMock(full,start+100000,true));
  assert.equal(pacingReport(paper,full).left,3551);
  assert.equal(pacingReport(paper,full).changes.improved.length,0);
  const deadline = startMock(paper,start);
  countVisibleTime(deadline,start+3599000,start+3602000);
  assert.equal(deadline.pace.spent[0],1000);
  assert(!answerMock(deadline,'C',start+3600000));
  assert(closeMock(deadline,start+3700000));
  assert.equal(deadline.ended,start+3600000);
  assert.equal(mockSeconds(deadline,start+3700000),0);
  const {pace,...legacy} = full;
  assert.equal(pacingReport(paper,restore(legacy)),null);
  for (const bad of [null,{}, {...pace,spent:[]},{...pace,spent:pace.spent.with(2,-1)},
      {...pace,first:pace.first.with(0,'Z')},{...pace,filledAt:start-1},{...pace,minutes:999}]) {
    const saved = restore({...legacy,pace:bad});
    assert(!saved.pace);
    assert.deepEqual(Array.from(saved.answers),Array.from(full.answers));
    assert.equal(saved.ended,full.ended);
  }
}
