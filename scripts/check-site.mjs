// No source PDFs or npm install required. Load the same static data as index.html.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script, createContext, runInContext } from 'node:vm';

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
const styles = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m => asset(m[1]));
assert(styles.includes('style.css'));
const context = createContext({});
for (const file of scripts) runInContext(read(file), context, { filename: file });
const app = read('app.js');
new Script(app);
for (const [, id] of app.matchAll(/\$\('([\w-]+)'\)/g)) {
  assert((html + app).includes(`id="${id}"`), `Missing element #${id}`);
}
const { activities, tracks, units, grammar, words, emptyAttempt, missingIndex, score, restoreAttempt } =
  runInContext('({ activities, tracks, units, grammar, words, emptyAttempt, missingIndex, score, restoreAttempt })', context);
assert.equal(activities.size, 55);
assert.equal(new Set(Array.from(activities.values(), a => a.storageKey)).size, activities.size);
assert.equal(activities.get('practice').storageKey, 'learn-english:hanoi:01:v1');
assert.deepEqual(Array.from(activities.get('practice').groups, g => g.questions.length), [2,8,2,4,2,6,2,2,2,6,4]);
assert.deepEqual(Array.from(words, w => w.length), [25,21,19,21,24,21,21,24,25,22,21,22]);
for (const [i,u] of units.entries()) {
  assert(u.story && u.example && u.rule && u.speak && u.write && u.sound && u.focus);
  assert(u.grammar.length && u.grammar.every(id => grammar[id-1]));
  assert(activities.has(`unit-${i+1}`));
  const quiz = activities.get(`vocab-${i+1}`);
  words[i].forEach(([term,ipa,meaning], j) => {
    const q = quiz.questions[j];
    assert(term && ipa && meaning && q.prompt.includes(term) && q.prompt.includes(ipa));
    assert.equal(q.choices['ABCD'.indexOf(q.key)], meaning);
  });
}
for (let i=1; i<=4; i++) assert(activities.get(`review-${i}`).lesson.story);
for (const t of grammar) assert(t.rule && t.example && t.trap && t.questions.length >= 3);
const counts = { course: 52, grammar: 48, words: 266, exams: 430 };
for (const [track, list] of Object.entries(tracks)) {
  assert.equal(list.flatMap(a => a.questions).length, counts[track]);
}
const imported = tracks.exams.slice(1);
assert.equal(imported.reduce((n, a) => n + a.written, 0), 8);
assert.equal(imported.reduce((n, a) => n + a.disputed, 0), 10);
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
        assert(/^[A-D?]$/.test(q.key), ref);
        assert.equal(q.choices.length, 4, ref);
        assert.equal(new Set(q.choices.map(c => c.trim())).size, 4, ref);
        assert(q.choices.every(c => c.trim()), ref);
      } else {
        assert(id === '2019-001' && n > 32 && q.key === null, ref);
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
  const wrong = answers.map((answer, i) => questions[i].key === '?' ? 'A' : answer === 'A' ? 'B' : 'A');
  assert.equal(score(item, wrong).correct, 0, id);
  if (item.written) assert.notEqual(missingIndex(item, answers.map((a,i) => questions[i].choices ? a : '   ')), -1);
  assert.equal(restoreAttempt(item, { ...empty, graded: true }).graded, false, id);
  assert.equal(restoreAttempt(item, { ...empty, answers, graded: true }).graded, true, id);
  assert.equal(restoreAttempt(item, { ...empty, part: -1 }).part, 0, id);
  assert.notEqual(missingIndex(item, answers.map((a,i) => i === answers.length-1 ? null : a)), -1, id);
}
const weighted = activities.get('2021-119');
const first = weighted.questions.map((q,i) => i<20 ? q.key : null);
assert.equal(score(weighted, first).grade, 6);
console.log('OK: 12 units, 4 reviews, 16 grammar topics, 266 terms, 10 imported papers + 1 original test; 796 prompts.');
