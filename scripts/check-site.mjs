// No source PDFs or npm install required. Load the same static data as index.html.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script, createContext, runInContext } from 'node:vm';
import { checkPhrases } from './check-phrases.mjs';
import { checkGaps } from './check-gaps.mjs';
import { checkSentences } from './check-sentences.mjs';
import { checkReading } from './check-reading.mjs';
import { checkPronunciation } from './check-pronunciation.mjs';
import { checkCloze } from './check-cloze.mjs';
import { checkOrder } from './check-order.mjs';
import { checkSigns } from './check-signs.mjs';
import { checkNotebook } from './check-notebook.mjs';
import { checkPacing } from './check-pacing.mjs';
import { checkLanguage } from './check-language.mjs';
import { checkPrint } from './check-print.mjs';
import { checkSheets } from './check-sheets.mjs';
import { checkDay } from './check-day.mjs';
import { checkRecall } from './check-recall.mjs';
import { checkProgress } from './check-progress.mjs';
import { checkBackup } from './check-backup.mjs';

const [root = fileURLToPath(new URL('../web/', import.meta.url)), version] = process.argv.slice(2);
const read = name => readFileSync(join(root, name), 'utf8');
const html = read('index.html');
const suffix = version ? `?v=${version}` : '';
function asset(url) {
  const path = url.split('?')[0];
  assert.equal(url, path + suffix, `Unexpected asset version for ${path}`);
  assert(read(path).length, `Empty asset: ${path}`);
  return path;
}
const scripts = [...html.matchAll(/<script defer src="([^"]+)"/g)].map(m => asset(m[1]));
assert.equal(scripts.pop(), 'app.js');
assert.equal(scripts.pop(), 'trainer.js');
assert.equal(scripts.pop(), 'phrase-practice.js');
const styles = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m => asset(m[1]));
assert(styles.includes('style.css') && styles.includes('print.css'));
const context = createContext({});
for (const file of scripts) runInContext(read(file), context, { filename: file });
const app = ['phrase-practice.js', 'trainer.js', 'app.js'].map(read).join('\n');
new Script(app);
for (const [, id] of app.matchAll(/\$\('([\w-]+)'\)/g)) {
  assert((html + app).includes(`id="${id}"`), `Missing element #${id}`);
}
const { activities, tracks, units, grammar, words, emptyAttempt, missingIndex, score, restoreAttempt, choiceLetters } =
  runInContext('({ activities, tracks, units, grammar, words, emptyAttempt, missingIndex, score, restoreAttempt, choiceLetters })', context);
const {wordExamples,exampleLines,exampleForms} = runInContext('({wordExamples,exampleLines,exampleForms})',context);
assert.equal(wordExamples.length,12);
assert.equal(new Set(wordExamples.flat().map(card=>card.line)).size,266);
assert.equal(activities.size, 227);
assert.equal(grammar.length, 30);
assert.equal(tracks.exams.length, 51);
assert.equal(new Set(Array.from(activities.values(), a => a.storageKey)).size, activities.size);
assert.equal(activities.get('practice').storageKey, 'learn-english:hanoi:01:v1');
assert.deepEqual(Array.from(activities.get('practice').groups, g => g.questions.length), [2,8,2,4,2,6,2,2,2,6,4]);
assert.deepEqual(Array.from(words, w => w.length), [25,21,19,21,24,21,21,24,25,22,21,22]);
for (const [i,u] of units.entries()) {
  assert(u.story && u.example && u.rule && u.speak && u.write && u.sound && u.focus);
  assert(u.grammar.length && u.grammar.every(id => grammar[id-1]));
  assert(activities.has(`unit-${i+1}`));
  const quiz = activities.get(`vocab-${i+1}`);
  assert.equal(exampleLines[i].split('\n').length,words[i].length);
  words[i].forEach(([term,ipa,meaning], j) => {
    const q = quiz.questions[j];
    assert(term && ipa && meaning && q.prompt.includes(term) && q.prompt.includes(ipa));
    assert.equal(q.choices['ABCD'.indexOf(q.key)], meaning);
    const card = wordExamples[i][j];
    assert.equal(q.example,card);
    assert.equal(card.entry,term);
    assert.equal(card.answer.toLowerCase(),(exampleForms[card.term]?.[0] || card.term).toLowerCase());
    assert.equal(card.line.split('[').length,2);
    assert(!/[\[\]]/.test(card.sentence) && card.sentence.includes(card.answer));
  });
}
for (let i=1; i<=4; i++) assert(activities.get(`review-${i}`).lesson.story);
for (const t of grammar) assert(t.rule && t.example && t.trap && t.questions.length >= 3);
const counts = { course: 52, grammar: 90, words: 266, drills: 80, language: 96, signs: 24, ordering: 24, cloze: 120, cohesion: 48, sentences: 48, reading: 72, pronunciation: 48, exams: 2030 };
for (const [track, list] of Object.entries(tracks)) {
  assert.equal(list.flatMap(a => a.questions).length, counts[track]);
}
const imported = tracks.exams.filter(item => !item.authored);
assert.equal(imported.length,48);
const series = imported.filter(a => a.paper);
assert.equal(series.length, 38);
assert.equal(series.filter(a => a.paper.minutes === 60).length, 35);
assert.equal(series.filter(a => a.paper.minutes === 90).length, 3);
assert.equal(imported.reduce((n, a) => n + a.written, 0), 44);
assert.equal(imported.reduce((n, a) => n + a.disputed, 0), 103);

// Skill recommendations must not download the lazy papers or disclose unfinished results.
const { hanoiFormat, drillPairs, skillReport, skillPlan, completedPassage } = runInContext(
  '({ hanoiFormat, drillPairs, skillReport, skillPlan, completedPassage })', context);
assert.equal(drillPairs.size, 11);
assert.equal(tracks.drills.length, 22);
for (const [type, weight] of Object.entries(hanoiFormat)) {
  const pair = drillPairs.get(type);
  assert.equal(pair.length, 2);
  const seen = new Set();
  for (const round of pair) {
    const [group] = round.groups;
    assert.equal(group.type, type);
    assert.equal(round.count, weight);
    assert(activities.has(group.tip[1]));
    const solved = completedPassage(group);
    if (['notice','cloze','fill'].includes(type)) {
      assert(solved && !solved.includes('___'), round.id);
      for (const q of group.questions) assert(solved.includes(`[${q.choices['ABCD'.indexOf(q.key)]}]`), round.id);
    } else assert.equal(solved, '');
    if (type === 'reading') {
      const text = group.passage.replace(/[\[\]]/g, '');
      for (const q of group.questions) assert(q.evidence && text.includes(q.evidence), round.id);
    }
    if (['reading','notice','order','cloze','fill'].includes(type)) assert(group.passage, type);
    if (['notice','order','cloze','fill'].includes(type)) {
      assert.equal(group.passage.split('___').length - 1, weight);
      for (let i = 1; i <= weight; i++) assert(group.passage.includes(`(${i})`), type);
    }
    if (type === 'fill') assert.equal(new Set(round.questions.map(q => q.key)).size, 4);
    for (const q of round.questions) {
      const signature = JSON.stringify([q.prompt, q.choices]);
      assert(!seen.has(signature), `Duplicate ${type} drill question`);
      seen.add(signature);
    }
  }
}
const baseline = activities.get('hn26-03');
const disputed = activities.get('2026-019');
const graded = a => ({ ...emptyAttempt(a), graded: true, answers: a.questions.map(q => q.key === '?' ? null : q.key) });
const ungraded = a => ({ ...graded(a), graded: false });
const noRun = () => null;
const fresh = skillReport(tracks.exams, ungraded, noRun);
assert.equal(fresh.paperCount, 0);
assert.equal(skillPlan(fresh, emptyAttempt, 0)[0].type, 'language');
const included = [baseline, disputed, activities.get('2021-119'), activities.get('hn26-36')];
const results = skillReport(included, graded, paper => paper !== baseline ? null : {
  ended: 1, answers: baseline.questions.map((q,i) => i >= 30 && i < 36 ? null : q.key),
});
assert.equal(results.paperCount, 2);
assert.equal(results.stats.get('stress').total, 3); // 019 has a disputed stress item.
assert.equal(results.stats.get('cloze').total, 11);
assert.equal(results.stats.get('reading').correct, 6);
assert.equal(results.stats.get('reading').blank, 6);
assert.equal(skillReport([baseline], ungraded, () => ({ended:null})).paperCount, 0);
assert.equal(baseline.loaded, undefined);
checkPhrases(context);
checkNotebook(context);
checkPacing(context);
checkSheets(context);
checkDay(context);
checkRecall(context);
checkProgress(context);
checkBackup(context);
const now = 1_800_000_000_000;
const [readingA, readingB] = drillPairs.get('reading');
assert.equal(skillPlan(results, emptyAttempt, now)[0].next, readingA);
const savedA = restoreAttempt(readingA, { ...graded(readingA), submittedAt:now });
assert.equal(savedA.submittedAt, now);
const afterA = a => a === readingA ? savedA : emptyAttempt(a);
assert.equal(skillPlan(results, afterA, now)[0].due, false);
const tomorrow = skillPlan(results, afterA, now+86400000);
assert.equal(tomorrow[0].next, readingB);
assert.equal(tomorrow[0].due, true);
const partial = activities.get('drill-signs-b');
const withDraft = a => a === partial ? {answers:['C',null], graded:false} : afterA(a);
assert.equal(skillPlan(results, withDraft, now+86400000)[0].next, partial);
assert(skillPlan(results, graded, now).every(row => !row.next));

for (const item of series) {
  const { id, questions } = item;
  assert.match(id, /^hn26-\d\d$/);
  assert(!item.loaded && !questions[0].prompt, `Expected deferred content: ${id}`);
  const mixed = item.paper.minutes === 90;
  assert.equal(item.written, mixed ? 12 : 0);
  assert.equal(questions.filter(q => choiceLetters(q) === 'TF').length, mixed ? 4 : 0);
  // Restoring an attempt in the catalog must not depend on the deferred strings.
  const saved = { part: 1, graded: true, answers: questions.map(q => q.key === null ? 'sample' : q.key === '?' ? null : q.key) };
  assert(restoreAttempt(item, saved).graded, id);
  const file = `papers/${id}.js`;
  runInContext(read(file), context, {filename: file});
  assert(item.loaded, file);
  item.groups.forEach((group, i) => {
    const type = item.paper.plan[i][0];
    if (['notice', 'cloze', 'fill', 'reading', 'dictionary'].includes(type)) {
      assert(group.passage?.length > 0, `${id} ${type}: missing text`);
    }
    if (['notice', 'cloze', 'fill'].includes(type)) {
      assert.equal(group.passage.split('___').length - 1, group.questions.length, `${id} ${type}: blank count`);
    }
  });
  assert(restoreAttempt(item, saved).graded, id);
  if (mixed) {
    assert.equal(restoreAttempt(item, {...saved, answers: saved.answers.with(22, 'A')}).graded, false);
    assert.equal(restoreAttempt(item, {...saved, answers: saved.answers.with(28, ' ')}).graded, false);
  }
}
checkGaps(context);
checkSentences(context);
checkReading(context);
checkPronunciation(context);
checkCloze(context);
checkOrder(context);
checkSigns(context);
checkLanguage(context);
checkPrint(context);
for (const item of activities.values()) {
  const { id, groups, questions } = item;
  assert(item.title && item.label && item.count > 0, id);
  let n = 0;
  for (const group of groups) {
    assert(group.title && group.instruction && group.questions.length && group.start === n, id);
    if (imported.includes(item)) assert(group.tip?.[0] && activities.has(group.tip[1]), `Study link: ${id}`);
    for (const q of group.questions) {
      const ref = `${id} Q${++n}`;
      assert(q.prompt?.trim() && q.why?.trim(), ref);
      if (q.choices) {
        assert(/^[A-D?TF]$/.test(q.key), ref);
        assert.equal(q.choices.length, choiceLetters(q).length, ref);
        assert.equal(new Set(q.choices.map(c => c.trim())).size, q.choices.length, ref);
        if (choiceLetters(q) === 'TF') assert.deepEqual(Array.from(q.choices), ['True','False'], ref);
        assert(q.choices.every(c => c.trim()), ref);
      } else {
        assert(q.key === null && ((id === '2019-001' && n > 32) || (item.paper?.minutes === 90 && n > 28)), ref);
      }
      if (item.paper) {
        assert(q.detail?.skill && q.detail.remember, `Missing review: ${ref}`);
        if (q.key === '?') assert(q.detail.note && q.detail.reference, ref);
        if (q.choices?.length === 4) {
          const answer = q.detail.reference || q.key;
          assert.equal(Object.keys(q.detail.other).sort().join(''), 'ABCD'.replace(answer, ''), ref);
          assert(Object.values(q.detail.other).every(text => text.trim().length), ref);
        }
        if (q.key === null) assert(q.why.includes(' → '), `Missing model answer: ${ref}`);
      }
      if (/^\(\d+\)$/.test(q.prompt)) assert(group.passage?.includes(`(${n})`), `Missing blank: ${ref}`);
      if (group.title === 'Phát âm') assert(q.choices.every(c => /\[.+?\]/.test(c)), `Missing underline: ${ref}`);
      const para = q.prompt.match(/paragraph (\d+)/i);
      if (para) {
        const passage = group.passage?.split('\n\n')[Number(para[1])-1];
        assert(passage, `Missing paragraph: ${ref}`);
        const word = q.prompt.match(/\[(.+?)\]/);
        if (word) assert(passage.toLowerCase().includes(word[1].toLowerCase()), `Wrong paragraph: ${ref}`);
      }
      assert(!/\.pdf|loigiaihay\.com|\ufffd|BIÊN SOẠN|ĐỀ THAM KHẢO/i.test(JSON.stringify(q)), ref);
    }
  }
  if (imported.includes(item)) assert.equal(n, id === '2021-119' ? 30 : 40, id);
  const empty = emptyAttempt(item);
  const answers = questions.map(q => !q.choices ? 'My answer.' : q.key === '?' ? null : q.key);
  assert.equal(missingIndex(item, answers), -1, id);
  assert.equal(score(item, answers).correct, item.count, id);
  assert.equal(score(item, answers).grade, item.written ? null : 10, id);
  assert.equal(score(item, empty.answers).correct, 0, id);
  const wrong = answers.map((answer, i) => {
    const keys = choiceLetters(questions[i]);
    return questions[i].key === null ? 'sample' : answer === keys[0] ? keys[1] : keys[0];
  });
  assert.equal(score(item, wrong).correct, 0, id);
  if (item.written) assert.notEqual(missingIndex(item, answers.map((a,i) => questions[i].choices ? a : '   ')), -1);
  assert.equal(restoreAttempt(item, { ...empty, graded: true }).graded, false, id);
  assert.equal(restoreAttempt(item, { ...empty, answers, graded: true }).graded, true, id);
  assert.equal(restoreAttempt(item, { ...empty, part: -1 }).part, 0, id);
  const required = questions.findIndex(q => q.key !== '?');
  assert.equal(missingIndex(item, answers.map((a,i) => i === required ? null : a)), required, id);
}
const weighted = activities.get('2021-119');
const first = weighted.questions.map((q,i) => i<20 ? q.key : null);
assert.equal(score(weighted, first).grade, 6);
const { mockPapers, startMock, closeMock, mockSeconds, restoreMock, mockReport, missedQuestions, formatClock } =
  runInContext('({ mockPapers, startMock, closeMock, mockSeconds, restoreMock, mockReport, missedQuestions, formatClock })', context);
const mock = activities.get('hanoi-02');
assert(mockPapers.includes(mock));
const diagnostic = activities.get('hanoi-03');
assert(mockPapers.includes(diagnostic));
assert.deepEqual(Array.from(diagnostic.groups,g => [g.type,g.questions.length]),Array.from(mock.groups,g => [g.type,g.questions.length]));
const existingItems = new Set(tracks.exams.filter(p=>p !== diagnostic).flatMap(p=>p.questions.map(q=>JSON.stringify([q.prompt,q.choices]))));
for (const q of diagnostic.questions) assert(!existingItems.has(JSON.stringify([q.prompt,q.choices])),`Duplicate: ${q.prompt}`);
assert(mockPapers.includes(activities.get('2025-011')));
assert.deepEqual(Array.from(mock.groups, g => [g.type, g.questions.length]),
  Array.from(activities.get('2026-019').groups, g => [g.type, g.questions.length]));
for (const id of ['2026-019', 'hn26-36', '2021-119', '2023-001', 'unit-2']) {
  assert.throws(() => startMock(activities.get(id), 0));
}
for (const paper of mockPapers) {
  assert.equal(paper.count, 40);
  assert(paper.questions.every(q => q.choices.length === 4 && /^[A-D]$/.test(q.key)));
  assert(paper.groups.every(g => activities.has(g.tip[1])));
}
const timed = startMock(mock, 1000);
assert.equal(formatClock(mockSeconds(timed, 1000)), '60:00');
timed.answers[0] = mock.questions[0].key;
timed.answers[1] = mock.questions[1].key === 'D' ? 'A' : 'D';
timed.flags[0] = true;
const resumed = restoreMock(JSON.parse(JSON.stringify(timed)));
assert(resumed.flags[0]);
assert.equal(closeMock(resumed, 3600999), false);
assert.equal(formatClock(mockSeconds(resumed, 3600999)), '00:01');
assert.equal(closeMock(resumed, 4000000), true);
assert.equal(resumed.ended, 3601000);
assert.equal(closeMock(resumed, 5000000), false);
const report = mockReport(mock, resumed);
assert.deepEqual([report.correct,report.wrong,report.blank,report.grade], [1,1,38,0.25]);
assert.equal(report.groups[0].errors.length, 8);
assert.equal(closeMock(timed, 61000, true), true);
assert.equal(mockSeconds(timed, 3620000), 3540);
assert.equal(restoreMock({...timed, index:40}), null);
assert.equal(restoreMock({...timed, answers:['B']}), null);
const mixedPaper = activities.get('hn26-36');
const errors = missedQuestions(mixedPaper, mixedPaper.questions.map(() => null));
assert.equal(errors.length, mixedPaper.count);
assert(errors.every(i => i < 28 && mixedPaper.questions[i].key !== '?'));
console.log(`OK: ${activities.size} activities + 48 phrase pairs + 266 recall cards, 3,360 prompts, ${tracks.exams.length} papers, ${mockPapers.length} mock options; local backups, score history, daily plans, printable booklets, sheet scoring, language previews, signs, sentence ordering, context blanks, pronunciation models, reading evidence, sentence comparisons, gap boards, grading, deadlines, pacing, mistake notebook and review schedules passed.`);
