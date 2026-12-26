// Run with Node.js; the public test should work without any local PDFs.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script, runInNewContext } from 'node:vm';

const read = name => readFileSync(new URL(`../web/${name}`, import.meta.url), 'utf8');
const html = read('index.html');
const app = read('app.js');
new Script(app);
for (const asset of ['paper.js', 'app.js', 'style.css']) {
  assert(html.includes(`="${asset}"`), `Missing ${asset}`);
  assert(read(asset).length > 0);
}
for (const [, id] of app.matchAll(/\$\('([\w-]+)'\)/g)) {
  assert(html.includes(`id="${id}"`), `Missing element #${id}`);
}

const sections = runInNewContext(read('paper.js') + '\nsections');
const distribution = [2, 8, 2, 4, 2, 6, 2, 2, 2, 6, 4];
assert.deepEqual(Array.from(sections, s => s.questions.length), distribution);
let n = 0;
for (const section of sections) {
  assert(section.title && section.unit && section.instruction);
  for (const [prompt, options, key, why] of section.questions) {
    n++;
    const choices = options?.split('|') ?? section.choices;
    assert(prompt && why && /^[A-D]$/.test(key), `Question ${n}: missing prompt, answer or explanation`);
    assert.equal(choices.length, 4);
    assert.equal(new Set(choices.map(c => c.trim())).size, 4);
    assert(choices.every(c => c.trim().length > 0));
    if (section.passage?.includes('___')) assert(section.passage.includes(`(${n}) ___`));
  }
  if (section.choices) assert.equal(new Set(section.questions.map(q => q[2])).size, 4);
}
assert.equal(n, 40);
console.log(`OK: ${sections.length} sections, ${n} questions, 4 choices and a rationale per question.`);
