import { readFileSync } from 'node:fs';

// Educational interception only: this text check does not prove that a
// command used pipefail or that every wrapper path is covered. A trusted
// executor should run verification directly and capture its exit status.
const { tool_input } = JSON.parse(readFileSync(0, 'utf8'));
const cmd = tool_input.command ?? '';
const runsTests = /\b(dotnet test|pytest|npm test)\b/.test(cmd);
const piped = /\|\s*(tail|head|grep)\b/.test(cmd);
if (runsTests && piped && !/pipefail/.test(cmd)) {
  console.error('The exit code comes from tail, not from the tests. Use set -o pipefail.');
  process.exit(2);
}
