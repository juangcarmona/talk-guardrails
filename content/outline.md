# Outline

Scene by scene. It started from the first version of the deck: `presentations` commit `56b7388` (2026-09-22), the version given at the DevEx Chapter Roundtable. On-screen wording stays close to verbatim; the Spanish is a translation of it. **Source** is the page in `talks/soft-and-hard-guardrails/deck/pages/` at that commit. Status: *content* (original text restored, drawing still to come) or *designed*.

## NetCoreConf Barcelona 2026 (31 sheets, 40 minutes)

The road no longer moves under every sheet. A scene (▶) is a short scripted moment on the road with one arcade caption; it plays once and holds its last frame. A slide keeps the road still behind it, blurred and darkened, where the previous scene left it. Each scene's script is its `shot` in `src/scenes.tsx`: form, lorries and `end` (`crash` holds on GAME OVER, `pass` a beat after the lorry, `halt` when the car stops, or a number of seconds).

Timing: opening to 3:00, Stage 1 to 13:00, Stage 2 to 18:00, Stage 3 to 34:00, Stage 4 to 39:00, questions until 45:00.

| PK | Sheet | Kind | Stage | Road / content |
| --- | --- | --- | --- | --- |
| 01 | `title` | ▶ | — | `start`: parked, INSERT COIN, drives off and holds after 10 s |
| 02 | `soft-code` | slide | — | The AGENTS.md rule, `OrdersController` going straight to `_db.Orders`, everything green. The question is left open |
| 03 | `all-green` | ▶ | — | `paint`, lorry, over the edge. PINTURA PERFECTA. TODO EN VERDE. |
| 04 | `definition` | slide | 1 | Guardrail: keeps a change within acceptable limits. Some guide, others block |
| 05 | `no-rails` | ▶ | 1 | `gravel`, over the edge |
| 06 | `paint-scene` | ▶ | 1 | `paint`, a close pass we survive |
| 07 | `barrier-scene` | ▶ | 1 | `barrier`, a scrape, back on the road |
| 08 | `two-kinds` | slide | 1 | Soft and hard: where the rule lives |
| 09 | `determinism` | slide | 1 | Same change ten times: neutral marks, one red mark that reaches production (an example); 1 vs 0 reach production |
| 10 | `evidence` | slide | 1 | −5.6 % lower odds per function written (McMillan 2026) and 80 different answers in 1,000 (Thinking Machines 2025), with sources |
| 11 | `two-axes` | slide | 1 | "Blocking is not the same as being deterministic": 2×2, AI reviewer as the odd cell (Böckeler 2026) |
| 12 | `thesis` | slide | 1 | "If the rule matters, make it executable." |
| 13 | `soft-practice` | slide | 2 | Who checks each rule; "Nobody" in red |
| 14 | `good-paint` | slide | 2 | Preferences, the repo's tools, checkable rules |
| 15 | `surfaces` | slide | 3 | Commit, Build, CI, In the car: what each stops and who can remove it |
| 16 | `kerb` | ▶ | 3 | `stones`, a scrape |
| 17 | `commit` | slide | 3 | `.husky` hooks for a .NET repo with a frontend; skipped with `--no-verify` |
| 18 | `fence` | ▶ | 3 | `logs`, a scrape |
| 19 | `build` | slide | 3 | `.editorconfig`: `MOD002` error, `CA1848` warning |
| 20 | `build-console` | slide | 3 | The `<Error/>` of the MSBuild reference guard, then the real `dotnet build` output (the ItemGroup is in the notes) |
| 21 | `steel` | ▶ | 3 | `barrier`, a scrape |
| 22 | `arch-test` | slide | 3 | NetArchTest rule and real failing `dotnet test` output: answers sheet 02 |
| 23 | `in-car` | ▶ | 3 | `paint`, lorry; the car drifts, a large warning lamp with BLOQUEADO lights and the car corrects itself (`assist`) |
| 24 | `deny` | slide | 3 | The limiter: the two `permissions.deny` rules, large; the docs' caveat in a small line; OWASP LLM06 |
| 25 | `agent-hook` | slide | 3 | PreToolUse hook that blocks piped test runs without pipefail |
| 26 | `agent-console` | slide | 3 | Real hook output under BLOCKED and ALLOWED headers; the agent reads the message and retries |
| 27 | `gaming` | slide | 3 | Four ways an agent gets round hard rules, each with its countermeasure |
| 28 | `black-spot` | ▶ | 4 | `paint` and over the edge, then `steel` and a scrape |
| 29 | `ladder` | slide | 4 | Remembered, warned, detected, impossible (`PrivateAssets="compile"`), blue to amber to red |
| 30 | `takeaway` | slide | 4 | "Every soft guardrail is a hard one nobody has written yet" |
| 31 | `contact` | ▶ | — | `mirador`, CONTINUE?, QR and email |

Speaker notes: `content/speaker-notes.es.md` (main) and `speaker-notes.md`.

Every snippet and console output on screen was run for real. Sources and outputs are in `research/snippets/` (see its README).

## Research behind the rewrite

- Claude Code docs, hooks guide: hooks give "deterministic control: certain actions always happen rather than relying on the LLM to choose to run them"; exit code 2 blocks the action. https://code.claude.com/docs/en/hooks-guide
- Birgitta Böckeler, "Harness engineering for coding agent users", martinfowler.com, 2 April 2026: guides (feedforward) and sensors (feedback); computational controls are "deterministic and fast", inferential ones are slower and non-deterministic. https://martinfowler.com/articles/harness-engineering.html
- "Deterministic guardrails: prompts steer, hooks enforce", dev.to: "A prompt is the channel that can only ask. A gate is the channel that can refuse." https://dev.to/reporails/deterministic-guardrails-prompts-steer-hooks-enforce-14ag
- D. McMillan, "Instruction Adherence in Coding Agent Configuration Files", arXiv 2605.10039, May 2026: 1,650 Claude Code sessions, 16,050 observations, OR 0.944 per extra generated function. Non-monotonic and found post hoc; file size, position, conflicts and architecture had no detectable effect. https://arxiv.org/abs/2605.10039
- Horace He and Thinking Machines, "Defeating Nondeterminism in LLM Inference", 10 September 2025: 1,000 completions at temperature 0, 80 unique, identical for 102 tokens, split at 103; cause is lack of batch invariance. https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/
- Gloaguen et al., "Evaluating AGENTS.md…", arXiv 2602.11988, 2026: context files generally don't improve success and add more than 20% inference cost. The "2.5× tool use" figure is not in the abstract and is kept off screen. https://arxiv.org/abs/2602.11988
- Claude Code docs, permissions: deny syntax `Bash(git push --force *)`; a deny rule is not a security boundary; managed settings override everything. https://code.claude.com/docs/en/permissions
- OWASP Top 10 for LLM Applications 2025, LLM06 Excessive Agency. https://genai.owasp.org/llmrisk/llm062025-excessive-agency/
- GitHub Copilot hooks reference: `preToolUse` can deny. https://docs.github.com/en/copilot/reference/hooks-reference

Readability pass (6 December 2026): line highlights in code are amber, red only means hard; code at 32 px; secondary grey `#c4cad4`; scene captions without "Stage n"; the audience footer shows only `PK nn / 31`, the id and the clock are in the presenter window.
