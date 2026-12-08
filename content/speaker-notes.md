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
⏱ 1:15 · Who has this file in a repo without a single line of C#? Look at the CSS. Those two spaces come from the [*.css] section. A compatible editor can use that indentation as I type. Sections let us choose different conventions for different files.
[click] Now open a .cs file. This team prefers file-scoped namespaces. The C# analyzer understands these two settings and flags the braces with IDE0161. What will our build do?
[click] There’s the file and line. Our shared props enable EnforceCodeStyleInBuild so we check this rule during compilation, and TreatWarningsAsErrors so the warning stops the build.
[click] The agent can declare the namespace at the top, end it with a semicolon and remove the braces around the types. Then it can rebuild. Where does the team set package versions?

## central-version
⏱ 0:45 · Directory.Packages.props lets us set the xUnit version in one place for these projects. We’ve enabled central package management. The agent adds the same version to the test project. Will it build?
[click] NuGet stops restore with NU1008. Look at Version. We’ve declared the version twice.
[click] The agent keeps the reference to xUnit and removes the Version attribute from the project. We build again and it passes. Now let’s look at references between projects.

## module-reference
⏱ 1:20 · Follow the two arrows from Orders.Api. The first leads to its own infrastructure. The second is the shortcut that slipped into the project file. On slide 9 we looked for types that used EF Core. Here a reference to another module’s project is enough, even if the code never uses it.
[click] Let’s read the target with those names in mind. MSBuild runs it before resolving project references. It takes the part of Orders.Api before the first dot and puts it in _ArchModule: Orders. Then it goes through the referenced project names. Orders.Infrastructure starts with “Orders.” and satisfies the policy. Billing.Infrastructure goes into the _ArchIllegalRef list. If the list has any entries, the Error task stops the build.
[click] The diagnostic names the module and the rejected reference. I’d find this target harder to discover and maintain than a named architecture test. If someone renames a project, they also need to revisit the prefix convention.
[click] This reference is unused, so the agent can remove it. So far we’ve written the check ourselves. What rules already come with the analyzer your team uses?

## sonar-in-build
⏱ 0:55 · This is where your Sonar story fits. Other teams might use another analyzer. Here we bring it in as a shared package and the agent gets its diagnostics when it runs dotnet build. Look at app.Run().
[click] S6966 flags the call and asks for the async alternative. The build fails.
[click] The agent changes the call, awaits RunAsync and rebuilds. What happens when our team has its own convention?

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

## greenfield
⏱ 2:00 · If the repo starts on Monday, pick a boundary in the first change and provide one check everyone can run, including CI and the agent. Try it on a case that should fail.
[click] If the repo has been around for years, open the PR history. Which comment are you tired of writing? Keep the example, run a check in one module and see whether its message helps fix the code. Once you trust it, require it at the step you want to block.

## contact
⏱ 2:00 · As the car arrives at the lookout, leave the question and QR up. Take one example from the room if there is speaking time left. This stretch absorbs up to two minutes of slack. Start the five-minute Q&A at minute 40.
