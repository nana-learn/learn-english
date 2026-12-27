import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

export function checkProgress(context) {
  const {activities,startMock,closeMock,mockSnapshot,addSnapshot,restoreProgress,compareSnapshot,
    progressLimit,snapshotTotals} = runInContext(`({activities,startMock,closeMock,mockSnapshot,
      addSnapshot,restoreProgress,compareSnapshot,progressLimit,snapshotTotals})`,context);
  const first = activities.get('hanoi-02');
  const second = activities.get('hn26-03');
  const history = restoreProgress({goal:8});
  function result(paper,started,count) {
    const run = startMock(paper,started);
    assert.equal(mockSnapshot(paper,run),null);
    for (let i=0;i<count;i++) run.answers[i] = paper.questions[i].key;
    closeMock(run,started+5000,true);
    return mockSnapshot(paper,run);
  }
  const a = result(first,10000,27);
  assert(addSnapshot(history,a));
  assert(!addSnapshot(history,a));
  assert.equal(compareSnapshot(history,a).delta,null);
  const b = result(second,20000,38);
  assert(addSnapshot(history,b));
  assert.equal(compareSnapshot(history,b).delta,null,'Different papers cannot be compared');
  const c = result(first,30000,29);
  assert(addSnapshot(history,c));
  const report = compareSnapshot(history,c);
  assert.equal(report.previous,a);
  assert.equal(report.delta,0.5);
  assert.equal(report.need,3);
  assert.equal(report.groups.reduce((n,g)=>n+g.delta,0),2);
  assert.equal(compareSnapshot(history,b).need,0);
  assert.deepEqual(structuredClone(snapshotTotals(b)),{correct:38,blank:2,wrong:0,grade:9.5});
  const invalid = {...a,started:12000,skills:{...a.skills,sound:{correct:2,blank:1}}};
  const saved = restoreProgress({goal:80,rows:[invalid,null,b,c,c,{...a,id:'unknown'},{...a,answers:['A']} ]});
  assert.equal(saved.rows.length,3);
  assert.equal(saved.goal,0);
  assert(!JSON.stringify(saved).includes('answers'));
  for(let i=0;i<progressLimit+5;i++) addSnapshot(saved,result(first,50000+i*10000,i));
  assert.equal(saved.rows.length,progressLimit);
  assert(!addSnapshot(saved,b));
  assert.equal(compareSnapshot(saved,saved.rows.at(-1)).delta,null);
  assert.equal(second.loaded,undefined,'Loading score history downloaded a paper');
}
