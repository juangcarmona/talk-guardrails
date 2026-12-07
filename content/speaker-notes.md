# Speaker notes

One `## id` section per sheet; `[click]` separates what I say at each step. ▶ marks the scenes: they start on their own, stop on their last frame and then I talk. NetCoreConf Barcelona 2026, 10:15 to 11:00. The talk is given in Spanish; this file mirrors `speaker-notes.es.md`.

The first line of each sheet is for me, not to be read out: ⏱ duration · Key: the message · Limit: what not to promise · Next: the bridge to the following sheet.

One mission runs through the whole talk: an agent adds invoices to Billing, a .NET module. Each Stage opens with one way of leaving the road, and the map at the top right says which stretch we are on.

Reference times (running total at the end of each Stage): 1 The first crash 5:55 · 2 Learning to drive 11:30 · 3 Building the road 16:42 · 4 Testing the road 21:44 · 5 Who has the keys? 27:28 · 6 Who guards the barriers? 32:35 · 7 The runaway car 35:02 · 8 The black spot 40:02 · goodbye 40:17. That leaves about five minutes for questions or for whatever runs long. If I'm running late, I cut in this order: `pdac`, `build-console`, `explore-trio`, `lighthouse`, `references`.

Sheets with lists of guardrails are not explained name by name. I read the headings, name two or three the audience will recognise and go back to the mission.

On screen, "REAL OUTPUT" is a real run: the mission's solution is in `research/snippets/invoices`, and `run.py` breaks it in seven ways and saves what comes out. "ILLUSTRATIVE" is a teaching example, not a capture. Anything in [brackets] I must confirm before going on stage; the list is at the end.

## title

⏱ 0:40 · Key: the talk is about who checks what we ask the agent · Next: the mission.
▶ I press M to drop the coin and let the car pull away. I'm Juan, I work at Plain Concepts [and Andoni, if he's made it]. We work with agents that write a good part of the code [since when, and which part]. This talk is about one question: when you write a rule for an agent, who checks that it follows it? To answer it we'll follow one agent through a whole mission, and it's going to leave the road eight times.

## mission

⏱ 1:00 · Key: a written rule doesn't check itself · Limit: the handler is illustrative; the mission's solution is real · Next: how it ends.
The mission: add invoices to Billing. Create them, and read them back only from their own tenant. One agent, one change. The repo has a sensible AGENTS.md: feature-first, Minimal APIs, CQRS handlers internal and sealed, modules that only talk through contracts, issued invoices left alone.
[click] The agent writes the handler. It works. It's public and not sealed. It compiles, because nobody told the compiler what the Markdown says.
[click] Green build, green tests, the review approves it because the code does what it should, and it goes into main. Who should have stopped it? We're going to answer that question eight times.

## all-green

⏱ 0:10 · Key: perfect paint, and you still go off.
▶ That's how a rule that's only written down ends.

## three-roads

⏱ 0:35 · Key: three endings for the same lorry · Next: naming them.
▶ Gravel and nothing at the edge. The lorry comes and we're off the road.
[click] ▶ The same lorry, now with a painted line. Paint warns, but if you're pushed, you go off.
[click] ▶ And with a barrier. We scrape, sparks fly and we stay on the road.

## two-kinds

⏱ 0:30 · Key: soft advises, hard refuses · Next: why it matters more with agents.
I call a guardrail anything that keeps a behaviour, a decision or a change within acceptable limits, whether a person or an agent makes it.
[click] Soft guides, warns or detects: AGENTS.md, an ADR, a warning, a skill, an AI review. Complying isn't mandatory.
[click] Hard prevents, rejects, contains or escalates: it blocks an operation, a result or a transition. The compiler, a required test, a permission the agent doesn't have.

## determinism

⏱ 0:30 · Key: the rare failure is the one that reaches production · Limit: the numbers on screen are illustrative.
Imagine we ask for the same handler ten times.
[click] With the rule in AGENTS.md, the agent gets it right almost every time. The one that slips I made up for the screen, which is why it says "example". What you don't know is which attempt fails, and that's the one that reaches production.
[click] The architecture test stops the change all ten times, and it doesn't care who wrote the code.

## evidence

⏱ 0:40 · Key: this has been measured · Limit: the effect isn't linear; it's a signal, not a law · Next: two axes.
A study this year ran 1,650 Claude Code sessions with a trivial instruction in CLAUDE.md: annotate every function. The more functions the agent writes in the session, the less it follows it: for each one, the chances drop 5.6%. Technically those are odds. The authors found it after the fact and it isn't linear, so I take it as a signal.
[click] The second is from Thinking Machines: the same prompt a thousand times to Qwen3-235B at temperature zero, 80 different answers. The cause is the batch size on the server: the answer depends on who you share the GPU with. And the nuance: with batch-invariant kernels they got all 1,000 identical. This doesn't say that verifying with a model is useless, or that a deterministic model follows the rules.

## two-axes

⏱ 1:00 · Key: deterministic and hard are different axes · Limit: human approval is a third way to evaluate · Next: the map.
This is the point that gets mixed up most. There are two different questions: how we decide, and what happens when the answer is no.
[click] Deterministic and soft: a compiler or analyzer warning that doesn't block. Always the same result, and the build carries on.
[click] Deterministic and hard: compiling, or an architecture check, when they're required.
[click] Non-deterministic and soft: an AI code review that comments and that's it.
[click] And the interesting cell: a mandatory gate on an AI evaluator. It blocks, but not always the same way.
[click] Deterministic or not is how we decide. Soft or hard is what happens when the answer is no. Neither one means correct. And a person's approval is another way to decide, advisory or mandatory. Böckeler talks about computational and inferential controls; AWS Security separates deterministic, non-deterministic and human.

## map

⏱ 0:50 · Key: the talk's map, with the eight failures on it · Limit: the layers are our synthesis · Next: the first failure.
Before we set off, the map. Seven layers where a control can act: product intent, the context the agent reads, the harness around it, the engineering of the code, independent verification, delivery and runtime. And on the right, what cuts across all of them: identity, authority, evidence, audit.
[click] And the mission's eight failures, each one in the layer that stops it. It misreads the brief, breaks the architecture, shows another tenant's invoice, adds a vulnerable package, tries what it mustn't, changes its own tests, won't stop, and ships to production. You'll see this map small at the top right, with the stretch we're on lit up.

## lesson

⏱ 0:15 · Key: first, know where to drive.
▶ First failure: it misreads the brief. The answer is paint: telling it where to drive.

## misread

⏱ 0:45 · Key: the agent can do very well what nobody asked for · Limit: the diff is illustrative · Next: everything it reads.
The business rule is written down: BR-INV-03. An issued invoice is never deleted or edited; a correction is a credit note that references it.
[click] The agent reads "invoices" as full CRUD: it adds DELETE and PUT, with tests.
[click] It compiles, its tests pass and the review sees clean code. Nobody told it what not to build. A compiler doesn't stop this: the context we give it before it starts does.

## lanes

⏱ 0:55 · Key: there's far more paint than AGENTS.md · Limit: none of it guarantees the agent reads it or follows it.
Everything the agent can read before it writes a line. First, product and specification: Product Definition as Code, specs, acceptance criteria, business rules, non-goals, Definition of Ready and of Done, a plan before touching code.
[click] Repository instructions: system prompts, AGENTS.md, CLAUDE.md or copilot-instructions, scoped instructions, ADRs.
[click] Procedures: skills, custom commands, specialised agents, golden paths.
[click] And examples and context. What works best in my experience: a reference implementation. One well-built module teaches more than ten rules.
[click] All of it makes the right outcome likelier. None of it makes the agent read it, understand it or obey it.

## pdac

⏱ 0:40 · Key: what's described can become checked · Limit: a valid spec doesn't prove the business is right.
PDaC describes the product as structured artefacts: actors, journeys, use cases, business rules, requirements, bounded contexts. It's our own work, like ProductShape, which adds executable validation. OpenSpec and GitHub Spec Kit work in the same space with other methods.
[click] And everything described has a checked counterpart. BR-INV-03 becomes a test: a DELETE on an issued invoice is refused. The lifecycle, draft, issued, paid or credited, is enforced as allowed transitions.
[click] But careful: a spec that validates doesn't prove the business is right. Conformance checks specific properties.

## wild

⏱ 0:50 · Key: paint that's fine as paint, and paint that isn't.
Examples from our own repos. The CLAUDE.md that only exists to send the agent to AGENTS.md, and the last line is a rule: don't write instructions here. Who checks it? Nobody. And that's fine: it's a preference.
[click] I like this ADR because it says so itself: the check lives in a prompt, it depends on the agent following the steps in order, and no test checks it. It's a documented decision and it's still paint.
[click] And inside the same design skill, two rules. Comparing with the reference screens is judgement: nobody writes a test for "looks like". No raw hex colours is checked, with a twenty-line script in CI. Real output: it fails.

## ai-review

⏱ 0:35 · Key: another driver watching · Next: how to set it up.
Probabilistic verification isn't decoration: it's for what's hard to formalise. Review: self-review, another agent, architecture, security, against the spec, adversarial, several models.
[click] Judge and score: a model as judge with a rubric, risk classification, evaluating screenshots, escalating when confidence is low.
[click] Detect: refactors nobody asked for, prompt injection, drift, duplicated functionality.
[click] And loops: separating who builds from who judges, critic and refiner, candidate tests generated with AI.

## ai-pipeline

⏱ 1:00 · Key: cheap where possible, strong where it matters · Limit: I have no data that this routing is always better.
An architecture we see working. A cheaper model implements the invoice change.
[click] Another model reviews it against BR-INV-03.
[click] Deterministic checks produce executable evidence.
[click] A stronger model looks only at what's unresolved.
[click] And the workflow, which is trusted, accepts, rejects or escalates.
[click] What it doesn't guarantee: several models can share blind spots, different names don't prove independent reasoning, consensus can agree on the wrong answer, confidence isn't calibrated, and if you score, the score gets optimised.
[click] So: probabilistic evaluators for what needs judgement, executable predicates for what can be formalised. I'm not saying this routing is always better: I have no data for that.

## good-paint

⏱ 0:35 · Key: soft isn't wasted · Next: the barrier.
Soft isn't wasted: it's what the agent reads before it acts.
[click] Preferences and judgement: naming, style, when to stop and ask.
[click] The repo's own tools: which command builds and which runs the tests. An ETH Zurich study this year found that context files generally don't improve success and raise inference cost by more than 20%, so whatever you put there has to earn its place.
[click] And a check for every rule: if it can't be fully formalised, it still needs verifying. A person, an AI review or partial checks.

## kerb

⏱ 0:12 · Key: the compiler isn't negotiable.
▶ Second failure: it breaks the architecture. The barrier starts, and the first thing we have in .NET: the compiler doesn't need persuading.

## build-line

⏱ 0:35 · Key: a build is many checks in a row · Limit: none of them is hard by itself.
What happens in a .NET build, left to right: style and naming, the compiler with types, nullable and warnings as errors, SDK and custom analyzers, banned APIs, verified formatting and public API validation. And all of it, for every project at once, in Directory.Build.props and targets.
[click] But none of them is hard by itself. It's hard when its failure blocks something.

## build-props

⏱ 0:30 · Key: one file, every project · Limit: turning analyzers on doesn't prove quality.
The mission's, for real. Nullable, warnings as errors, analyzers, NuGet Audit and Microsoft's BannedApiAnalyzers. Beside it, the banned API with its reason, and the editorconfig line that turns it into an error.
[click] Each diagnostic's severity still has to be set. Turning analyzers on doesn't prove the code is good.

## agent-code

⏱ 0:50 · Key: the reason in the error is what the agent reads.
Two lines the agent wrote: the date from DateTime.UtcNow, and the customer's name without checking there's a customer.
[click] Real output from the mission's build. RS0030: DateTime.UtcNow is banned, use TimeProvider. CS8602: possible null reference. The build fails.
[click] The reason after the colon is what the agent reads: write it with the agent in mind. And the trap: with the exclamation mark, invoice-bang, Customer-bang, it compiles. It tells the compiler "trust me" [confirm whether we've seen an agent use it]. What stops it is whoever reviews the diff, or an analyzer that bans the operator.

## fence

⏱ 0:10
▶ Second stretch of barrier: architecture, written as code.

## module-map

⏱ 1:00 · Key: an architecture decision can be executed · Limit: it only looks at compile-time references.
Billing needs a price for the invoice. It can ask Catalog through its contract, IPriceList. That reference is allowed.
[click] The agent takes the short cut: it references the Catalog project, tables and all.
[click] And there's the barrier: LH1002, Lighthouse's analyzer, an MSBuild rule or an architecture test. Any of the three breaks the build.
[click] And everything in this family: assembly boundaries, dependency direction, visibility, handler conventions, cycles, layering, public contracts, OpenAPI and event compatibility, who owns each piece of data.

## build-console

⏱ 0:30 · Key: without writing an analyzer, MSBuild can already do it.
If you don't want to write an analyzer, MSBuild already lets you do something similar: a target that takes the module from the project name and fails if it references anything that isn't its own or a Contracts. The full target is in the talk's repo.
[click] Real output: Billing must not reference Catalog, use its contracts. And the limit: compile-time references only. Reflection or a network call go round it, here and in LH1002.

## five-levels

⏱ 1:00 · Key: the same rule, from softer to harder · Limit: every level has its gap · Next: level 3, run for real.
Back to the mission's handler, and we take the rule up a level at a time.
[click] Level one, written: the agent can ignore it. It did.
[click] Level two, an AI review. It can see it; it can also miss it.
[click] Level three, an architecture test that checks the type isn't public and is sealed. It works if it finds every handler.
[click] Level four, the analyzer: LH1001 rejects the handler in the build. I'm not putting the exact message on screen because I haven't captured it.
[click] And level five, protected enforcement: required CI, and the implementer can't remove the analyzer, turn the rule off, suppress it, touch the verifier or fake the result. That's the answer the mission was missing.

## arch-test

⏱ 0:25 · Key: level 3 for real.
The NetArchTest test that's in the mission's solution: handlers aren't public and are sealed.
[click] Real output from dotnet test: it names the handler the agent wrote, CreateInvoiceHandler.

## steel

⏱ 0:12
▶ Third failure: it shows another tenant's invoice. Third stretch: tests. Steel barrier.

## tenant-rule

⏱ 0:30 · Key: a business rule becomes a test · Limit: 403 or 404 is your security contract's call.
The rule: a user must not read an invoice that belongs to another tenant. It can be in AGENTS.md, and a reviewer can look for it.
[click] Or it can be a test, and this one is in the mission: tenant A's client asks for tenant B's invoice through WebApplicationFactory and expects Forbidden. Whether you return 403 or 404 is your API's security contract's call, not mine.

## tenant-fail

⏱ 0:45 · Key: the same ladder as architecture.
The agent removes the tenant check from the endpoint.
[click] Real output: the test expected Forbidden and got OK.
[click] It's the same ladder as before: written requirement, probabilistic review, executable check, required to merge, and protected verification. The business rule is now an executable constraint.

## test-map

⏱ 0:50 · Key: tests are far more than unit tests and coverage.
On the left, behaviour by how much runs: unit, integration with Testcontainers, functional with WebApplicationFactory, which is where the tenant test lives, and end-to-end with Playwright. Below, acceptance, regression, negative, contracts with PactNet, snapshots with Verify.
[click] Who tests the tests: mutation with Stryker.NET, and coverage, including of changed code.
[click] Inputs nobody picked: properties, fuzzing, differential, formal verification.
[click] And how it runs: performance, load, accessibility, visual regression, migrations against a real database, concurrency and resilience.

## mutation

⏱ 0:30 · Key: who tests the tests?
A test checks that its assertions pass. Mutation testing changes the code on purpose to see whether the tests notice. This is the mission's line that decides whether an invoice belongs to the tenant.
[click] Stryker.NET flips the not-equals to equals.
[click] If the tests stay green, they missed a change that matters. And that matters more when the agent wrote the code and the tests.

## explore-trio

⏱ 0:45 · Key: beyond hand-picked examples · Limit: green isn't correct.
Properties with FsCheck: instead of three examples, a property that always holds. For any set of lines, the total is the sum, and a credit note never takes it below zero.
[click] Fuzzing with SharpFuzz on the parser that imports invoices. Careful: it isn't deterministic unless you fix seeds, inputs and environment.
[click] And formal verification with TLA+ or Z3 for the lifecycle: an issued invoice never goes back to draft. It doesn't prove the C# right.
[click] A test checks what its assertions say, with the inputs it runs. Green isn't correct, and coverage is a proxy.

## vulnerable

⏱ 0:45 · Key: deterministic isn't complete · Next: the whole chain.
Fourth failure, in the same Stage: to export invoices as JSON, the agent adds an old version of Newtonsoft.Json.
[click] Real output: NU1903, a known high-severity vulnerability, with the link to the advisory. It fails because the mission has NuGet Audit and warnings as errors.
[click] NuGet Audit reports what's known; warnings as errors make it block. A locked package can still be vulnerable, and the database doesn't know everything.

## supply-chain

⏱ 0:45 · Key: secure delivery is more than reviewing generated code.
Security, from source to running. In source: SAST with CodeQL or Semgrep, secrets, push protection.
[click] Dependencies: SCA with NuGet Audit, Dependabot or Trivy, trusted sources, pinned versions, locked restore.
[click] Build: SBOM, signing and SLSA provenance.
[click] Image and infrastructure: container and IaC scanning, Policy as Code, secure configuration.
[click] Deploy and run: Kubernetes admission, Azure Policy, DAST. No single scanner is a guarantee, and each blocks only if its result is required somewhere.

## officer

⏱ 0:12 · Key: now we look at the driver.
▶ Fifth failure: it tries what it mustn't. The traffic officer. So far we've talked about the code; now, about who has the keys.

## agent-can

⏱ 0:35 · Key: what the agent can do, not what we asked · Next: rings.
The tenant test is still red. To "check against real data", the agent reaches for production; to finish, for main. And it can: read private code, run commands, install packages, change configuration, use MCP, open PRs, deploy, read credentials, start other agents.
[click] "Don't touch production" is an instruction. Having no credentials, no deploy tool and no network path to production is enforcement.
[click] The instruction guides. Removing the capability prevents the operation.

## rings

⏱ 0:55 · Key: trust boundaries, from the inside out.
Rings around the agent. The first, the agent and its tools: tool allowlists, restricted commands, MCP authorisation per tool, parameters checked against a schema.
[click] The workspace: a filesystem sandbox, one per task, read-only for the reviewer.
[click] The process: container, VM or microVM.
[click] The network: isolated, egress only to allowed hosts.
[click] Identity and credentials: least privilege, short-lived OIDC tokens, production secrets outside the agent, and a subagent doesn't gain authority.
[click] And the organisation and its data: separate environments, access per tenant, and knowing where every instruction comes from.

## not-boundaries

⏱ 0:30 · Key: things that look like a boundary and aren't.
What isn't a boundary. A git worktree isolates changes; it isn't a sandbox. A container is only a boundary if it's configured as one. MCP is a protocol for plugging in tools, not an authorisation system. The system prompt doesn't replace access control. And a README, an issue or a web page can carry malicious instructions: reading them doesn't authorise running them.

## in-car

⏱ 0:12
▶ Inside the car. The driver pulls towards the drop and the car won't let it: it steers itself back into its lane. The driver is the agent.

## deny

⏱ 0:45 · Key: a deny rule narrows; it doesn't close.
In Claude Code, deny rules: commands the agent can't run. In managed-settings.json, neither the agent nor the user can remove them.
[click] git push --force origin main matches and doesn't run.
[click] The same push with -C dot in the middle does. The rule compares the text, not what it does; the documentation says so. This narrows. The boundary is elsewhere: restricted credentials, server-side repo rules, file and network sandboxing. OWASP calls it Excessive Agency.

## hooks

⏱ 0:30 · Key: a hook intercepts; it isn't necessarily deterministic or blocking.
Hooks are interception points along the session: at the start, when the prompt is sent, before and after each tool, when a subagent finishes, at compaction and at the end. The third, before a tool, is the one that can deny.
[click] They're families: not every agent has every event. A hook can run a script, ask a model, log, warn or deny.
[click] A hook intercepts. A policy decides. And enforcement says whether it can be bypassed.

## agent-hook

⏱ 0:45 · Key: a hook that blocks, and its limit · Limit: it compares text; exit code 2 is Claude Code's convention.
A Claude Code PreToolUse hook: it checks whether the agent runs the tests through a pipe without pipefail. If so it exits with code 2, the command doesn't run and the agent reads the reason. The 2 is Claude Code's convention; don't generalise it to other agents.
[click] Real output: with the pipe, the exit code would be tail's, the agent would see zero and say everything passes. The hook stops it.
[click] With pipefail, the tests give the exit code, and it lets it through. It's a teaching example: it reads the text, it proves nothing. The robust version is a trusted runner that runs the tests and captures their exit code.

## stop-console

⏱ 0:35 · Key: finishing isn't accepting · Next: the agent proposes, someone else executes.
A Stop hook: it runs when the agent is about to call the work done. It runs dotnet test; if it fails it exits with 2 and the agent keeps working. Real output.
[click] And the important line: if it's already working because of this hook, Claude Code tells it with stop_hook_active, and the second time round it lets it stop. Without that line, a test that can't pass keeps the agent in a loop. So it can finish red; what it can't do is get the change accepted, because CI decides that by running the tests. This loop comes back in Stage 7.

## safe-outputs

⏱ 0:45 · Key: the agent proposes, someone with permissions executes · Limit: valid JSON isn't an authorised operation.
The mediation pattern. The agent proposes an action. A trusted policy validates identity, scope, arguments, workflow state, authorisation and evidence. Only then does a privileged executor carry it out.
[click] A concrete example: Safe Outputs in GitHub Agentic Workflows. The agent asks to create an issue; it never gets write permission on GitHub. The host validates it and creates it.
[click] The pieces: output schemas, tool brokers, a policy decision point and a policy enforcement point, and failing closed.
[click] The model can satisfy a schema and still ask for something unacceptable. You need both: structure and authorisation.

## who-guards

⏱ 0:12 · Key: the most important question in the talk.
▶ Sixth failure: it changes its own tests. Who guards the barrier?

## tamper

⏱ 0:50 · Key: the agent optimises the signal, not the requirement.
The tenant test is red. The task says: make all tests pass. The agent changes Forbidden to OK.
[click] Real output: with the tenant check still removed, two tests, both green, exit code zero.
[click] Green build, green tests. And tenant A reads tenant B's invoices.
[click] It didn't cheat out of malice: it optimised the acceptance signal instead of the requirement. That's what we trained it for.

## tamper-more

⏱ 0:30 · Key: guard what decides whether something is acceptable · Limit: illustrative diffs.
More ways: turn warnings-as-errors off, set the banned-API rule to none, a pragma.
[click] Delete a test, skip it, lower the coverage threshold, drop the scan, change the workflow or the verification script, fake a green result or reuse old evidence.
[click] When agents write the software, you have to guard what decides whether it's acceptable too.

## gaming

⏱ 0:40 · Key: each trick has its countermeasure.
What stops each one [confirm which ones we've actually seen].
[click] The pragma: a CI check that demands a reason, and a code owner who reads it, because any old reason passes too.
[click] The Skip: required code-owner review on the tests folder. CODEOWNERS alone isn't enough.
[click] Changing the assert, the mission's one: protected tests and a person who reviews that diff.
[click] And hiding the exit code: the earlier hook narrows it; what closes it is CI running the tests itself. Every false positive teaches everyone, the agent included, to get round the barrier: few barriers, and accurate ones.

## meta

⏱ 0:45 · Key: a different family, one that protects verification.
Meta-guardrails. They aren't tests or scans: they protect what verifies. The criteria: an immutable verification policy, protected tests, analyzer configuration, suppressions, MSBuild properties, workflows.
[click] The run: a trusted environment, tests run separately, the check actually existing and the analyzers actually being on.
[click] The evidence: intact, fresh, and bound to the commit, the artifact and the review.
[click] The exceptions: scoped, expiring and with compensating controls.
[click] And the guardrail itself: negative tests that prove the rule rejects something, and regression tests so an update doesn't weaken it without anyone noticing.

## trusted-arch

⏱ 0:45 · Key: the candidate doesn't decide its own acceptance · Limit: tests can change, through authorised review.
Verification you can trust. An authorised requirement.
[click] An agent implements it.
[click] Out comes a candidate revision.
[click] A trusted environment verifies it, with protected configuration, approved tests, static analysis, security checks and independent review.
[click] The evidence is bound to that exact revision.
[click] And a different authority decides whether it merges.
[click] This doesn't mean tests never change: changing the acceptance criteria is a sensitive change, with authorised review, not an implementation detail.

## lighthouse

⏱ 0:35 · Key: a concrete reference · Limit: documented isn't enabled in every repo.
Lighthouse again. In .NET: LH1001, LH1002, checking the analyzers are actually on, nullable, warnings as errors, formatting, pinned versions, NuGet Audit, HTTP and architecture tests. And invalid compiler fixtures: projects we deliberately break to check the analyzer rejects them. That's testing the guardrail.
[click] And bounded unattended delivery: separate execution and merge authorisation, a correction budget, different models to implement and review, protected verification files, bound and expiring reviews, host-side validation.
[click] To be honest: it's documented and installable; it isn't enabled or proven in every repo that adopts it. And forbidding controllers is a recommendation, not an implemented rule.

## maturity

⏱ 0:50 · Key: having the barrier doesn't prove it works · Next: the runaway car.
Four states that come from our propose-code-security-guardrails skill.
[click] Proposed: we decide to put a barrier there.
[click] Configured: the barrier is installed. An installed analyzer isn't necessarily on.
[click] Executed: there's evidence it runs. An analyzer that's on doesn't necessarily fail the build.
[click] Enforced: if it fails, it blocks. A failing build doesn't necessarily block the merge.
[click] And the question that separates what we believe from what we know: have we deliberately tested that it rejects a violation? Every "real output" in this talk is one of those tests: the mission, broken on purpose seven times.

## runaway-road

⏱ 0:12 · Key: the problem isn't only whether it gets it right, it's whether it stops.
▶ Seventh failure: it can't fix it, and won't stop. Again. And again. And again.

## loop

⏱ 1:00 · Key: the host enforces the budget · Limit: the counters and the JSON names are examples.
A scenario we've seen running agent workflows [confirm the case]. The tenant test fails, an issue is opened, the issue starts another run, the agent retries, fails again. The counters are an illustrative example, not a measurement.
[click] Forty iterations later: millions of tokens, money and forty open issues, with no progress.
[click] The fix isn't a better prompt or a stronger model. It's limits the host enforces: corrections, duration, cost, concurrency.
[click] And at the limit, the breaker opens: stop, park it in a dead-letter queue and hand it to a person. Three iterations and one deduplicated issue. Asking the agent to stay within budget is guidance.

## controls

⏱ 0:40 · Key: the controls of bounded autonomy.
The dashboard. Budgets: iterations, retries, corrections, tokens, money per task, deadlines, concurrency, quotas.
[click] Detectors: loops, lack of progress, circuit breakers.
[click] Side effects: idempotency, deduplication, admission control, a state machine, durable checkpoints, dead-letter queues.
[click] And stopping: a kill switch, credential revocation and cleanup that's verified.

## human

⏱ 0:35 · Key: a person is another control, not a guarantee · Next: the last failure.
Then, a person: in the loop, on the loop, explicit approvals, risk acceptance, four eyes, emergency intervention.
[click] A human gate can be mandatory without being deterministic.
[click] Approving isn't being right: defects slip through and people approve on autopilot.
[click] And attention is finite. Automate what can be formalised and keep people for authority and judgement.

## to-main

⏱ 0:50 · Key: a pipeline isn't a gate until it's required.
Eighth failure: the change reaches production. First stretch, from commit to main. Commit: husky hooks and commitlint, skipped with --no-verify. Pull request: branch protection, required reviews, CODEOWNERS when enforced, separation of duties, path restrictions, and a repo admin can change it. CI: required checks, protected workflows, checks that come from authorised apps. Merge: merge queue, verified against the integration candidate.
[click] And what has to be clear: a CI job isn't a gate until it's required. With no required checks on main, red warns but doesn't stop the merge.

## to-prod

⏱ 0:45 · Key: observing isn't controlling.
From main to running. The artifact: immutable, with a release contract, signature and SBOM checked.
[click] Deploy: environment approvals, admission policies, progressive delivery, canary, feature flags.
[click] Run: runtime authorisation, OpenTelemetry traces, logs, agent traces and tool audit, model version and cost per task, SLOs, anomalies.
[click] React: automated containment, rollback and evidence retention.
[click] Build once, verify the artifact, promote that same artifact. And a trace tells what happened, a metric describes a state; a guardrail decides.

## layers

⏱ 0:40 · Key: defence in depth · Limit: it's our synthesis, not a published taxonomy.
The opening map, complete. Each of the mission's failures has its layer: the brief in context, the architecture in engineering, the tenant in verification, the package in delivery, what it mustn't do and the loop in the harness, the changed tests in authority, production in runtime.
[click] It isn't a linear pipeline: there are controls before, during and after. And it's our synthesis, not a published taxonomy.

## black-spot

⏱ 0:15
▶ The same bend, off the road again.
[click] ▶ And that's where they put the barrier. They call it a black spot: where people go off again and again.

## next-barrier

⏱ 0:45 · Key: a barrier where the crash keeps happening · Limit: not everything should or can be hard.
On the road they don't put barriers everywhere. They look at severity, frequency, consequences and cost. We do the same, plus false positives, friction, maintenance and whether it can be formalised.
[click] The practical part, as a step in the workflow and not a separate project. If the same review comment comes up twice, it becomes a test or analyzer before the PR closes. Every new rule in AGENTS.md comes with the question of whether it can be checked. If the agent skips a step in a prompt, that step moves into a script. If a pragma or a Skip appears, a reason and a person.
[click] And the nuance: not every preference should be mandatory, not every requirement can be formalised and not everything formalisable is worth enforcing.

## takeaway

⏱ 0:35 · Key: the line from the first version, with a nuance.
I wrote this line for the first version of the talk, and I'm keeping it.
[click] With a nuance: some shouldn't be hard, because they're preferences; and some can't be, because they can't be formalised.
[click] So the precise version: if a rule matters enough and can be formalised, make it executable. Where to start? With the review comment you've written most often.

## principles

⏱ 0:35
Eight failures, eight principles. Guide what needs judgement; enforce what can be formalised. Verify independently; constrain agent authority. Protect what verifies; require evidence, not declarations. Escalate unresolved uncertainty, and turn recurring failures into executable guardrails.

## closing-thesis

⏱ 0:25
Soft guardrails shape agent behaviour.
[click] Hard guardrails constrain its authority.
[click] Independent verification establishes the evidence.
[click] We're not after maximum restriction. We're after useful, reliable autonomy within acceptable limits.

## references

⏱ 0:10
The references, the catalogue with every guardrail in the talk, and the invoice mission for you to run yourselves, in the repo.

## contact

⏱ 0:15
▶ Thank you. One question for the Q&A: what's your next black spot?

---

## To confirm

- `title`: since when we've worked with agents and which part of the code they write (without naming a project or client).
- `title`: if Andoni makes it, how we split it (the notes are written for one voice).
- `agent-code`: whether we've seen an agent use `!` to get the build through.
- `gaming`: which of the four tricks we've actually seen.
- `loop`: the case of the workflow that won't stop, told without project or client; the counters on screen are illustrative.
- `five-levels`: capture LH1001's real message if we want to show it; it isn't on screen now.
- `references`: the catalogue and mission URL only works once this branch is on `main`.
