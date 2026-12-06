// Claude Code Stop hook: the agent can't finish while dotnet test fails.
// Register it in .claude/settings.json under hooks.Stop as `node .claude/hooks/tests-before-done.mjs`.
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const { stop_hook_active } = JSON.parse(readFileSync(0, 'utf8'));
// Already sent back once by this hook: let it stop and report, or a test that can't pass loops forever.
if (stop_hook_active) process.exit(0);
const tests = spawnSync('dotnet', ['test'], { encoding: 'utf8' });
if (tests.status !== 0) {
  console.error('dotnet test is failing. Fix it before you finish.');
  process.exit(2);
}
