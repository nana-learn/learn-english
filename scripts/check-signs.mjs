import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

export function checkSigns(context) {
  const {activities, tracks, units, signSets, signTraps, signParts, signPictures, signSymbols, signReport,
    setEliminated, emptyAttempt, restoreAttempt, score, missingIndex, drillPlan} = runInContext(
    `({activities,tracks,units,signSets,signTraps,signParts,signPictures,signSymbols,signReport,
       setEliminated,emptyAttempt,restoreAttempt,score,missingIndex,drillPlan})`, context);
  assert.equal(tracks.signs.length,units.length);
  const symbols = new Set(), traps = new Set(), sources = new Set();
  const counts = {signs:0, drills:0, exams:0};
  let images = 0, disputed = 0;
  for (const a of activities.values()) {
    for (const group of a.groups.filter(g => g.type === 'signs')) {
      for (const [j,q] of group.questions.entries()) {
        const ref = `${a.id} Q${group.start+j+1}`;
        counts[a.track]++;
        const part = signParts(q);
        assert(part?.text.trim() && part.ask.trim() && q.choices.length === 4,ref);
        assert(q.prompt.includes(part.text) && q.prompt.includes(part.ask),ref);
        if (q.key === '?') disputed++;
        if (signPictures.has(part.text)) {
          const [name,,alt = part.text] = signPictures.get(part.text);
          assert(signSymbols[name]?.[1] && alt.trim(),ref);
          symbols.add(name);
          images++;
        }
        if (a.track !== 'signs' && !['2025-011','2026-019','hanoi-03'].includes(a.id)) continue;
        assert.equal(Object.keys(q.detail.other).sort().join(''),'ABCD'.replace(q.key,''),ref);
        assert(q.detail.highlights.length || signPictures.has(part.text),ref);
        for (const clue of q.detail.highlights) assert(part.text.includes(clue),`${ref}: ${clue}`);
        if (a.track !== 'signs') continue;
        const unit = tracks.signs.indexOf(a);
        assert.equal(a.id,`bien-${unit+1}`);
        assert(!sources.has(part.text),ref);
        sources.add(part.text);
        assert.equal(part.kind,j ? 'message' : 'notice');
        const options = signSets[unit].items[j].options;
        assert.equal(options.filter(([,tag]) => tag === 'ok').length,1,ref);
        assert(options.every(([,tag,why]) => (tag === 'ok' || signTraps[tag]) && why.trim()),ref);
        for (const trap of Object.values(q.detail.signTraps)) traps.add(trap);
      }
    }
  }
  assert.deepEqual(counts,{signs:24,drills:4,exams:94});
  assert.deepEqual([images,disputed,traps.size],[19,9,9]);
  assert.equal(symbols.size,Object.keys(signSymbols).length);
  const first = tracks.signs[0];
  const data = emptyAttempt(first);
  for (const id of 'ABCD') setEliminated(data,0,id,true);
  assert.equal(data.eliminated[0],'ABC');
  assert.equal(data.answers[0],null);
  assert.equal(missingIndex(first,data.answers),0);
  assert.equal(score(first,data.answers).correct,0);
  assert.equal(signReport(() => data).length,0);
  setEliminated(data,0,'A',false);
  data.answers[0] = 'A';
  setEliminated(data,0,'A',true);
  assert.equal(data.eliminated[0],'BC');
  const saved = restoreAttempt(first,JSON.parse(JSON.stringify(data)));
  assert.deepEqual(saved.eliminated,data.eliminated);
  data.answers[1] = 'D';
  data.graded = true;
  assert.equal(score(first,data.answers).correct,1);
  const report = signReport(a => a === first ? data : emptyAttempt(a));
  assert.equal(report[0][0],'cost');
  assert.equal(report[0][1][0].number,1);
  const exam = activities.get('2026-019');
  const old = {answers:exam.questions.map(q => q.key === '?' ? null : q.key),part:0,graded:true};
  const restored = restoreAttempt(exam,{...old,eliminated:{0:'D',34:'AB',35:'ABCX'}});
  assert(restored.graded && score(exam,restored.answers).grade === 10);
  assert.deepEqual(structuredClone(restored.eliminated),{'34':'A'});
  assert(!restoreAttempt(exam,old).eliminated);
  const drill = activities.get('drill-signs-b');
  const draft = emptyAttempt(drill);
  setEliminated(draft,1,'A',true);
  assert.equal(drillPlan('signs',a => a === drill ? draft : emptyAttempt(a),0).next,drill);
}
