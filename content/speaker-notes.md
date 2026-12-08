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
⏱ 2:00 · Start with soft guardrails: they show us the way. Signs guide us, but we can still cross the line.
[click] Add hard guardrails: they keep us within bounds. The control prevents us continuing down the prohibited path.
[click] Compare both with a model's evaluation. It can suggest a change or ask to stop the workflow. In the latter case the workflow must enforce the stop; text from the model does not stop it on its own. Its evaluation is non-deterministic.
[click] Add human judgment: a reviewer's recommendation guides; mandatory approval conditions the merge.
[click] Add deterministic evaluation: the compiler or Roslyn can issue a warning that allows progress or an error that fails the local or CI build. Blocking and deterministic evaluation are different axes. The former yellow note referred to configuring the same diagnostic's severity; explain that orally here if useful.

## written
⏱ 3:00 · Reliability of soft guardrails. Read AGENTS.md: persistence stays in infrastructure. Give your own examples of instructions the agent did not follow.
[click] Point to the EF Core import and the context in OrdersController. The code violates the team’s rule.
[click] The build passes. The compiler has the references it needs. This output only certifies that it compiled.
[click] Ask the audience: “Has this happened to you?”. Leave room for examples and discussion. Then move straight to hard guardrails and rules in a .NET project. Keep the personal story about style rules as an oral aside.

## dotnet-kit
⏱ 1:45 · Directory.Build.props shares settings with projects beneath that directory. Nullable enables nullability analysis. TreatWarningsAsErrors fails compilation on warnings from the compiler and its analyzers. AnalysisLevel selects the SDK’s recommended rule set. EnforceCodeStyleInBuild enables supported style rules at build time. Tell the StyleCop story here if useful.
[click] Point to the four effective properties of Orders.Api. Lighthouse also enables NuGet audit, generates package lock files and exposes LighthouseModule to the analyzer with CompilerVisibleProperty.

## editorconfig
⏱ 1:45 · The file sets the convention and severity for each diagnostic. The example uses IDE0161 for file-scoped namespaces and IDE0130 to match namespaces to folders.
[click] The build fails at the first line of OrderStyle.cs. The IDE0161 message asks for a file-scoped namespace, written as namespace Orders.Api followed by a semicolon. IDE0130 is configured and this example triggers IDE0161.

## sonar-in-build
⏱ 2:30 · The global reference installs SonarAnalyzer.CSharp 10.38.0.16364 across the solution’s projects. Roslyn runs the analyzer as part of dotnet build locally and in CI. A compatible IDE can show diagnostics while editing.
[click] The example calls app.Run(). ASP.NET Core provides RunAsync, which the main program can await.
[click] Read S6966 with its file and line. The build returns exit code 1. Use severity = error or none in .editorconfig for each rule. Configure rule parameters in SonarLint.xml, passed as AdditionalFiles. WarningsNotAsErrors exempts a diagnostic from global promotion while its configured severity is warning. Record the owner and expiry of each exception. One project enabled these rules at the start. Confirm the wording “it stayed at A from the third PR” with Juan. The Sonar server calculates the A rating from its own analysis and metrics. The package checks rules during the build and helps keep those findings out.

## in-build
⏱ 3:00 · Introduce Lighthouse. In the example module, LighthouseModule activates the analyzer, which is referenced as an Analyzer. LH1002 checks assembly references and flags the Billing implementation even when no type is used. The project should depend on Billing.Contracts.
[click] Read both real diagnostics. LH1001 enforces the AGENTS.md convention that handlers must be internal sealed. LH1002 checks assembly references. Exposed types, reflection and runtime dependency injection are outside its scope. The rule against exposing domain entities is documented and still awaits automation.

## lighthouse-rehearsal
⏱ 1:00 · The .NET workflow runs verify:dotnet. The script builds a module deliberately written to violate both rules.
[click] The local run confirms that it rejected the build. The verifier requires a nonzero exit code and both IDs, so an unrelated failure is insufficient.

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
