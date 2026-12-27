import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

function permutations(ids) {
  if (!ids) return [''];
  return [...ids].flatMap(id => permutations(ids.replace(id,'')).map(rest => id+rest));
}

export function checkOrder(context) {
  const {tracks, units, activities, letters, orderLayout, setOrder, chosenOrder, orderedPieces, brokenLinks,
    emptyAttempt, restoreAttempt, orderReport, drillPlan} = runInContext(
    `({tracks, units, activities, letters, orderLayout, setOrder, chosenOrder, orderedPieces, brokenLinks,
       emptyAttempt, restoreAttempt, orderReport, drillPlan})`, context);
  const counts = {exams:0,drills:0,ordering:0};
  const solved = a => ({...emptyAttempt(a),graded:true,answers:a.questions.map(q => q.key === '?' ? null : q.key)});
  const copy = (a,data) => restoreAttempt(a,JSON.parse(JSON.stringify(data)));
  const paragraphs = new Set();
  let disputed = 0, four = 0, guided = 0;
  for (const activity of activities.values()) {
    const {id} = activity;
    for (const group of activity.groups.filter(g => g.type === 'order')) {
      counts[activity.track]++;
      const layout = orderLayout(group);
      assert(layout, id);
      const {ids, sequence, codes, tiles} = layout;
      if (ids.length === 4) four++;
      const q = activity.questions[sequence];
      const other = group.start + (sequence === group.start ? 1 : 0);
      const data = emptyAttempt(activity);
      data.answers[other] = 'D';
      // A caller asking for the solution on a draft still only sees the draft.
      assert.deepEqual(orderedPieces(group,layout,data,true),orderedPieces(group,layout,data,false));
      assert.equal(brokenLinks(group,layout,data).length,0);
      for (const code of permutations(ids)) {
        setOrder(layout,data,code);
        const expected = letters[codes.indexOf(code)] || null;
        assert.equal(data.answers[sequence],expected,`${id} ${code}`);
        assert.equal(data.answers[other],'D');
        assert.equal(chosenOrder(layout,copy(activity,data)),code);
        const pieces = orderedPieces(group,layout,data,false);
        assert.equal(pieces.filter(p => p.id && ids.includes(p.id)).map(p => p.id).join(''),code);
        // Backing out one card must not leave the old A–D choice checked.
        setOrder(layout,data,code.slice(0,-1));
        assert.equal(data.answers[sequence],null);
        assert.equal(chosenOrder(layout,copy(activity,data)),code.slice(0,-1));
      }
      setOrder(layout,data,'');
      assert.equal(data.orderDraft,undefined);
      for (const code of ['aa','baac','e',null,7,'ab?']) {
        assert(!restoreAttempt(activity,{...data,orderDraft:{index:sequence,code}}).orderDraft);
      }
      assert(!restoreAttempt(activity,{...data,orderDraft:{index:other,code:'a'}}).orderDraft);
      const done = solved(activity);
      setOrder(layout,done,'');
      assert.equal(done.answers[sequence],q.key === '?' ? null : q.key);
      const pieces = orderedPieces(group,layout,done,true);
      const paragraph = pieces.map(p => p.text).join(' ');
      assert(!/___|\.\.|Put the sentences|Choose the correct sentence|logical text/.test(paragraph),id);
      const unknown = group.questions.filter(q => q.key === '?').length;
      assert.equal(pieces.filter(p => p.gap && p.text.endsWith('?')).length,unknown);
      disputed += unknown;
      if (q.key !== '?') {
        const correct = codes[letters.indexOf(q.key)];
        assert.equal(pieces.filter(p => p.id && ids.includes(p.id)).map(p => p.id).join(''),correct);
        if (group.clues) {
          guided++;
          assert.equal(group.clues.kind,layout.kind,id);
          assert(group.clues.hint && group.clues.links.length === ids.length-1);
          for (const [i,[from,to,why]] of group.clues.links.entries()) {
            assert(tiles[ids.indexOf(correct[i])].includes(from),`${id}: ${from}`);
            assert(tiles[ids.indexOf(correct[i+1])].includes(to) && why,`${id}: ${to}`);
          }
          for (const letter of letters) {
            done.answers[sequence] = letter;
            assert.equal(brokenLinks(group,layout,done).some(link => link.reversed),letter !== q.key,id);
          }
        }
      }
      if (activity.track === 'ordering') {
        assert(!paragraphs.has(paragraph));
        paragraphs.add(paragraph);
      }
      if (id === 'hn26-08') assert.match(paragraph,/hurt her foot\. Dad picked Emma up.*When they got home/);
      if (id === 'hn26-09') assert.match(paragraph,/started to run\. ‘Stop running!’.+hurt his leg\. It wasn’t broken/);
      if (id === '2026-019') assert.match(paragraph,/To begin with.+This means.+Next,.+Finally,.+By taking/);
      if (id === '2025-011') assert.match(paragraph,/benefits\. It helps.+These non-verbal signals.+also builds.+Spending time.+Because of/);
    }
  }
  assert.deepEqual(counts,{exams:43,drills:2,ordering:12});
  assert.deepEqual([guided,four,disputed],[14,2,6]);
  tracks.ordering.forEach((a,i) => {
    assert.equal(a.id,`xep-${i+1}`);
    assert(a.label.includes(units[i].title) && a.focus && a.count === 2);
  });
  assert.equal(orderReport(emptyAttempt).length,0);
  const results = orderReport(solved);
  assert.equal(results.length,3);
  assert(results.every(row => row.correct === 8 && row.count === 8 && !row.next));
  const first = tracks.ordering[0];
  const report = orderReport(a => a === first ? {...solved(a),answers:['B','D']} : emptyAttempt(a));
  assert(report[0].errors[0].sequence && report[0].errors[0].number === 2);
  assert.equal(report[0].next.id,'xep-4');
  const drill = activities.get('drill-order-b');
  const draft = emptyAttempt(drill);
  setOrder(orderLayout(drill.groups[0]),draft,'b');
  assert.equal(drillPlan('order',a => a === drill ? draft : emptyAttempt(a),0).next,drill);
}
