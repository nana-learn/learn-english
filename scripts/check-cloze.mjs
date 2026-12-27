import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

// Run after installing the deferred papers, including papers with irregular
// section lengths, repeated letters, omitted articles and discussion items.
export function checkCloze(context) {
  const {activities,tracks,units,isCloze,gapSegments,completedPassage,clozeWord,clozeWindow,contextSkills,clozeReport,
    emptyAttempt,restoreAttempt,hasClozeDraft,missingIndex,score,drillPlan} = runInContext(
    `({activities,tracks,units,isCloze,gapSegments,completedPassage,clozeWord,clozeWindow,contextSkills,clozeReport,
       emptyAttempt,restoreAttempt,hasClozeDraft,missingIndex,score,drillPlan})`, context);
  assert.equal(tracks.cloze.length, units.length);
  const passages = new Set();
  for (const [i,a] of tracks.cloze.entries()) {
    assert.equal(a.id, `dien-${i+1}`);
    assert(a.label.includes(units[i].title));
    assert.deepEqual(Array.from(a.groups,g => [g.type,g.start,g.questions.length]), [['notice',0,4],['cloze',4,6]]);
    for (const group of a.groups) {
      assert(!passages.has(group.passage));
      passages.add(group.passage);
      assert.equal(group.clues.length,group.questions.length);
    }
  }
  let disputed = 0, guided = 0;
  const total = {cloze:0,exams:0,drills:0};
  for (const a of activities.values()) {
    for (const group of a.groups.filter(isCloze)) {
      const {questions,start} = group;
      total[a.track] += questions.length;
      const parts = gapSegments(group);
      assert.equal(parts.length, questions.length*2+1, a.id);
      const complete = completedPassage(group);
      assert(!complete.includes('___') && !/no article/i.test(complete), a.id);
      for (const [i,q] of questions.entries()) {
        const index = start+i;
        const ref = `${a.id} Q${index+1}`;
        assert.equal(q.prompt,`(${index+1})`,ref);
        assert.equal(parts[2*i+1],index,ref);
        assert.equal(clozeWord(q,null),'___');
        assert.equal(q.choices.length,4,ref);
        const answer = q.key === '?' ? '?' : clozeWord(q,q.key);
        if (q.key === '?') disputed++;
        assert(complete.includes(`[${answer}]`),ref);
        const single = completedPassage(group,index);
        assert(single.includes(`[${answer}]`),ref);
        assert.equal(single.split('___').length,questions.length,`Other gap revealed: ${ref}`);
        if (!group.clues || q.key === '?') continue;
        const [skill,left,right] = group.clues[i];
        const topics = contextSkills[skill].slice(2);
        assert(topics.length && topics.every(id => activities.has(`grammar-${id}`)),ref);
        assert(left || right,ref);
        assert(parts[2*i].includes(left),`Left clue: ${ref}`);
        assert(parts[2*i+2].includes(right),`Right clue: ${ref}`);
        guided++;
      }
    }
  }
  assert.deepEqual(total,{cloze:120,exams:468,drills:20});
  assert.equal(disputed,25);
  assert.equal(guided,139);
  assert.equal(tracks.exams.filter(a => a.groups.some(isCloze)).length,50);
  for (const option of ['Ø','ø','no article','x(no article)','Ø (no article)','(no article)']) {
    assert.equal(clozeWord({choices:[option]},'A'),'∅');
  }
  assert.equal(clozeWord({choices:['nothing']},'A'),'nothing');
  const example = ['INTRO\nWe meet ',10,' Friday at ',11,' noon. Next sentence.'];
  assert.deepEqual(Array.from(clozeWindow(example,10,() => '___')),['We meet ',' Friday at ___ noon.']);
  assert.deepEqual(Array.from(clozeWindow(example,11,() => 'on')),['We meet on Friday at ',' noon.']);
  assert.deepEqual(Array.from(clozeWindow(['One. Two. ',5,', three. Four.'],5,() => '___')),['Two. ', ', three.']);
  const hours = ['We open ',0,' 8 a.m. to 4 p.m. Join us.'];
  assert.equal(clozeWindow(hours,0,() => '___')[1],' 8 a.m. to 4 p.m.');
  const paper = activities.get('2026-019');
  const passage = paper.groups.find(g => g.type === 'cloze');
  assert(completedPassage(passage).includes('[?] students practise'));
  const draft = emptyAttempt(paper);
  draft.answers[6] = draft.answers[7] = 'C';
  draft.cloze = {current:29,guesses:{0:'not a gap',4:'on',5:'  ',6:7,28:'x'.repeat(81),29:'<my guess>'}};
  const stored = restoreAttempt(paper,JSON.parse(JSON.stringify(draft)));
  assert.deepEqual(structuredClone(stored.cloze),{current:29,guesses:{4:'on',29:'<my guess>'}});
  assert.deepEqual(Array.from(stored.answers.slice(6,8)),['C','C']);
  const legacy = {part:0,graded:true,answers:paper.questions.map(q => q.key === '?' ? null : q.key)};
  assert(restoreAttempt(paper,legacy).graded);
  assert.equal(restoreAttempt(paper,{...legacy,cloze:{current:0}}).cloze.current,null);
  const first = tracks.cloze[0];
  const data = emptyAttempt(first);
  data.cloze.guesses[0] = 'on';
  assert(hasClozeDraft(data));
  assert.equal(missingIndex(first,data.answers),0);
  assert.equal(score(first,data.answers).correct,0);
  assert.equal(clozeReport(() => data).length,0);
  const solved = a => ({graded:true,answers:a.questions.map(q=>q.key)});
  const rows = clozeReport(solved);
  assert.equal(rows.length,9);
  assert.equal(rows.reduce((n,row) => n + row.total,0),120);
  assert(rows.every(row => !row.errors.length));
  const wrong = {...solved(first),answers:solved(first).answers.with(5,'A')};
  const plan = clozeReport(a => a === first ? wrong : emptyAttempt(a));
  assert.equal(plan[0].skill,'link');
  assert.equal(plan[0].errors[0].number,6);
  assert.notEqual(plan[0].next,first);
  assert(plan[0].next.groups.some(g => g.clues.some(([skill]) => skill === 'link')));
  assert(rows.every(row => !row.next));
  const drill = activities.get('drill-notice-b');
  const pending = emptyAttempt(drill);
  pending.cloze.guesses[0] = 'in';
  assert.equal(drillPlan('notice',a => a === drill ? pending : emptyAttempt(a),0).next,drill);
}
