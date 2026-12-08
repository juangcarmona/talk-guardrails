# Speaker notes

40 minutes of talk and 5 minutes of questions.

## event-cover
⏱ 0:40 · What guardrails does your repo already have? Think of the last pull request that got stuck. Keep that example in mind.

## sponsors
⏱ 0:30 · Thank NetCoreConf and the sponsors. Move on to the car.

## title
⏱ 0:50 · With the car parked: “I ask the agent for a change. Two minutes later I have a diff and a green build. What do I actually know about that change?” Press M. Let the car pull away into the bend.

## three-roads
⏱ 2:00 · Let the truck come through. Wait for the impact. “Let’s take that bend again. This time we’ll change the road.”
[click] Point out the edge line and the triangular sign with the tilted car. The Spanish P-30 warns of a shoulder drop on the right. A stop sign gives a perfectly clear instruction too. A driver can still go straight past it. Let the car fall.
[click] Same truck, same swerve. You can almost hear the scrape. The barrier shows where the lane ends and catches the car when it reaches the edge.

## definition
⏱ 0:40 · There is a boundary in a repo too: the changes the team will accept. An instruction helps you stay inside it. A safeguard can intervene when you cross it. Let’s name both.

## two-kinds
⏱ 2:50 · Soft guardrails. The paint and the sign give me enough information to steer back. Who has to react? The driver.
[click] Hard guardrails. When I reach the steel, the barrier intervenes. In software, name the operation: build, commit, merge or run a command.
[click] Reveal one row per click. Talk through the first example in each pair and leave the second on screen. Imagine an LLM reviewing a diff and flagging a suspicious query. One workflow posts a suggestion. Another interprets the same verdict and waits for review. The judgment may vary. The workflow applies the pause.
[click] A PR changes CI. CODEOWNERS identifies Platform as the team to ask. If the branch ruleset requires their approval, the merge waits for an authorized owner to approve.
[click] The compiler finds a possible null. A warning lets the build finish; an error fails it. Same evaluation, different consequence. “Do good engineering, add AI.” If we shipped a ZIP by hand on Friday and had no tests, an agent can get that ZIP ready faster. How do we know what’s in it?

## guidance
⏱ 2:00 · “Read issue #42.” At the start the model has the system prompt, my request and the history retained by the harness. Depending on the configuration, it may also receive repo instructions, tool descriptions and metadata such as the names and descriptions of discovered skills. So far it has the issue number.
[click] With access to the tracker, it can fetch the issue. The tracker returns “Reject empty orders” and that requirement enters the context. The same applies to code: it can open a file or query CodeGraph if connected and permitted. It can read a relevant ADR if one exists, the full instructions for a skill it selects, or the spec if the team uses spec-driven development and the task calls for it. Let’s look at one concrete repo instruction: keep EF Core out of the controller.

## written
⏱ 1:30 · We give the agent a rule. Then we keep talking, it opens files, it runs commands. As the context grows, it can lose track of that rule. At Plain we had a project built with spec-driven development. It was an early seed of what’s now our agent platform. One day I happened to take a look. The solution looked good: the projects, the folders, everything organized in vertical slices. Then I opened the files. One had several model classes bundled together. In another I found a mapping that took a shortcut. I’d missed all that looking at the folder tree. I had to put my developer hat on, and these days I spend less time wearing it. Here’s an example you’ll probably recognize. In this repo we’ve asked the agent to keep persistence in infrastructure.
[click] Look at what the controller takes in its constructor: OrdersDbContext. A few lines down it’s already querying orders. What do you think the build will say?
[click] It compiles. We knew which shortcut we wanted to avoid and we’d written the rule down. Next time it happens, how do we catch it without someone happening to open this controller?

## as-test
⏱ 3:00 · We just saw that the controller compiles. How can we catch the next shortcut as soon as someone runs the tests?
[click] I used NetArchTest for this architecture test. Look at the two middle lines. The first selects types in Orders.Api.Controllers. The second says none of them may depend on EF Core. That’s why we expect an empty list.
[click] We run dotnet test against that same build. What’s in the list? OrdersController. Now the agent knows which file to open.
[click] In blue you can see one possible next step for the agent. It opens Get in OrdersController, moves the query against db.Orders to infrastructure, then runs dotnet test with a fresh build. Before accepting the change, I’d check that the endpoint still returns the order when it exists and a 404 when it’s missing.

## dotnet-kit
⏱ 3:00 · Show of hands. Who has zero warnings? Who has more than a hundred? And who would have to open the log to find out? Give people a moment to raise their hands. If one more shows up tomorrow, how will you know?
[click] Look at the question mark in string?. I’ve told the compiler that label might be null, and on that same line I ask for its length. With nullable analysis enabled, it flags CS8602. Look at exit 0. If I asked the agent to leave the build green, it’s already green.
[click] We turn on TreatWarningsAsErrors in Directory.Build.props and build again. Same line, same CS8602. The first run exits with 0. The second exits with 1. Now the agent can check whether the method accepts null, fix the code to match that contract and rebuild. If a warning can stop the build, what do we want to count as a warning in this project?

## conventions
⏱ 0:15 · We’ve decided what happens when we get a warning. Which conventions can we enforce?
[click] Here are the four files. We just used the shared props for warnings. Let’s open .editorconfig.

## editorconfig
⏱ 1:15 · I used to hate EditorConfig. StyleCop too. Now I work on several projects at once, and I don’t want to have the same discussion in every PR. We write down the convention once and each tool knows which rule to check. Look at the two sections in this file: CSS at the top, C# below.
[click] Here we’re checking C#. The analyzer flags those braces with IDE0161. EnforceCodeStyleInBuild and TreatWarningsAsErrors turn that warning into a build error. For CSS indentation we could run a checker that reads .editorconfig in CI and have its command fail on differences. Each language needs a tool to run the check.
[click] The agent gets the file, line and rule. It can change the declaration and build again. What if we want projects to share a package version?

## central-version
⏱ 0:45 · If we update xUnit tomorrow, how many projects do we want to edit? We can have five test projects and choose the version in one place. Here we use Directory.Packages.props with central package management. The agent copies that same version into the project. Will it build?
[click] NU1008 stops restore. The two versions match. NuGet flags the Version attribute because the solution already has a place to set it.
[click] The project keeps its xUnit reference. Removing the local attribute gives it the version from Directory.Packages.props and the build passes. Now imagine a request from the business.

## module-reference
⏱ 1:15 · On the orders screen we need to show whether an order has been invoiced. Follow the blue path. Orders asks Billing over HTTP and Billing looks up the invoice. What shortcut might the agent take?
[click] Here’s the proposed implementation. To return the same yes or no, it imports Billing.Infrastructure, calls InvoiceStore directly and adds the project reference that call needs. The red cross marks that shortcut.
[click] On slide 9 we looked for types with a dependency. Here MSBuild inspects project references before compiling C#. The target takes Orders from Orders.Api and collects references outside the Orders.* project family in _ArchIllegalRef. Billing.Infrastructure ends up on that list and the Error task stops the build. A change to this naming convention can be easier to miss than a change to a named architecture test.
[click] If I just remove the reference, the call to InvoiceStore stops compiling. The agent still has to answer the question. It calls Billing.Api over HTTP, then removes the direct dependency. The target checks that boundary between projects. What if CI already checks some rules and we want the agent to run them before opening a PR?

## sonar-in-build
⏱ 1:15 · We started a project from scratch with coding agents. We defined the product, designed the architecture and started building. The first two or three PRs were pure scaffolding. As soon as we hooked CI up to SonarCloud, checks started failing. We were still building the skeleton and the project’s quality profile was already catching things.
[click] We wrote in the repo instructions and architecture decisions that changes had to meet the project’s Sonar rules. That gives the agent guidance. We also wanted it to discover violations before it opened a PR.
[click] We took our SonarCloud profile as the reference and brought the C# rules into the build. Here’s one rule in the demo. The package supplies the analyzer. In .editorconfig we set S6966 to warning. Look at app.Run().
[click] Right on the agent’s machine, dotnet build says “Await RunAsync instead” and exits with 1. That’s the TreatWarningsAsErrors setting you saw earlier.
[click] The agent can fix the call and check it straight away. What if the rule we care about only exists on our team?

## in-build
⏱ 1:00 · In Lighthouse, command handlers must be internal sealed. Show the public declaration and let someone spot what’s missing.
[click] LH1001 names the handler and asks for both modifiers. The team convention now has an executable implementation.
[click] Change the declaration and show the corrected build. The message gives the agent a precise edit and a command to rerun.

## lighthouse-rehearsal
⏱ 1:15 · Suppose the next package change stops loading our analyzer. If all the good code still compiles, how would we notice? Keep a deliberately invalid module.
[click] The module has two known faults. Building it must fail with LH1001 and LH1002. An unrelated error alone cannot satisfy the rehearsal.
[click] verify:dotnet is green because it observed the expected rejection. If the invalid build passes or a diagnostic is missing, verification fails. Check analyzer registration before editing the fixture.

## commit-ci
⏱ 3:00 · So far we’ve checked code. Git also has points where we can intervene. Husky installs the hooks in this demo. In pre-commit, lint-staged picks the staged .cs files and runs dotnet format on them. Point to COMPLETED in the accepted commit.
[click] At commit-msg, Git passes the message path to commitlint. “orders” has neither a type nor a subject in this convention. The hook exits 1 and this local commit is never created. This is the rule I kept forgetting.
[click] The agent fixes the message and Git creates the commit. Other clients can skip local hooks. CI can validate the commit range between the PR base and head. The branch can require that check.

## required-check
⏱ 3:00 · Back to the skill. The design calls for tokens. Look at the component background. This script checks hex literals in TS and TSX outside the tokens directory. An appropriate CSS analyzer could enforce a similar rule for stylesheets.
[click] OrderBadge.ts:1. There’s the #ffffff the guide asked us to avoid. The CI command exits 1.
[click] The agent replaces the literal with tokens.surface. Same command, exit 0. Give people time to read both states.
[click] To stop integration on that earlier failure, require Guardrails in the branch ruleset. We captured the script output. Making the check mandatory is a server-side team decision.

## hook
⏱ 2:30 · In the Git hook, Git was about to create a commit. Here the agent is about to call a tool. It proposes dotnet test with tail to shorten the log. Without pipefail the pipeline returns the status of tail.
[click] Before launching the shell, the host calls PreToolUse. This hook recognizes the pattern and exits 2. In this integration the host denies the call and returns the reason to the agent. The tests have not run yet.
[click] The agent can request dotnet test directly. To accept the PR, CI runs the tests against the candidate commit and captures its own result. The hook covers the text pattern shown.

## evidence
⏱ 3:30 · An invoice demo. Tenant A must not read tenant B’s invoice. The runner reports two passing tests. Give the room a moment. Would you approve the change?
[click] This variant removed the tenant check and changed the expected response from Forbidden to OK. Read the name of the test aloud. The runner checked exactly what the edited assertion said.
[click] One policy we can choose: require owner review for edits to these tests and the workflow that runs them. In the IDE I can inspect the diff. A supervised command can ask for approval. For an unattended software factory I scope permissions, cap retries and assign unresolved work to someone. CI verifies the commit and we ship the artifact from that run.

## greenfield
⏱ 2:00 · If the repo starts on Monday, pick a boundary in the first change and provide one check everyone can run, including CI and the agent. Try it on a case that should fail.
[click] If the repo has been around for years, open the PR history. Which comment are you tired of writing? Keep the example, run a check in one module and see whether its message helps fix the code. Once you trust it, require it at the step you want to block.

## contact
⏱ 2:00 · As the car arrives at the lookout, leave the question and QR up. Take one example from the room if there is speaking time left. This stretch absorbs up to two minutes of slack. Start the five-minute Q&A at minute 40.
