import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

export function checkDay(context) {
  const {tracks,dailyPlan,restoreDay,taskMinutes,emptyAttempt,skillReport,skillPlan} = runInContext(
    '({tracks,dailyPlan,restoreDay,taskMinutes,emptyAttempt,skillReport,skillPlan})',context);
  const now = new Date(2026,1,7,10).getTime();
  const guides = {language:{types:['language']},signs:{types:['signs']},reading:{types:['reading']}};
  const stats = skillReport([],emptyAttempt,()=>null);
  const rows = skillPlan(stats,emptyAttempt,now);
  const base = {now,rows,guides,getAttempt:emptyAttempt,started:()=>false,
    phrases:{fresh:48,due:0,active:false},errors:{fresh:0,due:0,active:false}};
  for(const minutes of [10,20,30]) {
    const plan = dailyPlan({...base,minutes});
    const {steps} = plan;
    assert(steps.length && steps.length <= 4);
    assert(steps.reduce((n,step) => n + taskMinutes(step.id),0) <= minutes);
    assert.equal(new Set(steps.map(step => step.id)).size,steps.length);
    assert(steps.some(s=>s.id==='phrases'));
    steps[0].done = true;
    assert.deepEqual(restoreDay(JSON.parse(JSON.stringify(plan)),now),plan);
    assert.equal(restoreDay(plan,now+86400000),null);
    assert.equal(restoreDay({...plan,minutes:1},now),null);
    assert.equal(restoreDay({...plan,steps:[steps[0],steps[0]]},now),null);
    assert.equal(restoreDay({...plan,steps:[{id:'practice',reason:'mix'}]},now),null);
    assert.equal(restoreDay({...plan,steps:[{id:'phrases',reason:'unknown'}]},now),null);
  }
  const active = dailyPlan({...base,minutes:10,errors:{active:true}});
  assert.deepEqual(Array.from(active.steps,s=>s.id),['so-loi']);
  const started = dailyPlan({...base,minutes:10,started:a=>a.id==='bien-4',errors:{due:2}});
  assert.equal(started.steps[0].id,'bien-4');
  const due = dailyPlan({...base,errors:{fresh:8},phrases:{due:3},minutes:10});
  assert.equal(due.steps[0].reason,'due');
  const missed = dailyPlan({...base,errors:{fresh:3},minutes:10});
  assert.equal(missed.steps[0].id,'so-loi');
  assert.equal(dailyPlan({...base,recall:{active:true}}).steps[0].id,'recall');
  assert.equal(dailyPlan({...base,recall:{due:1}}).steps[0].id,'recall');
  const reading = rows.find(row=>row.type==='reading');
  const weak = dailyPlan({...base,rows:[{...reading,priority:5,next:null}],minutes:10});
  assert.equal(weak.steps[0].id,'doc-1');
  const soon = dailyPlan({...base,rows:[{...reading,dueAt:now+50}],minutes:20});
  assert(!soon.steps.some(s=>s.id===reading.next.id),'Do not rush the paired follow-up');
  const finished = dailyPlan({...base,getAttempt:()=>({graded:true}),rows:[],phrases:{fresh:0}});
  assert.equal(finished.steps.length,0);
  assert(tracks.exams.every(p=>!p.loaded));
}
