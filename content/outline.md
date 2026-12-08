# OutRun at NetCoreConf Barcelona

The talk expands the six-page *Soft & Hard Guardrails for Coding Agents* roundtable PDF in its original order. Compare soft and hard controls, look at repository guidance, see .NET enforcement, follow a change through hooks and CI, then ask what the team would harden next. The official event cover and sponsor sheet come before the first road shot.

The three passes through the bend and the labels identifying captured output draw on the [15-sheet comparison](https://github.com/juangcarmona/talk-guardrails/commit/8468ae85f07ac64ad31d87e8ec1a2d947750a3ca). The controller example connects repository guidance and the architecture test. Other controls use the smallest example that shows where each acts.

## Running order

| Time | Slide | Scene ID | Emphasis |
| ---: | --- | --- | --- |
| 00:00–00:40 | Official title | event-cover | What are you already using? |
| 00:40–01:10 | Sponsors | sponsors | Official sponsor artwork |
| 01:10–02:00 | Arcade opening | title | Vibe coding, press M and keep talking as the car pulls away |
| 02:00–04:00 | The same bend three times | three-roads | The opening drive leads directly to the crash. Replay with paint and steel. |
| 04:00–04:30 | What are guardrails? | definition | Keep changes within acceptable boundaries |
| 04:30–05:30 | Soft and hard | two-kinds | Advice versus enforcement |
| 05:30–07:00 | Two separate questions | axes | Reveal the model, human review and Roslyn, then separate how each decides from what can block |
| 07:00–10:20 | What the agent reads | guidance | Skills, instructions, ADRs, specs, templates |
| 10:20–12:20 | The rule was written down | written | Controller depends on EF Core and can compile |
| 12:20–13:00 | Some soft guardrails deserve to become hard | soft-to-hard | Make the rule executable and protect the verdict |
| 13:00–16:20 | Architecture test | as-test | xUnit and NetArchTest identify the controller |
| 16:20–19:35 | Roslyn | in-build | The same rule at warning and error severity |
| 19:35–21:55 | MSBuild | msbuild | Reject a project reference during build |
| 21:55–24:00 | Checks by rule | checks | Architecture, integration and mutation testing |
| 24:00–28:00 | From commit to merge | commit-ci | Design guidance to script to required check |
| 28:00–31:00 | Dependency to production | delivery | NuGet audit, SBOM, artifact policy, runtime |
| 31:00–34:00 | A tool call through a hook | hook | PreToolUse and trusted exit status |
| 34:00–36:00 | Agent authority | authority | Identity, isolation, budgets and approvals |
| 36:00–38:00 | Stop and acceptance | evidence | Independent verification and binding to commit |
| 38:00–38:40 | Where to put the next barrier | takeaway | Pick one recurring failure |
| 38:40–39:00 | Overlook | contact | Close with the question visible |
| 39:00–40:00 | Flex minute | contact | Finish the chosen example or use it for the first question |
| 40:00–45:00 | Q&A | contact | Keep the question visible |

If time is short, skip the mutation testing aside and the delivery terminology before cutting any of the four code and console examples.

## Catalog coverage

| Families | Live slides |
| --- | --- |
| 1 Instructions and context · 2 Product and specs | guidance, written, commit-ci |
| 3 Probabilistic evaluation · 4 Human controls | axes, authority |
| 5 Language and compiler · 6 Architecture · 7 Testing | as-test, in-build, msbuild, checks |
| 8 Security and supply chain · 12 Git and delivery · 13 Runtime | commit-ci, delivery |
| 9 Identity and isolation · 10 Hooks · 11 Bounded autonomy · 14 Meta-guardrails | hook, authority, evidence |

The [companion catalog](../research/guardrails-catalog.md) contains the detailed mechanisms, examples and limits. [Snippet sources](../research/snippets/README.md) identify the code and captured outputs used in the deck.
