# Outline

Sheet by sheet, for NetCoreConf Barcelona 2026 (10:15–11:00). The deck began as the DevEx Chapter Roundtable version (`presentations` commit `56b7388`, 2026-09-22) and was rebuilt for this event around six stages: the road, paint, steel, who is driving, guarding the guardrails and the whole road. Every inventory shown on screen, with its examples and limits, is in [`research/guardrails-catalog.md`](../research/guardrails-catalog.md).

## NetCoreConf Barcelona 2026 (96 sheets, about 43 minutes)

A scene (▶) is a short scripted moment on the road with one arcade caption; it plays once and holds its last frame. A slide keeps the road still behind it, blurred and darkened. Each scene's script is its `shot` in `src/scenes.tsx`; the form is listed after the title. Inventory sheets (`inv-*`) reveal their tiles row by row and are not explained tile by tile.

Timing (running total at the end of each stage): opening 1:40 · Stage 1 6:55 · Stage 2 13:45 · Stage 3 25:35 · Stage 4 34:12 · Stage 5 39:07 · Stage 6 42:42 · goodbye 42:57. That leaves about two minutes of slack in 45. If running late, cut `process`, `lh1002-refs`, `paint-claude-md`, `inv-tests-ops` and `references`, in that order.

Durations come from the first line of each sheet in `content/speaker-notes.es.md` (main) and `speaker-notes.md`.

| PK | Sheet | Kind | Stage | Title · road | Clicks | Time |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | `title` | ▶ | — | OutRun: guardrails for coding agents · `start` | 0 | 0:40 |
| 02 | `soft-code` | slide | — | The rule was written down | 2 | 0:50 |
| 03 | `all-green` | ▶ | — | Perfect paint, all green · `paint` | 0 | 0:10 |
| 04 | `definition` | slide | 1 | Guardrail | 1 | 0:30 |
| 05 | `no-rails` | ▶ | 1 | Nothing at the edge · `gravel` | 0 | 0:10 |
| 06 | `paint-scene` | ▶ | 1 | Paint warns · `paint` | 0 | 0:10 |
| 07 | `barrier-scene` | ▶ | 1 | Steel won’t let you through · `barrierScene` | 0 | 0:10 |
| 08 | `road-map` | slide | 1 | The road and the repo | 0 | 0:30 |
| 09 | `two-kinds` | slide | 1 | Two kinds of guardrail | 2 | 0:30 |
| 10 | `determinism` | slide | 1 | The same change, ten times | 2 | 0:30 |
| 11 | `evidence` | slide | 1 | Two experiments | 1 | 0:40 |
| 12 | `two-axes` | slide | 1 | Hard is not the same as deterministic | 5 | 0:50 |
| 13 | `axes-lessons` | slide | 1 | What follows from the two axes | 2 | 0:25 |
| 14 | `feed` | slide | 1 | Before and after: feedforward and feedback | 2 | 0:30 |
| 15 | `thesis` | slide | 1 | Shape, constrain, verify | 2 | 0:20 |
| 16 | `soft-practice` | slide | 2 | Who checks each rule | 0 | 0:25 |
| 17 | `inv-context-1` | slide | 2 | Instructions and context · 1/2 | 2 | 0:30 |
| 18 | `inv-context-2` | slide | 2 | Instructions and context · 2/2 | 2 | 0:25 |
| 19 | `md-not-compiler` | slide | 2 | A rule in Markdown is not a compiler rule | 1 | 0:15 |
| 20 | `paint-claude-md` | slide | 2 | Paint · CLAUDE.md | 1 | 0:20 |
| 21 | `paint-adr` | slide | 2 | Paint · an ADR that says so | 1 | 0:25 |
| 22 | `paint-skill` | slide | 2 | The same skill, paint and steel | 1 | 0:30 |
| 23 | `inv-product-1` | slide | 2 | Product and specification · 1/2 | 1 | 0:30 |
| 24 | `inv-product-2` | slide | 2 | Product and specification · 2/2 | 2 | 0:25 |
| 25 | `pdac` | slide | 2 | From described to checked | 2 | 0:40 |
| 26 | `inv-ai-1` | slide | 2 | Probabilistic verification · 1/2 | 2 | 0:25 |
| 27 | `inv-ai-2` | slide | 2 | Probabilistic verification · 2/2 | 2 | 0:25 |
| 28 | `ai-pipeline` | slide | 2 | Cheap where possible, strong where it matters | 5 | 0:35 |
| 29 | `ai-limits` | slide | 2 | What an AI evaluator doesn’t guarantee | 4 | 0:30 |
| 30 | `good-paint` | slide | 2 | Paint that works | 3 | 0:30 |
| 31 | `kerb` | ▶ | 3 | The compiler: a kerb · `stonesScene` | 0 | 0:10 |
| 32 | `inv-compiler-1` | slide | 3 | Language and compiler · 1/2 | 1 | 0:30 |
| 33 | `inv-compiler-2` | slide | 3 | Language and compiler · 2/2 | 1 | 0:25 |
| 34 | `build-props` | slide | 3 | One file for every project | 2 | 0:35 |
| 35 | `banned` | slide | 3 | Banned APIs | 1 | 0:30 |
| 36 | `nullable` | slide | 3 | Null warnings as errors | 2 | 0:30 |
| 37 | `fence` | ▶ | 3 | Architecture as code: a fence · `logsScene` | 0 | 0:10 |
| 38 | `inv-arch-1` | slide | 3 | Architecture as code · 1/2 | 1 | 0:30 |
| 39 | `inv-arch-2` | slide | 3 | Architecture as code · 2/2 | 1 | 0:25 |
| 40 | `lighthouse-rules` | slide | 3 | Lighthouse: two Roslyn diagnostics | 2 | 0:40 |
| 41 | `lh1002-refs` | slide | 3 | The same module, two references | 1 | 0:20 |
| 42 | `build-console` | slide | 3 | No analyzer: the same with MSBuild | 1 | 0:25 |
| 43 | `arch-test` | slide | 3 | An architecture test in CI | 1 | 0:25 |
| 44 | `five-levels` | slide | 3 | The same rule, five levels | 5 | 0:50 |
| 45 | `steel` | ▶ | 3 | Tests: steel · `barrierScene` | 0 | 0:10 |
| 46 | `inv-tests-behaviour` | slide | 3 | Tests · behaviour | 2 | 0:30 |
| 47 | `inv-tests-explore` | slide | 3 | Tests · exploration and effectiveness | 1 | 0:25 |
| 48 | `inv-tests-ops` | slide | 3 | Tests · operational properties | 1 | 0:20 |
| 49 | `migrations` | slide | 3 | Migrations up to date | 1 | 0:25 |
| 50 | `mutation` | slide | 3 | Who tests the tests? | 2 | 0:30 |
| 51 | `explore-trio` | slide | 3 | Beyond the examples you picked | 3 | 0:35 |
| 52 | `tenant-rule` | slide | 3 | A business rule becomes a test | 1 | 0:35 |
| 53 | `tenant-fail` | slide | 3 | Someone removes the check | 2 | 0:35 |
| 54 | `inv-security-1` | slide | 3 | Security and supply chain · 1/2 | 2 | 0:30 |
| 55 | `inv-security-2` | slide | 3 | Security and supply chain · 2/2 | 2 | 0:20 |
| 56 | `nuget` | slide | 3 | NuGet: locked and audited | 2 | 0:30 |
| 57 | `officer` | ▶ | 4 | Who is driving? · `stop` | 0 | 0:12 |
| 58 | `surfaces` | slide | 4 | Four surfaces, and who can remove them | 1 | 0:30 |
| 59 | `commit` | slide | 4 | Commit: Git hooks | 0 | 0:15 |
| 60 | `inv-delivery-1` | slide | 4 | Git and delivery · 1/2 | 2 | 0:30 |
| 61 | `inv-delivery-2` | slide | 4 | Git and delivery · 2/2 | 2 | 0:20 |
| 62 | `pipeline` | slide | 4 | A pipeline is not a gate | 2 | 0:30 |
| 63 | `agent-can` | slide | 4 | What the agent can actually do | 2 | 0:30 |
| 64 | `inv-identity-1` | slide | 4 | Identity, permissions and isolation · 1/2 | 2 | 0:25 |
| 65 | `inv-identity-2` | slide | 4 | Identity, permissions and isolation · 2/2 | 2 | 0:20 |
| 66 | `not-boundaries` | slide | 4 | What is not a boundary | 5 | 0:25 |
| 67 | `in-car` | ▶ | 4 | In the car · `paintAlone` | 0 | 0:10 |
| 68 | `deny` | slide | 4 | Commands the agent can’t run | 2 | 0:30 |
| 69 | `hooks` | slide | 4 | Hooks: where you can step in | 2 | 0:25 |
| 70 | `agent-hook` | slide | 4 | A PreToolUse hook | 0 | 0:25 |
| 71 | `agent-console` | slide | 4 | The hook, two commands | 1 | 0:20 |
| 72 | `stop-console` | slide | 4 | A Stop hook: it can’t finish with failing tests | 1 | 0:30 |
| 73 | `safe-outputs` | slide | 4 | The agent proposes, someone else executes | 3 | 0:35 |
| 74 | `inv-autonomy-1` | slide | 4 | Bounded autonomy · 1/2 | 2 | 0:25 |
| 75 | `inv-autonomy-2` | slide | 4 | Bounded autonomy · 2/2 | 2 | 0:20 |
| 76 | `runaway` | slide | 4 | The workflow that doesn’t stop | 3 | 0:35 |
| 77 | `human` | slide | 4 | Human authority | 3 | 0:25 |
| 78 | `who-guards` | ▶ | 5 | Who guards the barrier? · `steelAlone` | 0 | 0:10 |
| 79 | `tamper` | slide | 5 | The test fails. The agent “fixes” it | 3 | 0:45 |
| 80 | `tamper-more` | slide | 5 | Other ways to go green | 2 | 0:35 |
| 81 | `gaming` | slide | 5 | Each trick, and what stops it | 4 | 0:30 |
| 82 | `inv-meta-1` | slide | 5 | Meta-guardrails · 1/2 | 2 | 0:30 |
| 83 | `inv-meta-2` | slide | 5 | Meta-guardrails · 2/2 | 2 | 0:25 |
| 84 | `trusted-arch` | slide | 5 | Verification you can trust | 6 | 0:40 |
| 85 | `lighthouse` | slide | 5 | Lighthouse: a reference implementation | 2 | 0:35 |
| 86 | `maturity` | slide | 5 | Proposed, configured, executed, enforced | 5 | 0:45 |
| 87 | `inv-runtime` | slide | 6 | Runtime and observability | 3 | 0:30 |
| 88 | `layers` | slide | 6 | Defence in depth | 1 | 0:30 |
| 89 | `black-spot` | ▶ | 6 | The black spot · `blackSpot → steelAlone` | 1 | 0:15 |
| 90 | `black-spot-criteria` | slide | 6 | Where the next barrier goes | 2 | 0:35 |
| 91 | `process` | slide | 6 | Hardening as part of the workflow | 0 | 0:20 |
| 92 | `takeaway` | slide | 6 | Every soft guardrail is a hard one nobody has written yet | 2 | 0:30 |
| 93 | `principles` | slide | 6 | Eight principles | 3 | 0:25 |
| 94 | `closing-thesis` | slide | 6 | Useful autonomy, within limits | 3 | 0:20 |
| 95 | `references` | slide | 6 | References | 0 | 0:10 |
| 96 | `contact` | ▶ | — | Continue? · `mirador` | 0 | 0:15 |

Code labelled REAL OUTPUT on screen was run for real; code labelled ILLUSTRATIVE is a teaching example. Sources and outputs are in `research/snippets/` (see its README).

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

Readability pass (6 December 2026): line highlights in code are amber, red only means hard; code at 32 px; secondary grey `#c4cad4`; scene captions without "Stage n"; the audience footer shows only `PK nn / total`, the id and the clock are in the presenter window.
