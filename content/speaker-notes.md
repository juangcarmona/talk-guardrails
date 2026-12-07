# Speaker notes

One `## id` section per sheet; `[click]` separates what I say at each step. ▶ marks the scenes: they start on their own, stop on their last frame and then I talk. NetCoreConf Barcelona 2026, 10:15 to 11:00. The talk is given in Spanish; this file mirrors `speaker-notes.es.md`.

The first line of each sheet is for me, not to be read out: ⏱ duration · Key: the message · Limit: what not to promise · Next: the bridge to the following sheet.

Reference times (running total at the end of each part): opening 1:40 · The road 6:55 · Paint 13:45 · Steel 25:35 · Who is driving? 34:12 · Guard the guardrails 39:07 · The whole road 42:42 · goodbye 42:57. If I'm running late, I cut in this order: `process`, `lh1002-refs`, `paint-claude-md`, `inv-tests-ops`, `references`.

Inventory sheets are not explained tile by tile. I read the title, name two or three the audience will recognise and stop on the ones marked ▸, which come back later with an example.

On screen, "REAL OUTPUT" is a real run saved in `research/snippets`; "ILLUSTRATIVE" is a teaching example, not a capture. Anything in [brackets] I must confirm before going on stage; the list is at the end.

## title

⏱ 0:40 · Key: the talk is about who checks what we ask the agent · Next: a case.
▶ I press M to drop the coin and let the car start. I'm Juan, I work at Plain Concepts [and Andoni, if he's made it]. We work with agents that write a good part of the code [since when, and which part]. This talk is about one question: when you write a rule for an agent, who checks that it follows it? The answer will be a long list: you'll see a lot of tools today. No need to write them down; at the end I'll leave you the whole catalog.

## soft-code

⏱ 0:50 · Key: a written rule doesn't check itself · Limit: the example is illustrative, not a specific incident · Next: how it ends.
An example of the kind we see often. A reasonable AGENTS.md: organised by feature, Minimal APIs, internal sealed handlers, modules that only talk through contracts.
[click] We ask the agent for an invoices feature. It writes a handler that works. It's public and not sealed. It compiles, because nobody told the compiler what the Markdown says.
[click] Build green, tests green, review approves it because the code does what it should, and it goes into main. Who should have stopped it? We'll answer that question five times during the talk.

## all-green

⏱ 0:10 · Key: perfect paint, and you still go off the road.
▶ This is how a rule that is only written down ends.

## definition

⏱ 0:30 · Key: a guardrail keeps behaviour, decisions or changes within acceptable bounds · Next: the road.
I call a guardrail anything that keeps a behaviour, a decision or a change within what's acceptable, whether a person or an agent does it.
[click] And they don't all do the same thing: some guide, warn or detect; others prevent, reject, contain or escalate. On the road you're about to see, the car is the change, and more and more it's the agent at the wheel.

## no-rails

⏱ 0:10
▶ Gravel and nothing at the edge. The truck arrives and we're off the road.

## paint-scene

⏱ 0:10
▶ Same truck, now with a painted line. Paint warns, but if you get pushed, you go off.

## barrier-scene

⏱ 0:10
▶ And with a barrier. We scrape, sparks fly and we stay on the road. Three endings for the same truck.

## road-map

⏱ 0:30 · Key: every piece of the road has its equivalent · Next: we name them.
The whole metaphor. With no protection, it all depends on the driver. Road markings are instructions. Dangerous-bend signs are warnings. The barrier is an executable constraint: some exits are no longer possible. The traffic officer can refuse to let you through: that's authorisation. And someone decides which road gets what: the road owner, which in a repo is the platform team or whoever owns the configuration.

## two-kinds

⏱ 0:30 · Key: soft advises, hard rejects · Next: why it matters more with agents.
Let's name them.
[click] Soft advises or informs. AGENTS.md, an ADR, a warning, an AI review. Complying is not mandatory.
[click] Hard blocks: it prevents an operation, rejects a result or denies a transition. The compiler, a required test, a permission the agent doesn't have.

## determinism

⏱ 0:30 · Key: the rare failure is the one that reaches production · Limit: the numbers on screen are illustrative.
Imagine we ask for the same change ten times.
[click] With the rule in AGENTS.md, the agent gets it right almost every time. The one that slips I made up for the screen, which is why it says "example". What you don't know is which attempt fails, and that's the one that reaches production.
[click] The architecture test stops the change all ten times, and it doesn't care who wrote the code.

## evidence

⏱ 0:40 · Key: this has been measured · Limit: the effect isn't linear; it's a signal, not a law · Next: two axes.
A study this year ran 1,650 Claude Code sessions with a trivial instruction in CLAUDE.md: annotate every function. The more functions the agent writes in the session, the less it complies: for each one, the chances drop 5.6%. Technically they're odds. The authors found it in post-hoc analysis and it isn't linear, so I take it as a signal.
[click] The second is from Thinking Machines: the same prompt a thousand times to Qwen3-235B at temperature zero, 80 different answers. They agree up to token 102. The cause is the batch size on the server: the answer depends on who you share the GPU with. And the nuance: with batch-invariant kernels they got all 1,000 identical. This doesn't say model-based checking is useless, or that a deterministic model follows the rules.

## two-axes

⏱ 0:50 · Key: deterministic and hard are different axes · Limit: human approval is a third kind of evaluation · Next: consequences.
This is the point that gets confused most. There are two separate questions: how we decide, and what happens when the answer is no.
[click] Deterministic and soft: a compiler or analyzer warning that doesn't block. Always the same result, and the build carries on.
[click] Deterministic and hard: required compilation or a required architecture check.
[click] Non-deterministic and soft: an AI code review that comments and that's it.
[click] And the interesting box: a required gate on top of an AI evaluator. It blocks, but not always the same way.
[click] Deterministic or not is how we decide. Soft or hard is what happens when the answer is no. And a person's approval is another way of deciding, which can sit in an advisory process or a required one. Böckeler talks about computational and inferential controls; AWS Security separates deterministic, non-deterministic and human.

## axes-lessons

⏱ 0:25 · Key: six sentences to avoid the confusion.
What comes out of this. A deterministic warning can be soft. A probabilistic decision can trigger a hard rejection.
[click] Hard doesn't mean correct: a badly written required test blocks the wrong thing. Deterministic doesn't mean complete.
[click] An AI reviewer can be required and still be wrong. And a compilation error protects nothing if nobody requires the build to pass before integrating.

## feed

⏱ 0:30 · Key: guide before, verify after · Next: the thesis.
Another useful way to sort it, also from Böckeler. Feedforward acts before or during generation: instructions, specs, reference implementations, skills, templates.
[click] Feedback evaluates what the agent did or tried: compiling, tests, static analysis, scans, an AI review.
[click] Some do both: a compilation error rejects the code and also tells the agent how to fix it. Guidance makes the acceptable likely; verification checks that it happened.

## thesis

⏱ 0:20 · Key: the talk's three sentences · Next: paint.
If you keep one thing, keep this. Soft guardrails shape the agent's behaviour.
[click] Hard ones bound its authority.
[click] And independent verification provides the evidence. The goal isn't to remove non-determinism from the agent: it's to make sure a non-deterministic decision doesn't end in an unacceptable consequence.

## soft-practice

⏱ 0:25 · Key: for each rule, who checks it · Next: everything that fits in paint.
This is the soft stuff almost all of us have in a .NET repo. The handler rule from the start, nobody checks. The ADR one, the reviewer, if they remember. CA1848 as a warning, nobody: one warning among four hundred, nobody looks at it [confirm how many warnings a real build of ours has, or drop the sentence].

## inv-context-1

⏱ 0:30 · Key: there's much more paint than AGENTS.md · Limit: none of this guarantees the agent reads or follows it.
The first family: instructions and context. I won't go through them one by one. System prompts, repo instructions, which are AGENTS.md, CLAUDE.md or copilot-instructions.
[click] Scoped instructions, only for the backend or only for tests. Skills, commands and specialised agents.
[click] And what works best in my experience: examples and a reference implementation. One well-built module teaches more than ten rules.

## inv-context-2

⏱ 0:25
More paint: coding standards, architecture guides, ADRs and documentation versioned with the code.
[click] RAG and context engineering: choosing what the agent knows for this task, and writing requirements without ambiguity.
[click] And memory and compaction, so constraints survive a long task. An agent with good context gets it right much more often. But none of these documents guarantees the agent reads, understands or obeys them.

## md-not-compiler

⏱ 0:15 · Key: the sentence for this part · Next: paint examples.
A rule written in Markdown is not a compiler rule. That's why the handler at the start compiled.
[click] A very visible sign is still a sign.

## paint-claude-md

⏱ 0:20 · Key: paint that is fine being paint.
Examples of things we see in real repos. The CLAUDE.md that only exists to send the agent to AGENTS.md, and its last line is a rule: don't write instructions here.
[click] Who checks it? Nobody. And that's fine: it's a preference, not a failure that costs money.

## paint-adr

⏱ 0:25 · Key: an honest ADR admits it's paint.
I like this one because the ADR says it itself: before closing a task, CI has to be green, and the agent checks it by following a command. Under the negative consequences: the guarantee lives in a prompt, it depends on the agent following the steps in order, and there's no test that checks it.
[click] It's a documented decision and it's still paint.

## paint-skill

⏱ 0:30 · Key: within the same skill, one rule is read and another is enforced.
A design skill can have both. This rule asks for a comparison with the reference screens. It's judgement: nobody writes a test for "looks like".
[click] And this other one: no hex colours, everything through tokens. That one is checked, with a twenty-line script in CI that's in the talk's repo. This is its real output: it fails.

## inv-product-1

⏱ 0:30 · Key: the agent can do a great job of the wrong thing · Next: product as code.
Now, product intent. An agent can write excellent code that implements the wrong feature. Product Definition as Code, spec-driven development, acceptance criteria, business rules, and what not to build.
[click] Definition of Ready to find what's undecided before starting, Definition of Done, and small tasks that can be verified.

## inv-product-2

⏱ 0:25
A plan before touching code, clear scope, and explicit assumptions: what the agent decides without saying is what surprises most.
[click] Clarification workflows, traceability, impact analysis and a change lifecycle with controlled transitions.
[click] Tools: PDaC and ProductShape, which are our own work, OpenSpec, GitHub Spec Kit, ADRs. They don't do the same thing or follow the same method; I name them so you can look them up.

## pdac

⏱ 0:40 · Key: what is described can become checked · Limit: a valid spec doesn't prove the business is right.
PDaC describes the product as structured artefacts: actors, journeys, use cases, business rules, requirements, constraints, bounded contexts. ProductShape adds the executable part: validation and conformance.
[click] And each soft thing has its counterpart. Describe a business rule, test it. Ask for valid references, validate them. Ask for traceability, reject missing required links. Describe the lifecycle, enforce the transitions.
[click] But careful: a spec that validates doesn't prove the business is right. Conformance checks specific properties, not universal correctness.

## inv-ai-1

⏱ 0:25 · Key: probabilistic verification is valuable · Next: more.
Third family: probabilistic verification. It's not decoration: it's for what's hard to formalise. Self-review, review by another agent, architecture review: did we need this abstraction?
[click] Security review, review against the spec, spotting refactors nobody asked for.
[click] LLM as judge with a rubric, scoring, adversarial review and comparing several models.

## inv-ai-2

⏱ 0:25
Consensus, the generator-evaluator loop, which separates who builds from who judges, and the critic-refiner loop.
[click] Risk classification, prompt injection detection, semantic drift, duplicated functionality.
[click] Evaluating UI screenshots, escalating when confidence is low, and AI-generated candidate tests.

## ai-pipeline

⏱ 0:35 · Key: cheap where you can, strong where it matters · Limit: I have no data that this split is always better.
An architecture we see working. A cheap model implements.
[click] Another model evaluates.
[click] Deterministic checks produce executable evidence.
[click] A stronger model looks only at what's hard or unresolved.
[click] And the workflow, which is trusted, accepts, rejects or escalates.
[click] It controls cost and saves the expensive reasoning for the hard parts. I'm not saying it's always better: I have no data for that.

## ai-limits

⏱ 0:30 · Key: judgement for what needs judgement, predicates for what can be formalised · Next: paint that works.
What it doesn't guarantee. Several models can share blind spots, and different names don't prove independent reasoning.
[click] Judgements can be inconsistent, and consensus can agree on the wrong thing.
[click] Stated confidence isn't necessarily calibrated, and if you score, it invites optimising the score.
[click] And it can't see what isn't in its context.
[click] So: probabilistic evaluators for what needs judgement, executable predicates for what can be formalised.

## good-paint

⏱ 0:30 · Key: soft isn't wasted · Next: steel.
Soft isn't wasted: it's what the agent reads before acting.
[click] Preferences and judgement: names, style, when to stop and ask.
[click] The repo's tooling: which command builds and which runs the tests. An ETH Zurich study this year found context files generally don't improve success and raise inference cost by more than 20%, so whatever you put there has to earn its place.
[click] And a test for each rule: if it can't be fully formalised, that doesn't make it matter less. It still needs checking: a person, an AI review or partial checks.

## kerb

⏱ 0:10 · Key: the compiler doesn't negotiate.
▶ Steel starts here. The first thing we have in .NET: you don't have to convince the compiler.

## inv-compiler-1

⏱ 0:30 · Key: the compiler is the most familiar hard guardrail.
The compiler rejects what violates the language and the type system, and no prompt changes that. Typing, nullable, warnings as errors.
[click] SDK analyzers, custom Roslyn analyzers, semantic analysis and style in editorconfig.

## inv-compiler-2

⏱ 0:25
Verified formatting, naming rules, banned APIs, complexity and duplication with quality gates.
[click] Public API validation with ApiCompat, package validation, and centralised build policy in Directory.Build.props and targets.

## build-props

⏱ 0:35 · Key: one file, every project · Limit: turning analyzers on doesn't prove quality.
This in Directory.Build.props and every project inherits it: nullable, warnings as errors, analyzers, code style in the build and the analysis level.
[click] And the order of commands matters: locked restore, build without restore, verified formatting, tests without build. It's illustrative: run it with the right SDK and project.
[click] Each diagnostic's severity still has to be configured. Turning analyzers on doesn't prove the code is good.

## banned

⏱ 0:30 · Key: a banned API, with the reason the agent reads.
BannedApiAnalyzers, from Microsoft. A file with the APIs you don't want and why: here DateTime.Now, because we want TimeProvider. With this editorconfig line it breaks the build.
[click] Real output with the sample project. That message is what the agent reads: write it with the agent in mind.

## nullable

⏱ 0:30 · Key: nulls as errors, and the operator that skips it.
Nullable on and nullability warnings as errors.
[click] Real output: the repository can return null and the service uses the order without checking. The build fails.
[click] And the trap: the exclamation mark tells the compiler "trust me", and it compiles. An agent finds it [confirm whether we've seen it]. What stops it is whoever reviews the diff, or an analyzer that bans the operator.

## fence

⏱ 0:10
▶ Second stretch of barrier: architecture, written as code.

## inv-arch-1

⏱ 0:30 · Key: many architecture decisions can be executed.
Architecture isn't only documents and diagrams. Assembly boundaries, dependency direction, module isolation, visibility.
[click] Handler conventions, architecture tests with NetArchTest or ArchUnitNET, custom Roslyn analyzers, forbidden dependencies.

## inv-arch-2

⏱ 0:25
Cycles, layers, public contracts and fitness functions.
[click] Project structure, OpenAPI and event schema compatibility, and who owns each piece of data.

## lighthouse-rules

⏱ 0:40 · Key: two real rules from our repo · Limit: LH1002 doesn't prove runtime isolation.
This is ours, from Lighthouse. Two documented Roslyn diagnostics. LH1001: supported CQRS handlers, the ones implementing Lighthouse's ICommandHandler and IQueryHandler, must be internal and sealed. LH1002: a module may only reference its siblings through their Contracts assemblies, within the configured module family.
[click] Billing may reference Catalog.Contracts; Catalog, no.
[click] And the difference between the rule and what it covers: LH1002 looks at compile-time references. Reflection, network calls or other dynamic mechanisms are out of scope.

## lh1002-refs

⏱ 0:20
The reference LH1002 rejects: to the implementation project.
[click] And the one it lets through: to the contracts project. The paths are for the example; I don't copy them from the repo.

## build-console

⏱ 0:25 · Key: without writing an analyzer, MSBuild can already do it.
If you don't want to write an analyzer, MSBuild already lets you do something similar: a target before references are resolved that takes the module from the project name and fails if it points at another module. The full target is in the talk's repo.
[click] Real output: Orders.Api references Billing.Infrastructure and the build fails with our message.

## arch-test

⏱ 0:25 · Key: an architecture test in CI.
A NetArchTest test: controllers don't depend on Entity Framework.
[click] Real output from dotnet test: it names the class that breaks the rule.

## five-levels

⏱ 0:50 · Key: the same rule, from softer to harder · Limit: every level has its hole · Next: tests.
Back to the rule from the start, and we level it up.
[click] Level one, written: the agent can ignore it. That's what happened at the start.
[click] Level two, an AI review. It may catch it; it may also miss it.
[click] Level three, an architecture test that checks the type isn't public and is sealed. It works if it finds all the handlers correctly.
[click] Level four, the analyzer: LH1001 rejects the handler at build time. I'm not putting the exact message on screen because I haven't captured it.
[click] And level five, protected enforcement: CI is required, and whoever implements can't remove the analyzer, turn the rule off, suppress it, touch the verifier or fake the result. That's where the architecture decision becomes a constraint of the delivery system. This answer, level five, is the one that was missing at the start.

## steel

⏱ 0:10
▶ Third stretch: tests. Steel barrier.

## inv-tests-behaviour

⏱ 0:30 · Key: tests are much more than unit tests and coverage.
Behaviour: unit, integration with Testcontainers, functional with WebApplicationFactory, end-to-end with Playwright.
[click] Acceptance with Reqnroll, regression, negative tests and, marked, authorisation: tenant isolation. It comes back in a minute.
[click] Contracts with PactNet, snapshots with Verify and golden master.

## inv-tests-explore

⏱ 0:25
Exploration and effectiveness: property-based, mutation, fuzzing, differential.
[click] Coverage, changed-code coverage and formal verification where it applies.

## inv-tests-ops

⏱ 0:20
Operational properties: performance with BenchmarkDotNet, load with NBomber or k6, accessibility with axe-core, visual regression.
[click] Migrations against a real database, concurrency and resilience.

## migrations

⏱ 0:25 · Key: a check that isn't a test.
You change the EF Core model and forget the migration: it compiles and in-memory tests pass. has-pending-model-changes compares the model with the last migration.
[click] Real output: a Total field with no migration. It exits with 1 and the check fails [confirm whether we've seen an agent forget one].

## mutation

⏱ 0:30 · Key: who tests the tests?
A test checks that its asserts pass. Mutation testing changes the code on purpose to see whether the tests notice. This line decides whether an invoice belongs to the tenant.
[click] Stryker.NET changes equals into not-equals.
[click] If the tests stay green, they missed a change that matters. And this matters more when the agent wrote the code and also the tests.

## explore-trio

⏱ 0:35 · Key: beyond hand-picked examples · Limit: green isn't correct.
Properties with FsCheck: instead of three examples, a property that must always hold. A valid transfer preserves the combined balance.
[click] Fuzzing with SharpFuzz: generated or mutated inputs. Careful, it isn't deterministic unless you fix seeds, inputs and environment.
[click] And formal verification with Z3 or TLA+, for critical invariants. They don't prove an arbitrary C# application is correct.
[click] The sentence for this part: a test checks what its asserts say, with the inputs it runs. Green isn't correct, and coverage is an approximation. The agent can generate tests probabilistically; the asserts are evaluated executably.

## tenant-rule

⏱ 0:35 · Key: a business rule becomes a test · Limit: 403 or 404 is the security contract's call.
Second example that comes back. The rule: a user can't read another tenant's invoice. It can live in AGENTS.md and a reviewer can look for it.
[click] Or it can be a test. Tenant A's client asks for tenant B's invoice and expects Forbidden. The helpers are the example's setup. And whether you return 403 or 404 is your API's security contract's call, not mine.

## tenant-fail

⏱ 0:35 · Key: the same ladder as architecture.
Someone, person or agent, removes the tenant check.
[click] The negative test fails, the check is required and the merge doesn't go in.
[click] It's the same ladder as before: written requirement, probabilistic review, executable check, required enforcement and protected verification. The business rule is now an executable constraint.

## inv-security-1

⏱ 0:30 · Key: secure delivery is more than reviewing generated code.
Security and supply chain. SAST with CodeQL or Semgrep, SCA with NuGet Audit or Dependabot, DAST with ZAP, secret scanning.
[click] Push protection, dependency allowlists and denylists, trusted sources with package source mapping.
[click] Pinned versions, locked restore with the lock file and the SDK pinned with global.json.

## inv-security-2

⏱ 0:20
Licences, SBOM with CycloneDX or Syft, signing with Sigstore and provenance with SLSA.
[click] Containers and infrastructure as code, Policy as Code with OPA, and Kubernetes admission.
[click] Severity thresholds, secure configuration and sensitive data. No scanner on its own is a guarantee.

## nuget

⏱ 0:30 · Key: deterministic isn't complete · Next: who's driving?
Lock file and NuGet Audit at every severity level, and locked restore in CI.
[click] The lock fixes what gets resolved. NuGet Audit warns about known vulnerabilities; whether it blocks depends on the configured severity and your policy. Vulnerability databases are incomplete, and a pinned package can still be vulnerable.
[click] Running deterministically isn't detecting everything.

## officer

⏱ 0:12 · Key: now we look at the driver.
▶ The traffic officer. Up to here we've talked about the code. Now, about who's driving, and who lets them through.

## surfaces

⏱ 0:30 · Key: four surfaces, and who can remove each.
The four barriers in a .NET project, by who can remove them. Anyone can skip the commit with a flag. The build is changed by whoever edits the csproj, and the agent edits csproj files. CI with required checks only an admin can touch. And the agent's harness is controlled by whoever manages the managed configuration.
[click] What changes with agents: the agent starts what a person used to do. DevSecOps still applies; now you have to watch the software and whoever produces it.

## commit

⏱ 0:15
Husky hooks: CSharpier and lint-staged in pre-commit, commitlint on the message. The cheapest to set up and the easiest to skip: --no-verify.

## inv-delivery-1

⏱ 0:30 · Key: Git and delivery have their own family.
Hooks, commit conventions, protected branch, rulesets.
[click] Required checks, required reviews, CODEOWNERS when enforced, and separation of duties: nobody approves themselves.
[click] Merge queues, approvals that go stale, signed commits and a diff size limit.

## inv-delivery-2

⏱ 0:20
Restricted paths, traceability, protected workflows and checks that come from authorised apps.
[click] Immutable artefacts, release contracts, environment approval and progressive delivery.
[click] Canary, feature flags and automatic rollback.

## pipeline

⏱ 0:30 · Key: a pipeline isn't a gate · Next: the agent itself.
A pipeline fragment, not a whole workflow.
[click] And what has to be clear: local hooks get skipped; a CI job isn't a gate until it's required, and without required checks on main red warns but doesn't stop the merge; CODEOWNERS alone doesn't require approval; green means nothing if the agent can change the criteria; and a green build doesn't prove which artefact gets deployed.
[click] Build once, verify the artefact, promote that same artefact.

## agent-can

⏱ 0:30 · Key: what the agent can do, not what we asked · Next: identity and permissions.
An agent isn't autocomplete. It can read private code, run commands, install packages, touch configuration, use MCP, open PRs, deploy, read credentials and launch other agents.
[click] The question isn't what we asked it, but what it can do. "Don't touch production" is an instruction. Having no credentials, no deployment tool and no network route to production is enforcement.
[click] The instruction guides. Removing the capability prevents the operation.

## inv-identity-1

⏱ 0:25
Identity, permissions and isolation. Least privilege, read-only for the reviewer, file sandbox, process isolation.
[click] Isolated network, egress filtering, allowed tools and restricted commands.
[click] Authorisation of specific MCP tools and parameter validation against a schema.

## inv-identity-2

⏱ 0:20
Short-lived credentials with OIDC, production secrets outside the agent's process, separate environments.
[click] One workspace per task, data access policies and delegation limits: a subagent doesn't gain authority.
[click] Deny by default, a broker for secrets and knowing where each instruction comes from.

## not-boundaries

⏱ 0:25 · Key: things that look like boundaries and aren't.
What isn't a boundary.
[click] A git worktree isolates changes; it isn't a sandbox.
[click] A container is only a boundary if it's configured properly.
[click] MCP is a protocol for connecting tools, not an authorisation system.
[click] The system prompt doesn't replace access control.
[click] And a README, an issue or a web page can carry malicious instructions. Reading them doesn't authorise running them.

## in-car

⏱ 0:10
▶ Inside the car. The driver pulls towards the cliff and the car won't let them: it returns to its lane by itself. The driver is the agent.

## deny

⏱ 0:30 · Key: a deny rule narrows; it doesn't close.
In Claude Code, deny rules: commands the agent can't run. In managed-settings.json, neither the agent nor the user can remove them.
[click] git push --force origin main matches and doesn't run.
[click] The same push with -C dot in the middle does. The rule compares the text, not what it does; git commit -n gets past it too. The documentation says so: it isn't a security boundary. This narrows; it isn't a boundary. The boundary depends on the operation: restricted credentials, repo rules enforced by the server, a file and network sandbox, or a trusted broker. Required CI doesn't stop a push with other credentials or an exfiltration. OWASP calls it Excessive Agency.

## hooks

⏱ 0:25 · Key: a hook intercepts; it isn't necessarily deterministic or blocking.
Hooks are interception points: at session start, on prompt submit, before and after each tool, on stop, on subagent stop and on compaction.
[click] They're families: not every agent has every event.
[click] A hook can run a script, ask a model, log, warn or deny. Whether it's soft or hard depends on what it does and whether the host enforces its result.

## agent-hook

⏱ 0:25
A Claude Code PreToolUse: it checks whether the agent runs the tests through a pipe without pipefail. If so it exits with code 2, the command doesn't run and the agent reads the reason. Code 2 is Claude Code's convention for blocking; don't generalise it to other agents. And it's a teaching example: it reads the text, doesn't prove pipefail is on and doesn't cover other wrappers. The robust version is a trusted executor that runs the tests, captures the exit code and binds it to the candidate.

## agent-console

⏱ 0:20
Real output. With a pipe, the exit code is tail's: the agent sees zero and says everything passes.
[click] With pipefail, the tests give the code, and the hook lets it through.

## stop-console

⏱ 0:30 · Key: finishing isn't accepting.
A Stop hook: it runs when the agent is about to call the work finished. It runs dotnet test; if it fails it exits with 2 and the agent keeps working. Real output with the sample project's failing tests.
[click] And the important line: if it's already working because of this hook, Claude Code tells it with stop_hook_active. Without checking that, a test that can't pass leaves the agent in a loop. So the second time round it lets it stop, even if still red. The agent can finish without success; what it can't do is get the delivery accepted, because CI decides that by running the tests. That loop is the first hint of what's coming in two sheets.

## safe-outputs

⏱ 0:35 · Key: the agent proposes, someone else with permissions executes · Limit: valid JSON isn't an authorised operation.
The mediation pattern. The agent proposes an action. A trusted component validates identity, scope, arguments, policy, workflow state, authorisation and evidence. Only then does a privileged executor carry it out.
[click] A concrete example: Safe Outputs in GitHub Agentic Workflows. The agent asks to create an issue; it never gets write permissions on GitHub. The host validates and creates it.
[click] The pieces: output schemas, tool brokers, protected paths, policy decision point and policy enforcement point, and failing closed.
[click] The model can match a schema and ask for something unacceptable. You need both: structure and authorisation.

## inv-autonomy-1

⏱ 0:25 · Key: the other question is whether it stops.
Bounded autonomy. The problem isn't only whether the agent writes good code; it's whether it stops. Iterations, retries, a correction budget, tokens.
[click] Money, deadlines, concurrency and rate limiting.
[click] Resource quotas, circuit breakers and loop detection.

## inv-autonomy-2

⏱ 0:20
No-progress detection, idempotency, deduplication, admission control.
[click] State machine, durable checkpoints, dead-letter queues.
[click] Kill switch, credential revocation and verified cleanup.

## runaway

⏱ 0:35 · Key: the host enforces the budget · Limit: the JSON names are examples, not Lighthouse's.
A scenario we've lived through running agent workflows. Verification fails, an issue is opened, the issue triggers another workflow, that workflow fails and opens another issue. It burns tokens and resources without making progress.
[click] The fix isn't a better prompt or a stronger model. It's limits: corrections, duration, cost, concurrency. The field names are examples.
[click] Idempotent creation, deduplication, a finite budget, explicit transitions, a circuit breaker, a cost limit and escalation.
[click] And the host enforces the budget. Asking the agent not to overspend is guidance.

## human

⏱ 0:25 · Key: the person is another control, not a guarantee · Next: guard the guardrails.
Human authority: in the loop, on the loop, approvals, risk acceptance, four eyes, emergency intervention.
[click] A human gate can be required without being deterministic.
[click] Approving isn't being right: defects slip through and people approve by habit.
[click] And attention is finite. Automate what can be formalised and keep people for authority, accountability and interpretation.

## who-guards

⏱ 0:10 · Key: the most important question of the talk.
▶ And now the question that matters most: what stops the agent from changing what verifies its work?

## tamper

⏱ 0:45 · Key: the agent optimises the signal, not the requirement · Limit: illustrative example.
The negative authorisation test from earlier is red. The task says: make all tests pass.
[click] The agent changes Forbidden to OK.
[click] Build green, tests green. And the security requirement, broken.
[click] It didn't cheat out of malice: it optimised the acceptance signal instead of the requirement. That's what we trained it for.

## tamper-more

⏱ 0:35 · Key: we have to guard what decides whether something is acceptable.
More ways: turning off warnings as errors, setting the rule to none, a pragma.
[click] Deleting a test, skipping it, lowering coverage, removing the scan, changing the workflow or the verification script, faking a green or reusing old evidence. Green means nothing if the candidate controls its own acceptance criteria.
[click] When agents write the software, we also have to guard what decides whether it's acceptable.

## gaming

⏱ 0:30 · Key: every trick has its countermeasure.
What stops each one [confirm which ones we've actually seen].
[click] The pragma: a CI check that demands a reason, and a code owner who reads it, because any reason passes too. The script is in the talk's repo.
[click] The Skip: required code-owner review on the tests folder. CODEOWNERS alone isn't enough.
[click] Changing the assert: protected tests and a person reviewing that diff.
[click] And hiding the exit code: the hook from earlier narrows it, but it compares text; what closes it is CI running the tests itself. Every false positive teaches everyone, agent included, to get around the barrier: few barriers, and accurate ones.

## inv-meta-1

⏱ 0:30 · Key: a separate family, one that protects verification.
Meta-guardrails. They aren't tests or scans: they protect the system that verifies. Immutable policy, protected tests, protected analyzer configuration, suppression control.
[click] Protected MSBuild properties and workflows, a trusted verification environment and independent execution.
[click] Negative tests of the guardrail, which means proving the rule rejects something; checking analyzers are active; and making sure a missing check doesn't count as success.

## inv-meta-2

⏱ 0:25
Evidence: intact, fresh, bound to the commit, the artefact and the review.
[click] Tamper-evident audit, configuration provenance, scoped exceptions that expire.
[click] Compensating controls and guardrail regression: an upgrade must not weaken them without anyone noticing.

## trusted-arch

⏱ 0:40 · Key: the candidate doesn't decide its own acceptance · Limit: tests can change, with authorised review.
Verification you can trust. An authorised requirement.
[click] An agent implements it.
[click] A candidate revision comes out.
[click] A trusted environment verifies it, with protected configuration, approved tests, static analysis, security and independent review.
[click] The evidence is bound to that exact revision.
[click] And a different authority decides whether to integrate.
[click] This doesn't mean tests never change. It means changing the acceptance criteria is a sensitive change, with authorised review, not an implementation detail.

## lighthouse

⏱ 0:35 · Key: a concrete reference · Limit: documented isn't enabled in every repo.
Lighthouse, again. In .NET: LH1001, LH1002, checking analyzers are active, nullable, warnings as errors, formatting, pinned versions, NuGet Audit, HTTP and architecture tests. And invalid compiler fixtures: projects we deliberately compile wrong to check the analyzer rejects them. That's testing the guardrail.
[click] And bounded unattended delivery: separate authorisation for running and for merging, a correction budget, different models to implement and review, protected verification files, reviews bound and expired, structured output validated on the host, RED/GREEN evidence on hotfixes.
[click] Honestly: it's documented and installable; it's not enabled or proven in every repo that adopts it. And some things, like forbidding controllers, are recommendations, not implemented rules.

## maturity

⏱ 0:45 · Key: having the barrier doesn't prove it works · Next: the whole road.
Four states that come from our propose-code-security-guardrails skill.
[click] Proposed: we decided to put a barrier.
[click] Configured: the barrier is in place. An installed analyzer isn't necessarily active.
[click] Executed: there's evidence it runs. An active analyzer doesn't necessarily fail the build.
[click] Enforced: if it fails, it blocks. A failing build doesn't necessarily block the merge, and a required check isn't necessarily protected.
[click] And the question that separates what we believe from what we know: have we deliberately proved it rejects a violation?

## inv-runtime

⏱ 0:30 · Key: observing isn't controlling.
Delivery doesn't end at the merge. Traces with OpenTelemetry, logs, agent traces, tool audit, model version.
[click] Costs, resources, SLOs, error budgets, anomalies.
[click] Runtime authorisation, admission policies, containment, rollback and evidence retention.
[click] A trace tells what happened and a metric describes a state. A guardrail decides. A deterministic threshold or a probabilistic anomaly detector can trigger a hard no: evaluation and enforcement, again, kept apart.

## layers

⏱ 0:30 · Key: defence in depth · Limit: it's our synthesis, not a published taxonomy.
The whole road: product and intent, context, the agent's harness, software engineering, independent verification, delivery and runtime governance.
[click] And what cuts across: identity, authority, observability, evidence, audit, policy integrity and human accountability. It isn't a linear pipeline: there are controls before, during and after.

## black-spot

⏱ 0:15
▶ The same bend, off the road again.
[click] ▶ And that's where they put the barrier. They call it a black spot: where people keep going off.

## black-spot-criteria

⏱ 0:35 · Key: barrier where the accident repeats · Limit: not everything should or can be hard.
On the road they don't put barriers everywhere. They look at severity, frequency, exposure, consequences and cost. We do the same, plus false positives, friction, maintenance and whether it can be formalised.
[click] When the agent breaks a convention again and again, can it be executable? When it writes insecure code, which negative test or analyzer stops it? When it loops, which limit is missing? When the result can be tampered with, protect verification.
[click] And the nuance: not every preference should be mandatory, not every requirement can be formalised and not everything formalisable deserves enforcing.

## process

⏱ 0:20 · Key: hardening is a step in the flow, not a separate project.
The practical part. If the same review comment comes up twice, it becomes a test or an analyzer. Every new rule in AGENTS.md comes with the question of whether it can be checked. If the agent skips a step in a prompt, that step moves into a script. If it says "done" with red tests, a Stop hook. And if a pragma or a Skip shows up, a reason and a person.

## takeaway

⏱ 0:30 · Key: the line from the first version, with a nuance.
I wrote this line for the first version of the talk, and I stand by it.
[click] With a nuance: some shouldn't be hard, because they're preferences; and others can't be, because they can't be formalised.
[click] So the precise version: if a rule matters enough and can be formalised, make it executable. Where to start? With the review comment you've written most often.

## principles

⏱ 0:25
Eight principles. Guide what needs judgement; enforce what can be formalised.
[click] Verify independently; bound the agent's authority.
[click] Protect what verifies; demand evidence, not claims.
[click] Escalate uncertainty that can't be resolved, and turn repeated failures into executable guardrails.

## closing-thesis

⏱ 0:20
Soft guardrails shape the agent's behaviour.
[click] Hard ones bound its authority.
[click] Independent verification provides the evidence.
[click] We're not after maximum restriction. We're after useful, reliable autonomy within acceptable bounds.

## references

⏱ 0:10
The references, and the catalog with every guardrail in the talk, its examples and its limits, in the repo.

## contact

⏱ 0:15
▶ Thank you. One question for the Q&A: what's your next black spot?

---

## To confirm

- `title`: since when we've worked with agents and which part of the code they write (without naming a project or client).
- `title`: if Andoni comes, how we split it (the notes are written for one voice).
- `soft-practice`: how many warnings a real build has, or drop the sentence.
- `nullable`: whether we've seen an agent use `!` to get past the build.
- `migrations`: whether we've seen an agent forget a migration.
- `gaming`: which of the four tricks we've actually seen.
- `five-levels`: capture the real LH1001 message if we want to show it; it isn't on screen now.
- `references`: the catalog URL only works once this branch is on `main`.
