import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

export function checkReading(context) {
  const {activities, tracks, units, readingSkills, readingReport, toggleLine, emptyAttempt, restoreAttempt, score, missingIndex} =
    runInContext('({activities, tracks, units, readingSkills, readingReport, toggleLine, emptyAttempt, restoreAttempt, score, missingIndex})', context);
  const readers = [...activities.values()].filter(a => a.reader);
  assert.equal(readers.length, 18);
  assert.equal(tracks.reading.length, units.length);
  assert.equal(new Set(readers.map(a => a.reader.passage)).size, readers.length);
  for (const [i,activity] of tracks.reading.entries()) {
    assert.equal(activity.id, `doc-${i+1}`);
    assert(activity.label.includes(units[i].title) && activity.focus);
    assert.equal(activity.reader.passage.split('\n\n').length, 4);
    assert(activity.reader.passage.split(/\s+/).length >= 150);
    assert.equal(new Set(activity.questions.map(q => q.reading.skill)).size, 6);
  }
  for (const activity of readers) {
    const {id, reader:group} = activity;
    assert.equal(group.questions.length, 6, id);
    assert.equal(group.type, 'reading');
    assert.equal(group.lines.map(l => l.text).join(' '), group.passage.replace(/\s+/g,' '));
    for (const [i,q] of group.questions.entries()) {
      const ref = `${id} Q${group.start+i+1}`;
      assert.equal(q, activity.questions[group.start+i]);
      assert(/^[A-D]$/.test(q.key) && q.choices.length === 4 && q.evidence, ref);
      const {skill, lines} = q.reading;
      assert(readingSkills[skill]?.every(Boolean), ref);
      assert(lines.length >= 1 && lines.length <= 2 && new Set(lines).size === lines.length, ref);
      const samples = lines.map(n => {
        assert(Number.isInteger(n) && group.lines[n-1], ref);
        return group.lines[n-1];
      });
      for (const fragment of q.evidence.split(' … ')) {
        assert(samples.map(l => l.text).join(' ').replace(/[\[\]]/g,'').includes(fragment), ref);
      }
      if (activity.track !== 'reading') continue;
      if (skill === 'opposite') assert(q.prompt.includes('OPPOSITE'), ref);
      if (skill === 'closest') assert(q.prompt.includes('CLOSEST'), ref);
      if (['reference','opposite','closest'].includes(skill)) {
        const word = q.prompt.match(/\[[^\]]+\]/)?.[0];
        const paragraph = Number(q.prompt.match(/paragraph (\d+)/)?.[1]);
        assert(word && samples.some(l => l.paragraph === paragraph && l.text.includes(word)), ref);
      }
    }
    // An earlier version of the site stored no annotations at all.
    const answers = activity.questions.map(q => q.key === '?' ? null : q.key);
    const old = {part:activity.groups.indexOf(group), answers, graded:true, submittedAt:100};
    const saved = restoreAttempt(activity,old);
    assert(saved.graded && saved.reader.marks.every(row => !row.length));
    if (activity.track === 'drills') assert.equal(saved.submittedAt, old.submittedAt);
    saved.reader.cursor = 4;
    saved.reader.marks[4] = [3,5];
    const roundTrip = restoreAttempt(activity, JSON.parse(JSON.stringify(saved)));
    assert.deepEqual(structuredClone(roundTrip), structuredClone(saved));
    const broken = restoreAttempt(activity,{...old, reader:{cursor:6,marks:[[1,1,-1,2,3,999],'2',[null,1.1,999]]}});
    assert.equal(broken.reader.cursor, 0);
    assert.deepEqual(Array.from(broken.reader.marks[0]), [1,2]);
    assert(broken.reader.marks.slice(1).every(row => !row.length));
    assert(broken.graded && score(activity,broken.answers).grade === 10);
    assert.equal(missingIndex(activity, answers.with(group.start+3,null)), group.start+3);
  }
  const marks = toggleLine(toggleLine([],2),4);
  assert.deepEqual(Array.from(toggleLine(marks,2)), [4]);
  assert.deepEqual(Array.from(toggleLine(marks,5)), [4,5]);
  const drill = activities.get('drill-reading-b');
  const marked = emptyAttempt(drill);
  marked.reader.marks[0] = [3];
  const plan = runInContext('drillPlan', context)('reading', a => a === drill ? marked : emptyAttempt(a), 0);
  assert(plan.started && plan.next === drill, 'Resume a reading drill with evidence but no answers');
  assert.equal(activities.get('2025-011').reader.start, 30);
  assert.equal(activities.get('2026-019').reader.start, 8);
  assert.match(activities.get('2026-019').questions[9].evidence, /technology does not only/);
  assert.equal(readingReport(emptyAttempt).length, 0);
  const solved = a => ({graded:true,answers:a.questions.map(q => q.key)});
  const rows = readingReport(solved);
  assert.equal(rows.length, 7);
  assert.equal(rows.reduce((n,r) => n+r.total,0), 72);
  assert(rows.every(r => r.errors.length === 0));
  const partial = readingReport(a => a.id === 'doc-1' ? {...solved(a),answers:solved(a).answers.with(1,'A')} : emptyAttempt(a));
  assert.equal(partial[0].skill, 'reference');
  assert.equal(partial[0].errors[0].number, 2);
  assert.equal(partial.reduce((n,r) => n+r.total,0), 6);
}
