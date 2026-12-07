# Outline

Sheet by sheet, for NetCoreConf Barcelona 2026 (10:15–11:00). The deck began as the DevEx Chapter Roundtable version (`presentations` commit `56b7388`, 2026-09-22) and was rebuilt for this event around one invoice mission in eight stages, after an adversarial review asked for examples to drive the taxonomy. Every inventory shown on screen, with its examples and limits, is in [`research/guardrails-catalog.md`](../research/guardrails-catalog.md).

## NetCoreConf Barcelona 2026 (66 sheets, about 40 minutes)

One mission runs through the talk: an agent adds invoices to `Billing`, a .NET module, and each of the eight Stages opens with one way it goes wrong. The failures, and the layer of the defence-in-depth map that stops each one: 1 it misreads the brief (context) · 2 it breaks the architecture (engineering) · 3 it shows another tenant's invoice (verification) · 4 it adds a vulnerable package (delivery) · 5 it tries what it mustn't (harness) · 6 it changes its own tests (independent authority) · 7 it can't fix it and won't stop (harness) · 8 it reaches production (delivery and runtime). The map is shown whole in Stage 1 (`map`), small at the top right of every sheet after that with the current stretch lit, and whole again in Stage 8 (`layers`).

A scene (▶) is a short scripted moment on the road with one arcade caption; it plays once and holds its last frame. A slide keeps the road still and dimmed behind it, in sight, with its text on panels. Each act is a file in `src/acts/` and each scene's script is its `shot`; the form is listed after the title. Sheets that list guardrails show them as groups (lanes, stations, rings, a dashboard) and are not explained name by name.

Timing (running total at the end of each Stage): 1 5:55 · 2 11:30 · 3 16:42 · 4 21:44 · 5 27:28 · 6 32:35 · 7 35:02 · 8 40:02 · goodbye 40:17. That leaves about five minutes in 45. If running late, cut `pdac`, `build-console`, `explore-trio`, `lighthouse` and `references`, in that order.

Durations come from the first line of each sheet in `content/speaker-notes.es.md` (main) and `speaker-notes.md`.

| PK | Sheet | Kind | Stage | Title · road | Clicks | Time |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | `title` | ▶ | — | OutRun: guardrails for coding agents · `start` | 0 | 0:40 |
| 02 | `mission` | slide | 1 | The mission: invoices | 2 | 1:00 |
| 03 | `all-green` | ▶ | 1 | Perfect paint, all green · `paint` | 0 | 0:10 |
| 04 | `three-roads` | ▶ | 1 | Three roads, the same lorry · `gravel`, `paint`, `barrierScene` | 2 | 0:35 |
| 05 | `two-kinds` | slide | 1 | Guardrail: two kinds | 2 | 0:30 |
| 06 | `determinism` | slide | 1 | The same change, ten times | 2 | 0:30 |
| 07 | `evidence` | slide | 1 | Two experiments | 1 | 0:40 |
| 08 | `two-axes` | slide | 1 | Hard is not the same as deterministic | 5 | 1:00 |
| 09 | `map` | slide | 1 | The road ahead | 1 | 0:50 |
| 10 | `lesson` | ▶ | 2 | Failure 1: it misreads the brief · `paint` | 0 | 0:15 |
| 11 | `misread` | slide | 2 | Excellent code, the wrong feature | 2 | 0:45 |
| 12 | `lanes` | slide | 2 | What the agent reads before it starts | 4 | 0:55 |
| 13 | `pdac` | slide | 2 | From described to checked | 2 | 0:40 |
| 14 | `wild` | slide | 2 | Paint in our own repos | 2 | 0:50 |
| 15 | `ai-review` | slide | 2 | Another driver watching | 3 | 0:35 |
| 16 | `ai-pipeline` | slide | 2 | Cheap where possible, strong where it matters | 6 | 1:00 |
| 17 | `good-paint` | slide | 2 | Paint that works | 3 | 0:35 |
| 18 | `kerb` | ▶ | 3 | Failure 2: it breaks the architecture · `stonesScene` | 0 | 0:12 |
| 19 | `build-line` | slide | 3 | One build, many checks | 1 | 0:35 |
| 20 | `build-props` | slide | 3 | The mission’s Directory.Build.props | 1 | 0:30 |
| 21 | `agent-code` | slide | 3 | Two lines the agent wrote | 2 | 0:50 |
| 22 | `fence` | ▶ | 3 | Architecture as code: a fence · `logsScene` | 0 | 0:10 |
| 23 | `module-map` | slide | 3 | Billing needs a price | 3 | 1:00 |
| 24 | `build-console` | slide | 3 | No analyzer: the same with MSBuild | 1 | 0:30 |
| 25 | `five-levels` | slide | 3 | The same rule, five levels | 5 | 1:00 |
| 26 | `arch-test` | slide | 3 | Level 3, run for real | 1 | 0:25 |
| 27 | `steel` | ▶ | 4 | Failure 3: another tenant’s invoice · `barrierScene` | 0 | 0:12 |
| 28 | `tenant-rule` | slide | 4 | A business rule becomes a test | 1 | 0:30 |
| 29 | `tenant-fail` | slide | 4 | The check goes | 2 | 0:45 |
| 30 | `test-map` | slide | 4 | What each test looks at | 3 | 0:50 |
| 31 | `mutation` | slide | 4 | Who tests the tests? | 2 | 0:30 |
| 32 | `explore-trio` | slide | 4 | Beyond the examples you picked | 3 | 0:45 |
| 33 | `vulnerable` | slide | 4 | Failure 4: a vulnerable package | 2 | 0:45 |
| 34 | `supply-chain` | slide | 4 | From source to running | 4 | 0:45 |
| 35 | `officer` | ▶ | 5 | Failure 5: it tries what it mustn’t · `stop` | 0 | 0:12 |
| 36 | `agent-can` | slide | 5 | What the agent can actually do | 2 | 0:35 |
| 37 | `rings` | slide | 5 | Rings around the agent | 5 | 0:55 |
| 38 | `not-boundaries` | slide | 5 | What is not a boundary | 0 | 0:30 |
| 39 | `in-car` | ▶ | 5 | In the car · `paintAlone` | 0 | 0:12 |
| 40 | `deny` | slide | 5 | Commands the agent can’t run | 2 | 0:45 |
| 41 | `hooks` | slide | 5 | Hooks: where you can step in | 2 | 0:30 |
| 42 | `agent-hook` | slide | 5 | A PreToolUse hook, two commands | 2 | 0:45 |
| 43 | `stop-console` | slide | 5 | A Stop hook: finishing isn’t accepting | 1 | 0:35 |
| 44 | `safe-outputs` | slide | 5 | The agent proposes, someone else executes | 3 | 0:45 |
| 45 | `who-guards` | ▶ | 6 | Failure 6: it changes its own tests · `steelAlone` | 0 | 0:12 |
| 46 | `tamper` | slide | 6 | The test fails. The agent “fixes” it | 3 | 0:50 |
| 47 | `tamper-more` | slide | 6 | Other ways to go green | 2 | 0:30 |
| 48 | `gaming` | slide | 6 | Each trick, and what stops it | 4 | 0:40 |
| 49 | `meta` | slide | 6 | Meta-guardrails: guarding what verifies | 4 | 0:45 |
| 50 | `trusted-arch` | slide | 6 | Verification you can trust | 6 | 0:45 |
| 51 | `lighthouse` | slide | 6 | Lighthouse: a reference implementation | 2 | 0:35 |
| 52 | `maturity` | slide | 6 | Proposed, configured, executed, enforced | 5 | 0:50 |
| 53 | `runaway-road` | ▶ | 7 | Failure 7: it can’t fix it, and won’t stop · `paint` | 0 | 0:12 |
| 54 | `loop` | slide | 7 | The workflow that doesn’t stop | 3 | 1:00 |
| 55 | `controls` | slide | 7 | The controls of bounded autonomy | 3 | 0:40 |
| 56 | `human` | slide | 7 | Human authority | 3 | 0:35 |
| 57 | `to-main` | slide | 8 | Failure 8: from commit to main | 1 | 0:50 |
| 58 | `to-prod` | slide | 8 | From main to running | 4 | 0:45 |
| 59 | `layers` | slide | 8 | Defence in depth | 1 | 0:40 |
| 60 | `black-spot` | ▶ | 8 | The black spot · `steelAlone`, `blackSpot` | 1 | 0:15 |
| 61 | `next-barrier` | slide | 8 | Where the next barrier goes | 2 | 0:45 |
| 62 | `takeaway` | slide | 8 | Every soft guardrail is a hard one nobody has written yet | 2 | 0:35 |
| 63 | `principles` | slide | 8 | Eight principles | 0 | 0:35 |
| 64 | `closing-thesis` | slide | 8 | Useful autonomy, within limits | 3 | 0:25 |
| 65 | `references` | slide | 8 | References | 0 | 0:10 |
| 66 | `contact` | ▶ | — | Continue? · `mirador` | 0 | 0:15 |

Code labelled REAL OUTPUT on screen was run for real; code labelled ILLUSTRATIVE is a teaching example. The mission's solution and the script that breaks it are in `research/snippets/invoices/`; sources and outputs are described in `research/snippets/README.md`.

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
