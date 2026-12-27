import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

export function checkPhrases(context) {
  const { phraseBank, phrases, phraseTargets, activities, emptyAttempt, phrasePriorities,
    planPhrases, newPhraseSession, checkPhrase, phraseResults, nextPhraseReview, restorePhraseBook } =
    runInContext(`({ phraseBank, phrases, phraseTargets, activities, emptyAttempt, phrasePriorities,
      planPhrases, newPhraseSession, checkPhrase, phraseResults, nextPhraseReview, restorePhraseBook })`, context);

  assert.equal(phraseBank.length, 12);
  assert.equal(phrases.size, 48);
  const now = 1_800_000_000_000;
  const day = 86400000;
  const prompts = new Set();
  for (const [unit, list] of phraseBank.entries()) {
    assert.equal(list.length, 4);
    for (const [term, meaning, recall, prompt, options, why] of list) {
      const p = phrases.get(term.replaceAll(' ', '-'));
      assert(p && p.term === term && p.unit === unit + 1, term);
      assert(meaning && why && p.key, term);
      assert.equal(options.split('|').filter(v => v.startsWith('*')).length, 1, term);
      assert.equal(p.choices.length, 4);
      assert.equal(new Set(p.choices).size, 4);
      for (const sentence of [recall, prompt]) {
        assert.equal(sentence.split('___').length, 2, term);
        assert(!prompts.has(sentence), sentence);
        prompts.add(sentence);
      }
      const book = {records:{}, session:newPhraseSession([p.id])};
      book.session.draft = `  ${term.toUpperCase().replaceAll(' ', '   ')}. `;
      assert(checkPhrase(book, false, now));
      assert(!checkPhrase(book, false, now), 'Cannot submit a step twice');
      assert.equal(Object.keys(book.records).length, 0, 'Recall alone cannot advance the schedule');
      book.session.index++;
      book.session.draft = p.key;
      assert(checkPhrase(book, false, now));
      assert.equal(book.records[p.id].level, 1);
      assert.equal(book.records[p.id].due, now + day);
    }
  }
  assert.equal(prompts.size, 96);
  for (const [activityId, links] of Object.entries(phraseTargets)) {
    const activity = activities.get(activityId);
    for (const [number, id] of Object.entries(links)) {
      assert(phrases.has(id), id);
      assert(/^[A-D]$/.test(activity?.questions[number-1]?.key), `${activityId} Q${number}`);
    }
  }
  const vocab = activities.get('vocab-1');
  const vocabRun = {graded:true, answers:vocab.questions.map(q => q.key)};
  vocabRun.answers[4] = vocabRun.answers[4] === 'A' ? 'B' : 'A';
  const vocabMiss = phrasePriorities(a => a === vocab ? vocabRun : emptyAttempt(a), () => null);
  assert.deepEqual([...vocabMiss], ['cut-down-on']);
  // A prediction is not an exam answer, and two misses on the same phrase
  // must still result in one item in the review queue.
  const cloze = activities.get('dien-3');
  const contextRun = emptyAttempt(cloze);
  contextRun.cloze.guesses[1] = 'off';
  const fromCloze = a => a === cloze ? contextRun : emptyAttempt(a);
  assert.equal(phrasePriorities(fromCloze, () => null).size, 0);
  contextRun.answers = cloze.questions.map(q => q.key);
  contextRun.graded = true;
  assert.equal(phrasePriorities(fromCloze, () => null).size, 0);
  contextRun.answers[1] = contextRun.answers[4] = 'A';
  const otherCloze = activities.get('dien-9');
  const repeated = {...emptyAttempt(otherCloze), graded:true, answers:otherCloze.questions.map(q => q.key).with(9,'A')};
  const fromBoth = a => a === otherCloze ? repeated : fromCloze(a);
  assert.deepEqual([...phrasePriorities(fromBoth, () => null)], ['cut-down-on','pay-attention-to']);
  const study = emptyAttempt(activities.get('2026-019'));
  const getStudy = a => a.id === '2026-019' ? study : emptyAttempt(a);
  assert.equal(phrasePriorities(getStudy, () => null).size, 0);
  study.answers = activities.get('2026-019').questions.map(q => q.key);
  study.graded = true;
  study.answers[5] = 'B';
  const run = {ended:null, answers:activities.get('hn26-03').questions.map(q => q.key)};
  run.answers[6] = null;
  const getTimed = a => a.id === 'hn26-03' ? run : null;
  assert.deepEqual([...phrasePriorities(getStudy, getTimed)], ['set-a-goal']);
  run.ended = now;
  const priority = phrasePriorities(getStudy, getTimed);
  assert(priority.has('look-forward-to'));
  assert(!activities.get('hn26-03').loaded, 'No lazy papers needed to prioritise phrases');

  const ids = ['cut-down-on', 'turn-off'];
  const book = {records:{}, session:newPhraseSession(ids)};
  assert(!checkPhrase(book, false, now));
  assert(checkPhrase(book, true, now));
  book.session.index++;
  book.session.draft = 'turn off';
  const restored = restorePhraseBook(JSON.parse(JSON.stringify(book)));
  assert.equal(restored.session.draft, 'turn off');
  assert(checkPhrase(restored, false, now));
  restored.session.index++;
  restored.session.draft = phrases.get(ids[0]).key;
  assert(checkPhrase(restored, false, now));
  restored.session.index++;
  restored.session.draft = 'A';
  assert(checkPhrase(restored, false, now));
  assert.deepEqual(Array.from(phraseResults(restored.session), r => [r.recall,r.exam]), [[false,true],[true,false]]);
  assert.equal(restored.records['turn-off'].due, now+600000);
  const plan = planPhrases(restored.records, priority, now+600000);
  assert.equal(plan.next.length, 5);
  assert.equal(new Set(plan.next).size, 5);
  assert(ids.every(id => plan.next.slice(0,2).includes(id)));
  assert(priority.has(plan.next[2]));
  const record = nextPhraseReview(undefined, true, now);
  assert.equal(nextPhraseReview(record, true, now+1), record);
  assert.equal(nextPhraseReview(record, true, now+day).due, now+4*day);
  const lapse = nextPhraseReview(record, false, now);
  assert.equal(lapse.level, 0);
  assert.equal(nextPhraseReview(lapse, true, now+1), lapse);
  assert.equal(nextPhraseReview(lapse, true, lapse.due).level, 1);
  let current = record;
  for (const delay of [3, 7, 14, 14]) {
    const next = nextPhraseReview(current, true, current.due);
    assert.equal(next.due - current.due, delay * day);
    current = next;
  }
  const allScheduled = Object.fromEntries([...phrases.keys()].map(id => [id, record]));
  assert.equal(planPhrases(allScheduled, priority, now).next.length, 0);
  assert.equal(planPhrases(allScheduled, priority, record.due).due.length, 48);
  assert.equal(restorePhraseBook({session:{ids:['bad']}}).session, null);
  assert.equal(restorePhraseBook({session:{...book.session, index:10}}).session, null);
  assert.equal(restorePhraseBook({session:{...book.session, draft:123}}).session, null);
  assert(!newPhraseSession(['turn-off','turn-off']));
}
