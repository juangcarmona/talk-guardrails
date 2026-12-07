# Outline

*OutRun: Guardrails for coding agents* is a 45-minute engineering story about one recurring change: adding `GET /invoices/{id}` safely. The audience sees the same change fail, then discovers the guardrail family that addresses each failure. The companion catalog remains complete in [`research/guardrails-catalog.md`](../research/guardrails-catalog.md).

## Editorial shape

The road is continuous. A scene creates the failure; the following visual explains the control that would have changed the outcome. Slides keep the road visible rather than replacing it with a disconnected document canvas.

The taxonomy is explicit but not the plot:

> Soft guardrails shape agent behaviour. Hard guardrails constrain agent authority. Independent verification establishes evidence.

Soft/hard (enforcement) and deterministic/probabilistic/human (evaluation) are independent. A mechanism is not hard merely because it has a tool name; it is hard when the surrounding workflow rejects the negative result.

## Timed running order

| # | Scene | Family / story beat | Target |
| ---: | --- | --- | ---: |
| 1 | `title` | Open on the road and the mission | 0:40 |
| 2 | `mission` | One invoice change, eight failure modes | 1:20 |
| 3 | `first-crash` | Green build, wrong invoice | 0:20 |
| 4 | `axes` | Enforcement and evaluation are different axes | 1:40 |
| 5 | `thesis` | Shape, constrain, verify | 0:40 |
| 6 | `family-context` | 01 · Instructions and context | 1:50 |
| 7 | `family-product` | 02 · Product and specifications | 2:00 |
| 8 | `family-probabilistic` | 03 · Probabilistic evaluation | 1:50 |
| 9 | `family-human` | 04 · Human controls | 1:20 |
| 10 | `family-compiler` | 05 · Language and compiler | 2:30 |
| 11 | `family-architecture` | 06 · Architecture | 2:10 |
| 12 | `tenant-leak` | Wrong tenant reaches the edge | 0:25 |
| 13 | `family-testing` | 07 · Testing and functional verification | 3:00 |
| 14 | `family-supply-chain` | 08 · Security and supply chain | 2:20 |
| 15 | `family-identity` | 09 · Identity, permissions and isolation | 2:20 |
| 16 | `family-hooks` | 10 · Hooks and action mediation | 2:10 |
| 17 | `family-autonomy` | 11 · Bounded autonomy | 2:10 |
| 18 | `officer` | Someone else can stop | 0:20 |
| 19 | `family-delivery` | 12 · Git and delivery | 2:10 |
| 20 | `family-runtime` | 13 · Runtime and observability | 1:50 |
| 21 | `family-meta` | 14 · Meta-guardrails | 2:30 |
| 22 | `stop-hook` | Termination is not acceptance | 1:35 |
| 23 | `trusted-evidence` | Chain of custody for evidence | 1:35 |
| 24 | `defence-in-depth` | All layers on one road | 1:25 |
| 25 | `maturity` | Proposed → configured → executed → enforced | 1:15 |
| 26 | `black-spot` | Put the next barrier where failure repeats | 0:35 |
| 27 | `where-next` | Risk-based hardening | 1:25 |
| 28 | `takeaway` | Return to the invoice | 1:00 |
| 29 | `references` | Sources and companion catalog | 0:20 |
| 30 | `contact` | Continue? | 0:15 |
|  |  | **Total** | **45:00** |

The presentation uses three exposure levels: deep dives for the invoice failure, `.NET` enforcement, permissions, hooks and evidence; brief explanations for each family; and visual recognition for the full tool vocabulary. The catalog is the durable reference, not a second live talk.

## Visual map

- **Road scenes:** `title`, `first-crash`, `tenant-leak`, `officer`, `black-spot`, `contact`.
- **Maps:** `axes`, `architecture`, `defence-in-depth`, trust rings and the risk wheel.
- **Artifacts:** invoice spec, `Directory.Build.props`, C# diff, Stop hook.
- **Pipelines:** probabilistic evaluation, supply chain, delivery, runtime and evidence.
- **Catalogs:** one meaningful catalog per family, with tools and limitations visible.

## Technical corrections carried into the talk

- A compiler warning, SAST report, coverage result, SBOM, signature or scan is not inherently hard; a required workflow that rejects its negative result is hard.
- A Stop hook can keep an agent working after a failing test. It does not by itself prove that the final process cannot terminate unsuccessfully; acceptance belongs to the trusted verifier.
- A command-text deny rule narrows a path. Required CI protects integration, not arbitrary authorization, credentials, network access or exfiltration.
- A requirement that is difficult or impossible to fully formalise still needs an appropriate verification mechanism: human, probabilistic, partial executable, or hybrid.
