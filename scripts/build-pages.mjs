// Build a deployment copy only. Keep web/ usable directly from the filesystem.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [output, version] = process.argv.slice(2);
if (!output || !/^[a-zA-Z0-9._-]+$/.test(version ?? '')) {
  throw new Error('Usage: node scripts/build-pages.mjs <new-directory> <release-id>');
}

mkdirSync(output);
cpSync(new URL('../web/', import.meta.url), output, { recursive: true });
const index = join(output, 'index.html');
const html = readFileSync(index, 'utf8');
// A new index must not reuse a previous release’s cached scripts or stylesheet.
const versioned = html.replace(/\b((?:src|href)=["'])([\w./-]+\.(?:js|css))(?=["'])/g, `$1$2?v=${version}`);
writeFileSync(index, versioned);
