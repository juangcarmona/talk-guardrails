// Fails if any .ts/.tsx file under the given folder uses a raw hex colour instead of a design token.
// node check-tokens.mjs [folder]
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.argv[2] ?? 'src';
const files = [];
const walk = dir => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) { if (name !== 'node_modules' && name !== 'tokens') walk(path); }
    else if (/\.tsx?$/.test(name)) files.push(path);
  }
};
walk(root);
let found = 0;
for (const file of files) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    for (const [hex] of line.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
      console.error(`${relative(root, file)}:${i + 1}  raw hex colour ${hex}: use a design token`);
      found++;
    }
  });
}
if (found) { console.error(`FAIL: ${found} raw colour(s)`); process.exit(1); }
console.log('OK: no raw colours');
