# Speaker notes

40 minutes of talk and 5 minutes of questions. Each [click] matches a reveal.

## event-cover
⏱ 0:40 · Open with the roundtable question. What guardrails does your repo already have? Ask people to think of their last failed build, PR comment or missing approval. We will see what each protects when a coding agent writes the change.

## sponsors
⏱ 0:30 · Thank NetCoreConf and its sponsors. Advance to the car scene to start the drive.

## title
⏱ 0:50 · With the car parked: “More people are building software with AI without prior training or engineering practices. That’s what we call vibe coding.” Press M: “Describe what you want to the agent, and in minutes you have something that seems to work.” Keep talking as the caption comes up and the car continues down the same road.

## three-roads
⏱ 2:00 · “Then comes the first serious change. Without tests or review, it’s easy to break what already worked and find out too late.” Let the lorry appear and the car go over the edge. Pause. “Let’s take that same bend with something to show us where to go.”
[click] On the second pass there is paint and a sign. We now know where we should go. The line can still be crossed. An instruction changes what an agent tends to do and the outcome can vary.
[click] Third pass. The car drifts again and the steel keeps it on the road. The barrier also guides by imposing a physical limit. It works on the side and stretch where we installed it. Software controls have a place where they act too.

## definition
⏱ 0:30 · Return to what we just saw. The team decides which changes are within acceptable boundaries. A guardrail can steer the agent towards them or intervene when a change leaves those bounds.

## two-kinds
⏱ 1:00 · Ask for one example on each side. A naming convention shows where to go. A remote service that refuses an operation has a different effect.
[click] The same rule can warn or error depending on where and how we run it. That gives the team a way to turn up enforcement over time.

## axes
⏱ 1:30 · Move from open judgment towards an explicit rule. For each row, ask how the verdict is reached and what the workflow does with it.
[click] Start with the model. It can suggest a change, or the workflow can stop if the model asks. The model's judgment can vary. The workflow stops the change.
[click] A person can suggest a change too. Another workflow can require their approval for the merge.
[click] End on a rule written explicitly. A Roslyn warning lets the build continue. An error fails the build. If that build is required, the change cannot merge.
[click] A model's verdict can block the workflow. A deterministic rule can simply warn. Choose a way to evaluate the rule and decide what happens with the result.

## written
⏱ 2:00 · Read AGENTS.md: persistence stays in infrastructure. A skill can explain the procedure and an ADR can explain the reasons.
[click] Point to the EF Core import and the context in OrdersController. The code violates the team’s rule.
[click] The build passes. The compiler has the references it needs. This output only certifies that it compiled.
[click] Lesson: when a rule matters enough, write the check and decide where it should block.

## confession
⏱ 1:40 · “I always hated being told how to code. After five, ten or fifteen years you have habits of your own, and other people’s annoy you. Don’t I know how to code? Once an agent started writing code, I saw what those rules were for. They put it in a lane. An agent doesn’t get offended when the build fails. It can read the message and fix it. The rules help me too. I always forget the commit message format.” Lesson: a specific error points at something you can fix.

## dotnet-kit
⏱ 2:30 · Directory.Build.props enables nullable checking, treats warnings as errors, sets the analysis level and enforces code style in the build. It applies across the solution.
[click] Put the rules in .editorconfig: file-scoped namespaces, namespace matches folder, and interface names start with I. Severity determines which diagnostics fail.
[click] BannedSymbols.txt bans DateTime.Now. The message recommends TimeProvider and gives the agent a specific replacement.
[click] For team rules, register a Roslyn analyzer and set the diagnostic ID in .editorconfig. We’ll see CQS001 at work.
[click] To check layer dependencies, have NetArchTest inspect the assembly. The test itself has to run.
[click] Directory.Packages.props centralizes package versions. global.json pins the SDK with roll-forward disabled.
[click] Husky formats staged files and commitlint checks the message. CI repeats the message check across the PR.
[click] Run build, tests and dotnet format --verify-no-changes in CI. Require the Guardrails check on the branch.
[click] Read the SDK version and effective MSBuild properties. Lesson: verify the configuration the project actually inherits.

## warnings-as-errors
⏱ 2:20 · On a greenfield project, Sonar warned in CI and fixing the findings meant rework. We decided to act when warnings appeared. We brought the applicable rules forward into the build: add the SonarAnalyzer.CSharp package, choose diagnostic severities and require a passing build. The server still runs its own checks.
[click] Point to what the agent wrote: label can be null and the code dereferences it.
[click] With TreatWarningsAsErrors=false, CS8602 appears and the command exits 0.
[click] With the setting enabled, the same source line and CS8602 now produce exit 1. The exit code changes the consequence.
[click] Start one project at a time or promote one rule at a time. WarningsNotAsErrors preserves the warning during a temporary exception with an owner and an expiry. Lesson: give the agent a file, line and diagnostic.

## in-build
⏱ 4:00 · A team convention said handlers must be internal and sealed. CQS001 brings that convention from the wiki and .editorconfig into a DiagnosticAnalyzer the compiler runs.
[click] Walk the check. It looks up the ICommandHandler symbol and compares the interface’s original definition. It checks visibility and sealing. The public handler fails the rule, and .editorconfig makes CQS001 an error.
[click] Read the output: file, line, ID and handler name. The fix is internal sealed. Ask which rule in their wiki they could express in this way.
[click] MOD001–MOD005 represent the same family of checks: implementation boundaries, entity visibility and controller placement. Lesson: give the convention a diagnostic and an actionable correction.

## as-test
⏱ 2:45 · Return to the controller. The green build did not check this rule. NetArchTest inspects the API assembly, narrows the namespace and finds EF Core dependencies.
[click] xUnit returns the offending type. The corrected copy moves persistence out and the test passes. Ask where that test is required.
[click] Use architecture tests for boundaries, integration tests for behavior and mutation testing to evaluate the tests. Lesson: a test protects merge when passing it is required.

## msbuild
⏱ 2:15 · Orders tries to reference Billing.Infrastructure. Show the project edge and the target that compares module prefixes before resolving references.
[click] Read the rejection from MSBuild. It names both the module adding the dependency and the implementation it must avoid.
[click] Send the agent towards a permitted contract. Lesson: protect project edges in the build and type dependencies in the architecture test.

## commit-ci
⏱ 3:30 · Conventional Commits was the rule I always forgot. “orders” does not say what kind of change the commit makes.
[click] Read both hooks. Pre-commit uses lint-staged to pass staged paths to dotnet format. Commit-msg gives commitlint the message file.
[click] Formatting finishes in both runs. Commitlint rejects “orders” for empty type and subject, and accepts “feat: add order handler”.
[click] Run commitlint in CI across the PR commits too. Lesson: the agent can fix its message immediately and the server can require the same result.

## required-check
⏱ 5:00 · The guide said to use tokens. Show the raw color alongside the version using tokens.surface. The skill gives the agent context and a command.
[click] Read the failure’s file and line. Fix the color, rerun the same command and check exit 0. Token lesson: an executable document rule can point at exactly what needs fixing.
[click] Move to OpenSpec. The delta adds a validation requirement without a scenario. Show the fix with WHEN and THEN.
[click] Show the failed check, the scenario diagnostic and the green check after correction. OpenSpec lesson: it validates the change document. Tests validate the behavior.
[click] The design script began as a document. The analyzers began as .editorconfig conventions. CI runs both commands and branch protection requires the result. Lesson: choose where a rule expressed in prose becomes mandatory.

## hook
⏱ 3:00 · The agent proposes a tool call. PreToolUse lets the host intercept it. We want the test runner’s exit status to reach the workflow.
[click] Show the capture from feeding the call to the hook. In this integration, exit 2 denies the selected pattern. The message tells the agent why the pipe can misreport the test result.
[click] The filter covers that pattern. For verification, have a trusted runner execute the tests directly. Lesson: protect the verdict as well as the code.

## evidence
⏱ 2:00 · Three questions. Scope what the agent can do using its sandbox and permissions. Verify the exact commit from a trusted runner and protect the workflow and tests. Verify which artifact reaches production and when rollout can proceed or be reversed. Lesson: the run can end and the work still needs acceptance. The catalog covers scope, release controls and exceptions.

## contact
⏱ 2:00 · Let the car reach the overlook. Ask where people would put the next barrier. Pick a recurring failure, how to detect it and where it should block. Point to the catalog and its runnable examples. At 40:00, leave the question and QR up for five minutes of Q&A.
