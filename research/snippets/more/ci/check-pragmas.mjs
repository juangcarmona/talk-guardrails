// Fails if a #pragma warning disable in a .cs file has no reason after it (// <why>).
// node check-pragmas.mjs [folder]   (generated EF migrations are skipped)
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.argv[2] ?? 'src';
const files = [];
const walk = dir => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) { if (!['bin', 'obj', 'node_modules', 'Migrations'].includes(name)) walk(path); }
    else if (name.endsWith('.cs')) files.push(path);
  }
};
walk(root);
let found = 0;
for (const file of files) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    if (/#pragma\s+warning\s+disable/.test(line) && !/\/\/\s*\S/.test(line)) {
      console.error(`${relative(root, file)}:${i + 1}  #pragma without a reason: add // <why>`);
      found++;
    }
  });
}
if (found) { console.error(`FAIL: ${found} pragma(s) without a reason`); process.exit(1); }
console.log('OK: every pragma says why');
