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

## editorconfig
⏱ 1:30 · We’ve made a decision about a possible null. Would you also stop the build over braces around a namespace?
[click] We saw what Directory.Build.props does with warnings. Now let’s pick a C# convention, decide where package versions belong and check a project reference.
[click] In .editorconfig we choose file-scoped namespaces and set IDE0161 to warning. Our shared props enable EnforceCodeStyleInBuild and TreatWarningsAsErrors. What happens to these braces?
[click] The build returns error IDE0161 on line one of OrderStyle.cs. That’s the warning we just chose, promoted by the build policy we saw a moment ago.
[click] The agent can remove the namespace braces, end the declaration with a semicolon and rebuild. Now look at a convention in the test project.

## central-version
⏱ 1:00 · We picked one version of xUnit in Directory.Packages.props and enabled ManagePackageVersionsCentrally. The agent added the exact same version to the test project. Will it build?
[click] NuGet stops the build during restore with NU1008. The versions match. The problem is that the project now declares the version locally as well.
[click] The agent removes Version from the local reference. The project still uses xUnit and gets the version from the central file. Running the same dotnet build again succeeds.

## module-reference
⏱ 1:00 · Look at what Orders.Api references. This target collects project references outside the Orders.* project family. The agent added Billing.Infrastructure. Does the code have to use a single Billing type for the build to fail?
[click] The reference alone is enough. MSBuild runs the target before resolving project references. Its Error task names both Orders and Billing.Infrastructure.
[click] In this demo the reference is unused. The agent can remove it from Orders.Api.csproj and rebuild. If it needed billing data, it would have to find out how the team allows that access. What if your team already uses a static analyzer?

## sonar-in-build
⏱ 1:00 · This is where you can tell your Sonar story. Teams using another analyzer will recognize the situation. The global reference loads SonarAnalyzer.CSharp into Roslyn at build time. Look at app.Run().
[click] S6966 points to the call and asks for the async alternative. With our configuration the build fails.
[click] The agent can use await app.RunAsync() and rebuild. What happens when our team has its own convention?

## in-build
⏱ 1:15 · In Lighthouse, command handlers must be internal sealed. Show the public declaration and let someone spot what’s missing.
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

## roadmap
⏱ 3:00 · Back to the invoices. Where could we have caught that 403? Start with product. The spec says who can see each invoice. A skill shows the agent where to read it and how to propose a change. We can require the person responsible for scope to approve a change before the new spec merges.
[click] In the backlog, the template asks, “What happens if I try to open another customer’s invoice?” We can require everyone to fill in acceptance criteria and give one role permission to move work to Ready. Checking for text is easy. Deciding whether the criterion is any good takes a review. That can be part of our Definition of Ready.
[click] Where does the agent look for the architecture? If we use arc42, the architecture docs contain the module view and ADRs record individual decisions. The repo instructions can point to both. If Orders must go through Billing’s contracts, we already know how to test that boundary.
[click] Context. What are we changing? Give the agent the ticket number and ask it to read the acceptance criterion. It follows the repo instructions. In this refactor, customers must still see only their own invoices.
[click] Development. Skills and task-specific instructions are part of the context too. They capture our architecture and design decisions and our coding standards. When we write the query, which layer does it belong in?
[click] Tooling. Remember tail? The hook blocked that command and explained why. The agent corrected the call. We can also cap retries so the agent stops if it keeps hitting the same error.
[click] Build and test. A warning can leave the build green. With warnings as errors, that same diagnostic stops it. If the architecture test fails, move the query and try again.
[click] Commits. In the demo we use Husky to install Git hooks. You can also configure them directly. pre-commit checks formatting and commit-msg checks the message. If it rejects “orders”, fix the message and retry the commit.
[click] Open the pull request. CI runs the checks again. Merging requires green checks and, if the access test changes, approval from the person responsible for that rule. That brings us back to the 403.
[click] After the merge come the deployment gates. In staging, a smoke test checks that the API responds to a basic request. If it fails, we stop there. If it passes, there’s a second gate in this example. Who approves the production deployment?
[click] With live traffic, an alert tells us errors are rising. If the rollout is configured to stop at that threshold, the next group of users waits. The incident might give us a regression test or a maintenance task. Advance to the lookout.

## contact
⏱ 1:00 · “Think of the last time an agent gave you a change that looked right. What would have helped you catch it? Would a warning have been enough, or should something have stopped?” Give the room a moment, then ask the question on screen. The QR code opens the catalogue. Leave the lookout up for the five minutes of Q&A.
