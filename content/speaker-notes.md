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

## guidance
⏱ 3:20 · Walk through the examples. Where would you put a repository rule, what does a skill add, and why keep an ADR near a working example? A skill can provide a procedure, commands, and examples. The agent still interprets when to apply them. The design system's executable validator can be invoked separately.
[click] Move to product intent. “Cancel an order” leaves open a decision that changes the behavior. A specification says when to allow it. An acceptance example makes it concrete. A test can exercise it. Show why scoped context and an existing example help an agent find the right answer. OpenSpec and product knowledge as code can keep that material reviewable.

## written
⏱ 2:00 · Read the AGENTS.md rule. If the agent understands “keep persistence in infrastructure,” it will keep the controller apart from EF Core. Give the room a moment to think about what a normal build actually checks.
[click] Point to OrdersDbContext and the EF Core import. Both are legal when the relevant references are present. The violation is against an architecture chosen by the team.
[click] Ask what a check would need to observe to detect it. Keep this example in mind while we look at separate ways of enforcing a rule.

## soft-to-hard
⏱ 0:40 · If keeping EF Core out of the controller matters, turn that rule into a check that can fail. Decide where it has to pass and who can change the check. We will return to verdicts with the trusted runner. Now look at the test.

## as-test
⏱ 3:20 · Read the test. It starts with the API assembly, narrows the scope to the controller namespace, and looks for dependencies on EF Core. NetArchTest and ArchUnitNET let us express more rules for layers, namespaces and dependencies.
[click] Connect the output to the previous snippet. xUnit names OrdersController as the offender. We captured the output from the sample solution. If you move persistence to the appropriate layer, run the same assertion again. The test can detect the coupling it was built to find.
[click] Follow the result to its effect. A failed test only protects merge when the integration workflow requires it to pass.

## in-build
⏱ 3:15 · In the PDF, CA1848 stays a warning and MOD002 is an error. Here we demonstrate the same severity change using a simple rule you can read. BannedSymbols.txt lists DateTime.Now and suggests TimeProvider. Explain why an injectable clock is useful in tests. The warning setting is illustrative.
[click] Switch to error and point out RS0030 in the real output. The Roslyn analyzer checks the C# symbol and severity makes the build fail. Ask which projects the .editorconfig applies to. Local compilation is fast feedback. A required build protects integration.
[click] Mention nullable and CS8602, TreatWarningsAsErrors, and DiagnosticAnalyzer if the available tools do not express your convention. Promote the rule you care about and decide what to do with suppressions.

## msbuild
⏱ 2:20 · Switch enforcement surfaces. A reference can be architecturally forbidden before anything analyzes code using it. In this example Orders.Api references Billing.Infrastructure.
[click] Read the captured output from Directory.Build.targets. It inspects ProjectReference and raises an Error when the module prefix differs. A real module can expose contracts that you explicitly allow. This sample checks the declared reference you see on screen.
[click] Contrast this with NetArchTest. If you care about project edges, check the project graph. If you care which types a controller uses, inspect the dependencies on those types. You can apply both.

## checks
⏱ 2:05 · Read the left column and let the room pick the surface before showing the tools. The compiler does not know when to allow cancellation. A domain test expresses the invariant. An integration test with Testcontainers checks behavior with persistence. Stryker.NET asks how the suite responds to deliberate mutations. When short on time, stay with the order example.

## commit-ci
⏱ 4:00 · Distinguish the local machine and the server. Husky can run dotnet format or commitlint and refuse this local commit. There are other clients and ways to generate commits. CI can run the same command against the merge candidate.
[click] Return to the design skill. It asks for tokens, gives examples and suggests a procedure. The part we can check is where raw colors may appear. The PDF tells how a design guide became a script. The exit status is how that script feeds the workflow.
[click] Follow the outcome to GitHub. Running the check gives feedback. Requiring it changes the effect of a failure on the branch. Apply that to OpenSpec validation where there is a machine-readable rule, and require owners’ review where judgment is needed. Identify who can change the checks or grant exceptions.

## delivery
⏱ 3:00 · Start at restore. A lockfile records the expected resolution with locked restore, and NuGet Audit reports known vulnerabilities. An SBOM describes components. A signature provides something to verify about the artifact’s identity and integrity. Say where the deployment decision is made. At runtime, a canary, an error threshold and rollback can limit the impact of what escaped.
[click] Ask the room to classify an SBOM. Producing it provides evidence. A policy rejecting a package or image is a separate operation. Apply the same reasoning to OpenTelemetry alerts and a configured rollback.

## hook
⏱ 3:00 · Trace a tool call. The agent proposes an action, the host receives it, and the configured hook runs at that point. Event and return formats depend on the platform.
[click] We captured the output by feeding the script the input PreToolUse receives. The hook rejects the pattern shown so the agent does not confuse the two commands’ exit statuses. Exit 2 refers to this Claude Code integration. Pattern matching only covers the patterns it recognizes.
[click] Connect back to xUnit. To accept a change, have the trusted executor run dotnet test directly, capture the result and attach it to the commit it actually verified.

## authority
⏱ 2:00 · Trace the boundaries. The sandbox governs what the process can read, write and reach. Credentials and the service govern which remote actions are accepted. Approvals and budgets decide how far the agent can get and how often it can try. Give the example of an identity that can propose a change while integration requires authorization outside the run. A CI check protects the transition it is required for.

## evidence
⏱ 2:00 · A Stop hook can ask for more work after a failing test. A retry limit lets the run end in failure. Stopping and accepting are separate decisions.
[click] Imagine the tests change with the code. Sometimes fixing a test is legitimate. Trustworthy evidence requires reviewing that change, securing the verification workflow and running against the integration candidate.
[click] Bind the review and check to that commit. If the candidate changes, verify again. Apply the same binding to the release artifact at deploy time.

## takeaway
⏱ 0:40 · Return to the bend and the dangerous stretch of road. What failure keeps recurring in your repo?
[click] Say how to detect it, who should be allowed through and which result should block. Some rules stay as guidance. Some need a person to judge the result.

## contact
⏱ 1:20 · Close at the overlook. From 40:00, leave the question visible for five minutes of Q&A. Return to the matrix or build and testing map for examples if needed.
