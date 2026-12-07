# Speaker notes

Each section is one navigable scene. `[click]` marks the next reveal.

## title
⏱ 0:40 · This is not a talk about making agents clever. It is about making the consequences of their work acceptable.

## mission
⏱ 1:30 · Our mission is one small change: add `GET /invoices/{id}`. The agent can misunderstand the product, cross an architectural boundary, leak another tenant, add a vulnerable package, use an unauthorised tool, weaken its tests, loop forever, or ship different bytes from the ones we verified.
[click] Keep this invoice in mind. We will not change examples; we will add protection as the failure changes.

## first-crash
⏱ 0:20 · The rule was written down and the build is green. The invoice is still wrong. A sign guides; it does not physically stop the car.

## axes
⏱ 2:10 · Soft and hard describe enforcement. Deterministic, probabilistic and human describe evaluation. They are independent axes.
[click] A deterministic warning can be soft. A probabilistic decision can be hard. A human approval can be advisory or mandatory.
[click] Hard does not mean correct, and deterministic does not mean complete.

## thesis
⏱ 0:40 · Soft guardrails shape behaviour. Hard guardrails constrain authority. Independent verification establishes evidence.
[click] The goal is not deterministic agents. It is acceptable consequences when the agent is not deterministic.
[click] Back to the invoice.

## family-context
⏱ 2:20 · Family one is paint: prompts, AGENTS.md, scoped instructions, skills, commands, examples, ADRs, RAG and context selection.
[click] These names are useful because they give us a vocabulary. They are still feedforward guidance.
[click] More context is not automatically better; it has to earn its place.
[click] If the handler can ignore the rule and compile, the rule is still paint.

## family-product
⏱ 2:20 · Family two is product and specification. The invoice rule says the caller's tenant must match the invoice tenant, and cross-tenant lookup is a non-goal.
[click] PDaC, ProductShape, OpenSpec, GitHub Spec Kit, acceptance criteria, traceability and lifecycle controls make intent structured.
[click] A valid specification proves conformance to selected properties. It does not prove that the business decision itself was correct.

## family-probabilistic
⏱ 2:00 · Family three is probabilistic evaluation: self-review, independent review, adversarial review, model scoring, consensus and visual evaluation.
[click] A cheap model can implement, another can evaluate, deterministic checks can produce evidence, and a stronger evaluator can inspect what remains difficult.
[click] Models can share blind spots, confidence can be uncalibrated, and consensus can agree on the wrong thing. Use judges for judgement; use predicates for what can be formalised.

## family-human
⏱ 1:20 · Family four is human control. Product, architecture, security and production decisions need named authority.
[click] Human-in-the-loop, human-on-the-loop, separation of duties and four-eyes are control shapes, not correctness guarantees.

## family-compiler
⏱ 2:40 · Family five is the familiar .NET hardening surface: nullable, warnings as errors, SDK analyzers, Roslyn, editorconfig, dotnet format, BannedApiAnalyzers, ApiCompat and central MSBuild policy.
[click] The C# mechanism is not inherently hard. It becomes hard when the required build rejects its negative result.
[click] `Directory.Build.props` gives every project the same starting policy, but enabling analyzers does not prove the code is good.

## family-architecture
⏱ 2:20 · Family six turns architecture into an executable graph. The diagram shows an allowed application-to-contract path and a prohibited application-to-infrastructure path.
[click] NetArchTest, ArchUnitNET, custom Roslyn rules, Lighthouse LH1001/LH1002, visibility and fitness functions can make that graph testable.
[click] The important distinction is not “we have an architecture tool”; it is whether a forbidden edge is rejected before integration.

## tenant-leak
⏱ 0:25 · The invoice crosses tenants. We now have a failure worth making expensive: a negative authorization test must catch it.

## family-testing
⏱ 3:10 · Family seven tests the road from several angles: xUnit, Testcontainers, WebApplicationFactory, PactNet, FsCheck, Stryker.NET, SharpFuzz, BenchmarkDotNet, Z3 and TLA+.
[click] The important test is negative: another tenant gets 404 or 403, not an invoice.
[click] Mutation testing asks whether the suite notices when the authorization check disappears.
[click] Tests are evidence only when the relevant test actually runs and its result is required.

## family-supply-chain
⏱ 2:40 · Family eight treats dependencies and artifacts as part of the change: NuGet Audit, locked restore, SCA, SAST, SBOM, signing, provenance and scanning.
[click] A scan reports. A policy rejects. A signature proves identity or integrity claims; it does not prove business correctness.
[click] `packages.lock.json`, CycloneDX, Cosign and SLSA answer different questions. None is automatically a hard guardrail.

## family-identity
⏱ 2:30 · Family nine asks who has the keys: Entra workload identity, least privilege, OAuth scopes, GitHub Apps, read-only filesystems, egress policy, OCI sandboxing and MCP authorization.
[click] The agent is inside a set of boundaries. A command-text deny rule is one narrow control, not the boundary itself.
[click] Required CI protects a merge transition. It does not authorise credentials, arbitrary Git commands, network access or exfiltration.

## family-hooks
⏱ 2:20 · Family ten mediates actions. PreToolUse can inspect, PostToolUse can record, and Stop can run a final verification attempt.
[click] Exit code 2 can block an action in a host that enforces the result.
[click] A regex that spots a test command or the word `pipefail` is useful education, not proof that the command ran with the intended semantics. A trusted executor should run verification directly and capture its exit status.

## family-autonomy
⏱ 2:20 · Family eleven bounds autonomy with iteration, time, token and cost budgets, retries with backoff, checkpoints and a circuit breaker.
[click] Safe Outputs is the key separation: the agent proposes; a trusted process executes.
[click] If the agent cannot resolve the failure inside the budget, escalation is a successful control outcome.

## officer
⏱ 0:20 · The agent can propose. Someone else can stop. Authority is not a prompt.

## family-delivery
⏱ 2:20 · Family twelve is Git and delivery: branch protection, rulesets, required checks, CODEOWNERS, merge queues, signed commits, tags and deployment approvals.
[click] The merge decision belongs on the server and is a separate authority from implementation.
[click] Required CI closes an integration path; it does not become a universal security boundary.
[click] Delivery governance is where the verified candidate is allowed to change state.

## family-runtime
⏱ 2:10 · Family thirteen is runtime and observability: OpenTelemetry, structured logs, tool audit, model and prompt versions, cost, SLOs, anomaly detection, admission, containment and rollback.
[click] A trace tells what happened; a metric describes a state; a guardrail decides what happens next.
[click] A probabilistic anomaly detector can still trigger hard containment. Again: evaluation and enforcement are different.

## family-meta
⏱ 2:40 · Family fourteen protects the mechanism that judges the change. The red diff removes the negative authorization assertion; it can make the suite green by changing the question.
[click] Protect tests, analyzers, CI configuration and the runner. Bind evidence to commit, artifact and review.
[click] Add scoped exceptions, freshness, compensating controls and guardrail regression tests.

## stop-hook
⏱ 1:45 · A Stop hook can run `dotnet test` and keep the agent working after a failing result. It can also be bounded against an infinite loop.
[click] The precise claim is not “it cannot finish red”. Termination and acceptance are different events.
[click] Acceptance belongs to a trusted workflow that checks the exit status and binds evidence to the candidate.

## trusted-evidence
⏱ 1:45 · Evidence has a chain of custody: authorised requirement, candidate commit, trusted runner, fresh result, artifact binding and integration decision.
[click] Changing acceptance criteria is itself a sensitive change. The checker belongs in the threat model.
[click] We trust the result because we protected the verifier, not because the agent declared done.

## defence-in-depth
⏱ 1:20 · These fourteen families are layers on one road: intent, context, harness, code, verification, delivery and runtime.
[click] Independent authority, evidence, audit, observability and human accountability span the layers.

## maturity
⏱ 1:20 · Proposed means named. Configured means installed. Executed means it ran. Enforced means a negative result blocked the operation.
[click] Ask whether we deliberately tested rejection, not only the happy path.
[click] The catalog is vocabulary; enforcement is observable behaviour.

## black-spot
⏱ 0:35 · The black spot is a repeated failure at a known bend.
[click] That is where the next barrier goes—not because everything must be hard, but because this failure is frequent, costly and formalizable enough.

## where-next
⏱ 1:30 · Choose the next barrier using severity, frequency, blast radius, reversibility, detectability, friction, formalisation and residual risk.
[click] A wrong tenant may need a negative test, an authorization policy and runtime containment. A loop needs a budget or circuit breaker. A gameable green needs protected verification.
[click] A requirement that cannot be fully formalised is not a preference. It needs an appropriate human, probabilistic, partial executable or hybrid verification mechanism.

## takeaway
⏱ 1:00 · Do not ask the agent to be safe. Shape it, constrain it, verify it and protect the proof.
[click] The objective is useful autonomy within acceptable limits.

## references
⏱ 0:20 · The companion catalog contains every family, mechanism, example and limitation, plus the supporting sources.

## contact
⏱ 0:15 · Continue the conversation. The road is never finished; the next repeated failure tells us where to add the next barrier.
