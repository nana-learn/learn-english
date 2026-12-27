// Exercise the exact Pages artifact, under a path prefix and in a new browser
// profile. The test runner lives outside web/ and is never part of the deploy.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [root = fileURLToPath(new URL('../web/',import.meta.url)),version] = process.argv.slice(2);
const chrome = process.env.CHROME_BIN || (process.platform === 'darwin' ?
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome');
const temp = process.env.RUNNER_TEMP || join(homedir(),'tmp');
mkdirSync(temp,{recursive:true});
const profile = mkdtempSync(join(temp,'english-browser-'));
const tests = readFileSync(new URL('./student-flows.js',import.meta.url));
const requests = new Set();
const mismatches = new Set();
let finish;
const result = new Promise(resolve => {finish = resolve;});
const server = createServer((req,res) => {
  const url = new URL(req.url,'http://localhost');
  const send = (type,data) => res.writeHead(200,{'Content-Type':`${type}; charset=utf-8`,'Cache-Control':'no-store'}).end(data);
  if (url.pathname === '/') return send('text/html','<!doctype html><meta charset="utf-8"><script defer src="/test.js"></script><body></body>');
  if (url.pathname === '/test.js') return send('text/javascript',tests);
  if (url.pathname === '/result' && req.method === 'POST') {
    let body = '';
    req.on('data',chunk => { body += chunk; });
    req.on('end',() => { res.end(); finish(body); });
    return;
  }
  const match = url.pathname.match(/^\/learn-english\/((?:papers\/)?[a-z0-9-]+\.(?:css|js))?$/);
  if (!match) return res.writeHead(404).end();
  const file = match[1] || 'index.html';
  if (match[1] && url.search !== (version ? `?v=${version}` : '')) mismatches.add(file);
  requests.add(file);
  try {
    const type = file.endsWith('.js') ? 'text/javascript' : file.endsWith('.css') ? 'text/css' : 'text/html';
    return send(type,readFileSync(join(root,file)));
  } catch { res.writeHead(404).end(); }
});
server.listen(0,'127.0.0.1');
await once(server,'listening');
const browser = spawn(chrome,['--headless','--no-first-run','--no-default-browser-check','--disable-background-networking',
  '--disable-extensions','--disable-gpu',`--user-data-dir=${profile}`,'--window-size=1280,900',`http://127.0.0.1:${server.address().port}/`]);
let logs = '';
browser.stderr.on('data',chunk => {logs = (logs+chunk).slice(-2000);});
browser.on('error',error => finish(`Cannot start Chrome: ${error.message}`));
browser.on('exit',code => finish(`Chrome exited before the tests completed (${code}).`));
const timeout = setTimeout(()=>finish('Browser tests timed out.'),45000);
try {
  const outcome = await result;
  if (outcome !== 'ok') throw new Error(`${outcome}\n${logs}`);
  assert.deepEqual([...mismatches],[],'Mixed releases in browser');
  assert(requests.has('papers/hn26-03.js'),'Expected a deferred paper');
  console.log('Chrome passed: mobile and desktop, daily plan, guided practice, reload, paper scores, notebook, mock deadline and versioned assets.');
} finally {
  clearTimeout(timeout);
  server.close();
  if (browser.pid && browser.exitCode === null && browser.signalCode === null) {
    const exited = once(browser,'exit');
    browser.kill();
    await exited;
  }
  rmSync(profile,{recursive:true,force:true,maxRetries:3});
}
