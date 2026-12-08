# Outline

Sheet by sheet, for NetCoreConf Barcelona 2026 (10:15–11:00). The deck began as the DevEx Chapter Roundtable version (`presentations` commit `56b7388`, 2026-09-22) and was cut for this event to sixteen sheets: what a guardrail is, its two kinds, what to do with them, how to build them, and many more. The full inventory, with examples and limits, is in [`research/guardrails-catalog.md`](../research/guardrails-catalog.md), published next to the deck as the `catalogo/` page that `many` and `next` link to.

## NetCoreConf Barcelona 2026 (16 sheets, about 40 minutes)

Five Stages: 1 what a guardrail is · 2 the two kinds, soft and hard · 3 what to do with them · 4 how to build them (build, architecture test, harness hook, protecting the tests) · 5 many more. Little text on screen; the speaker notes carry the rest.

A scene (▶) is a short scripted moment on the road with one arcade caption; it plays once and holds its last frame. A slide keeps the road still and dimmed behind it, with its text on panels. All sheets are in `src/talk.tsx` and each scene's script is its `shot`; the form is listed after the title.

Timing (running total at the end of each Stage): 1 6:00 · 2 16:00 · 3 22:00 · 4 35:00 · 5 40:00 · goodbye 40:30. That leaves about five minutes for questions. If running late, shorten `many` and `hook`.

Durations come from the first line of each sheet in `content/speaker-notes.es.md` (main) and `speaker-notes.md`.

| PK | Sheet | Kind | Stage | Title · road | Clicks | Time |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | `title` | ▶ | — | OutRun: guardrails for coding agents · `start` | 0 | 1:30 |
| 02 | `three-roads` | ▶ | 1 | Three roads, the same lorry · `gravel`, `paint`, `barrierScene` | 2 | 2:00 |
| 03 | `definition` | slide | 1 | What a guardrail is | 1 | 2:30 |
| 04 | `two-kinds` | slide | 2 | Paint and steel | 2 | 4:00 |
| 05 | `written` | slide | 2 | It was in AGENTS.md | 2 | 3:00 |
| 06 | `all-green` | ▶ | 2 | Perfect paint, all green · `paint` | 0 | 0:15 |
| 07 | `spectrum` | slide | 2 | A warning today, an error tomorrow | 0 | 2:45 |
| 08 | `takeaway` | slide | 3 | Every soft guardrail is a hard one nobody has written yet | 1 | 2:30 |
| 09 | `what-to-do` | slide | 3 | Paint or steel? | 2 | 3:30 |
| 10 | `in-build` | slide | 4 | The compiler can’t be talked round | 2 | 3:30 |
| 11 | `as-test` | slide | 4 | The same rule, now with steel | 1 | 2:30 |
| 12 | `hook` | slide | 4 | Before the agent hits Enter | 2 | 3:30 |
| 13 | `tamper` | slide | 4 | Who guards the barrier? | 3 | 3:30 |
| 14 | `many` | slide | 5 | And many more | 0 | 3:30 |
| 15 | `next` | slide | 5 | Your next one | 1 | 1:30 |
| 16 | `contact` | ▶ | — | Continue? · `mirador` | 0 | 0:30 |

Code labelled REAL OUTPUT on screen was run for real; code labelled ILLUSTRATIVE is a teaching example. The sample solution and the script that breaks it are in `research/snippets/invoices/`; sources and outputs are described in `research/snippets/README.md`.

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
