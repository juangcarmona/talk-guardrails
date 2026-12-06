# Outline

Scene by scene. It started from the first version of the deck: `presentations` commit `56b7388` (2026-09-22), the version given at the DevEx Chapter Roundtable. On-screen wording stays close to verbatim; the Spanish is a translation of it. **Source** is the page in `talks/soft-and-hard-guardrails/deck/pages/` at that commit. Status: *content* (original text restored, drawing still to come) or *designed*.

## NetCoreConf Barcelona 2026 (scenes and slides)

The deck was reworked so the road no longer moves under every sheet. **Scene** (▶): a short scripted moment on the road, with at most one line of caption; it plays once and holds its last frame. **Slide**: the road held still behind it, blurred and darkened (`.sheet[data-kind='slide'] .field`), where the slide that came before it left it. The script of each scene is its `shot` in `src/scenes.tsx`: form, lorries and `end` (`crash` holds on GAME OVER, `pass` a beat after the lorry, `halt` when the car stops, a number of seconds).

| PK | Sheet | Kind | Act | Road / content |
| --- | --- | --- | --- | --- |
| 01 | `title` | ▶ | — | `start`: parked, INSERT COIN, drives off and holds after 10 s |
| 02 | `no-rails` | ▶ | I | `gravel`, lorry, over the edge, holds on GAME OVER |
| 03 | `definition` | slide | I | What is a guardrail |
| 04 | `paint-scene` | ▶ | I | `paint`, a close pass we survive |
| 05 | `barrier-scene` | ▶ | I | `barrier`, a scrape, sparks, back on the road |
| 06 | `two-kinds` | slide | I | Soft and hard cards |
| 07 | `determinism` | slide | I | Same change ten times: asked vs enforced |
| 08 | `thesis` | slide | I | New: "Asking is not enough. Make it." |
| 09 | `soft-examples` | slide | II | Four kinds of soft guardrail (was five) |
| 10 | `soft-practice` | slide | II | Who checks the rule (four rows, was five) |
| 11 | `soft-code` | slide | II | AGENTS.md rule and the controller that breaks it (shorter) |
| 12 | `all-green` | ▶ | II | `paint`, all green, over the edge anyway |
| 13 | `refuses` | slide | III | When the tool says no |
| 14 | `surfaces` | slide | III | Four places to say no |
| 15 | `kerb` | ▶ | III | `stones`, then `logs` (two steps, a scrape each) |
| 16 | `commit-ci` | slide | III | Commit and CI |
| 17 | `adoption-console` | slide | III | The design-system adoption check (shorter) |
| 18 | `steel` | ▶ | III | `barrier`, a scrape |
| 19 | `build` | slide | III | Three build rules (was five) |
| 20 | `build-console` | slide | III | MSBuild reference guard and its output |
| 21 | `police` | ▶ | III | `stop`: the officer, we halt |
| 22 | `agent` | slide | III | What the harness enforces |
| 23 | `agent-hook` | slide | III | The hook script only; settings.json moved to the notes |
| 24 | `agent-console` | slide | III | Blocked command, then the allowed one |
| 25 | `philosophy` | slide | III | The thinking behind stage 4 |
| 26 | `black-spot` | ▶ | IV | `paint` and over the edge, then `steel` and a scrape |
| 27 | `takeaway` | slide | IV | "Every soft guardrail is a hard one nobody has written yet" (from the 20-minute Plain deck) |
| 28 | `contact` | ▶ | — | `mirador`, QR and email |

Speaker notes: `content/speaker-notes.es.md` (main) and `speaker-notes.md`.

The closing "What's our next soft → hard candidate?" scene from the concept deck was dropped: the original ends on the takeaway.

An earlier draft (commit `426918d`, 2026-09-19) defined guardrails as "automated or policy-driven constraints that prevent risky actions… They function like crash barriers: only triggering when a significant deviation from safe practices occurs." Not on screen; a candidate line for the speaker notes, since it is the road metaphor in the author's own words.

Concrete examples in the concept deck (`research/soft-and-hard-guardrails.txt`, from the ds-connect repo) are not on screen: `TreatWarningsAsErrors`, `MOD002` as error, NetArchTest boundary test, `eslint --max-warnings=0`, husky + commitlint, `openspec validate` in CI, and "`validate-design-system.sh` was a doc first".

## Research behind the rewrite

- Claude Code docs, hooks guide: hooks give "deterministic control: certain actions always happen rather than relying on the LLM to choose to run them"; exit code 2 blocks the action. https://code.claude.com/docs/en/hooks-guide
- Birgitta Böckeler, "Harness engineering for coding agent users", martinfowler.com, 2 April 2026: guides (feedforward) and sensors (feedback); computational controls are "deterministic and fast", inferential ones are slower and non-deterministic. https://martinfowler.com/articles/harness-engineering.html
- "Deterministic guardrails: prompts steer, hooks enforce", dev.to: "A prompt is the channel that can only ask. A gate is the channel that can refuse." https://dev.to/reporails/deterministic-guardrails-prompts-steer-hooks-enforce-14ag
