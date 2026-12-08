// Illustrative Stop hook: a first failure keeps the agent working, but this
// hook is not itself an acceptance boundary.
// Register it in .claude/settings.json under hooks.Stop as `node .claude/hooks/tests-before-done.mjs`.
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const { stop_hook_active } = JSON.parse(readFileSync(0, 'utf8'));
const tests = spawnSync('dotnet', ['test'], { encoding: 'utf8' });
if (tests.status !== 0) {
  console.error('dotnet test is failing. Fix it before you finish.');
  // Avoid an infinite correction loop. A trusted workflow must still reject
  // this candidate using the captured non-zero status.
  process.exit(stop_hook_active ? (tests.status || 1) : 2);
}
