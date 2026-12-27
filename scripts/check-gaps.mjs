import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

// Run after installing the deferred papers so we check actual passages and options.
export function checkGaps(context) {
  const { activities, tracks, units, clueNames, clueReport, gapSegments, placeChoice, gapWords, emptyAttempt } =
    runInContext('({activities,tracks,units,clueNames,clueReport,gapSegments,placeChoice,gapWords,emptyAttempt})', context);
  assert.equal(tracks.cohesion.length, units.length);
  let boards = 0;
  for (const activity of activities.values()) {
    for (const group of activity.groups.filter(g => g.type === 'fill')) {
      boards++;
      const {questions, start} = group;
      const segments = gapSegments(group);
      assert.equal(questions.length, 4, activity.id);
      assert.equal(segments.length, 9, activity.id);
      const choices = questions[0].choices;
      const keys = new Set();
      for (const [j,q] of questions.entries()) {
        const ref = `${activity.id} Q${start+j+1}`;
        assert.equal(segments[2*j+1], start+j, ref);
        assert.deepEqual(q.choices, choices, ref);
        assert.equal(gapWords(q, null, segments[2*j+2]), '', ref);
        if (q.key === '?') continue;
        assert(!keys.has(q.key), `Repeated key: ${ref}`);
        keys.add(q.key);
        const after = segments[2*j+2];
        const inserted = gapWords(q, q.key, after);
        assert(inserted.length && !/\.\./.test(inserted.slice(-1) + after.slice(0,1)), ref);
        if (activity.track === 'cohesion') {
          const [key, skill, left, right, prompt, why] = group.clues[j];
          assert(key === q.key && clueNames[skill] && prompt && why === q.why, ref);
          assert(left && segments[2*j].includes(left), `Missing left clue: ${ref}`);
          assert(right && after.includes(right), `Missing right clue: ${ref}`);
        }
      }
      const answers = emptyAttempt(activity).answers;
      if (start) answers[start-1] = 'B';
      placeChoice(group, answers, start, 'A');
      placeChoice(group, answers, start+1, 'B');
      placeChoice(group, answers, start, 'B'); // swap
      assert.deepEqual(Array.from(answers.slice(start,start+4)), ['B','A',null,null]);
      placeChoice(group, answers, start+2, 'A'); // move into an empty slot
      placeChoice(group, answers, start, null);
      assert.deepEqual(Array.from(answers.slice(start,start+4)), [null,null,'A',null]);
      if (start) assert.equal(answers[start-1], 'B', 'Another section changed');
    }
  }
  assert.equal(boards, 58);
  const stats = clueReport(a => ({graded:true, answers:a.questions.map(q => q.key)}));
  assert.equal([...stats.values()].reduce((n,r) => n+r.correct, 0), 48);
  assert([...stats.values()].every(row => row.total > 0 && row.total === row.correct));
  const partial = clueReport(a => ({graded:a.id === 'ghep-1', answers:['A','D','C','B']}));
  assert.equal(partial.get('reference').correct, 1);
  assert.equal([...partial.values()].reduce((n,r) => n+r.total, 0), 4);
  for (const [type, row] of partial) {
    assert.notEqual(row.next.id, 'ghep-1');
    assert(row.next.groups[0].clues.some(clue => clue[1] === type));
    assert(!stats.get(type).next, 'Do not recommend a finished exercise');
  }
}
