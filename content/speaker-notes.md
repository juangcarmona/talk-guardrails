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
[click] An agent can read the same diff twice and disagree with itself. Say it flags a suspicious query. One workflow posts a comment and we carry on. Another holds the PR for review as soon as it gets that verdict. Who made the judgment? Who stopped the merge?
[click] A reviewer brings their own judgment to the change. CODEOWNERS can request a review. If the branch requires that person’s approval, the PR waits. The same goes for QA signing off on a release.
[click] With the same code and settings, the compiler flags the same possible null. CS8602 can warn me every time and let me build every time. Change the severity and that diagnostic stops the build. Kerman gave me another example. A script checks the paths in the diff. If someone touches the invoice access test, it can post a warning or require its owner to review the change before merge. The script recognises the file. What changed inside it? Hold that question for slide 21. “Do good engineering, add AI.” If we shipped a ZIP by hand on Friday and had no tests, an agent can get that ZIP ready faster. How do we know what’s in it?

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
[click] We turn on TreatWarningsAsErrors in Directory.Build.props and build again. Same line, same CS8602. The first run exits with 0. The second exits with 1. Now the agent can check whether the method accepts null, fix the code to match that contract and rebuild. Before we make a rule mandatory, how much time will it add to each build? How often would it stop us over something we’d accept in review? If a warning can stop the build, what do we want to count as a warning in this project?

## conventions
⏱ 0:15 · We’ve decided what happens when we get a warning. Which conventions can we enforce?
[click] Let’s start with .editorconfig. This is where we choose the rules and their severity. Let’s look at an example.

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
⏱ 1:00 · The RunAsync rule was already written for us. What if I want the build to understand a decision we made ourselves? In a framework I’m trying out at home, handlers stay inside their module. I don’t want another project to use them directly or anyone to subclass them.
[click] Look at SubmitOrderHandler. This is perfectly valid C#. In our analyzer, Roslyn gives us the type and its interfaces. The first line picks out classes that implement a handler interface. The second lets them through if they’re internal and sealed. This one is public, so the analyzer flags its declaration.
[click] There’s LH1001. We wrote that diagnostic ID and message ourselves. The agent gets the type name, the file and the two modifiers it needs.
[click] It changes the declaration, reruns dotnet build and it passes. The same analyzer has another rule. Catalog can reference Billing.Contracts, but going straight to Billing triggers LH1002. How would we know those two rules still worked if the analyzer stopped loading tomorrow?

## lighthouse-rehearsal
⏱ 1:15 · On the last slide we fixed the handler. Here we leave it public on purpose. Look at the second line. Catalog references Billing directly, bypassing Billing.Contracts. Our analyzer should catch both. Before we build, which two errors do we expect?
[click] LH1001 points to the handler: it needs to be internal sealed. LH1002 flags the reference: modules must go through contracts to cross that boundary. The build exits with 1. If all we checked was that 1, even a missing semicolon would do.
[click] The verifier requires the build to fail and both diagnostics to appear. It found them, so the test passes. If LH1002 disappears tomorrow, the handler can still break the build and the test will go red. I’d ask the agent to find out why LH1002 stopped firing and rerun the test. Both defects belong in the test module.

## commit-ci
⏱ 3:00 · The handler builds, the analyzer works and the agent wants to commit the change. Who decides whether that commit can be created? Git gives us two places to intervene. This repo installs the hooks with Husky.
[click] The agent tries to commit with the message “orders”. First comes pre-commit. lint-staged selects the staged .cs files and dotnet format formats those files. Only SubmitOrderHandler.cs is staged here. COMPLETED means Git can move on to the message. If the task fails, the commit stops here.
[click] Same attempt. Git now passes commit-msg the path to the file containing “orders”. commitlint expects a message like “feat: add order handler”. What kind of change is “orders”? What did we do with orders? Both the type and the subject are missing. The hook exits with 1 and Git never creates the commit.
[click] The agent retries with “feat: add order handler”. The hooks run again, Git prints the hash and now we have a commit. Both hooks are hard guardrails for this local operation. When they run, a failure blocks the commit. Where would you enforce a rule for everyone at merge time? Let’s go to CI.

## required-check
⏱ 3:00 · The hook let us create the commit. Now we open a pull request. Look at the component background. It’s white, exactly as designed. What happens when design changes the surface colour? That hard-coded #ffffff stays white. That’s why the guide asks us to use the token.
[click] When we open or update the PR, the Guardrails job runs this script. It looks for hex colours in UI TS and TSX files outside the tokens directory. It flags OrderBadge.ts, line 1, and exits with 1. Ask the audience: with that check red, can we still merge?
[click] It depends on the target branch. To block merges into main, we make Guardrails a required status check in an active ruleset that covers main. The workflow runs the check. The ruleset gives the failure that consequence. Point to the red barrier while the diagnostic is still visible.
[click] The agent finds tokens.surface, imports it and uses it for the background. Today that token is also #ffffff. If design changes it tomorrow, the component will pick up the change. The same script exits with 0. Pushing the fix triggers CI again. If the rest of the job passes, this check clears.

## hook
⏱ 2:30 · We just made a green check a condition for merging. What if we’ve been trusting the wrong green for days? I remember an agent on one project adding “tail minus five” to see how the tests finished. Fair enough: it’s a long log and the summary is usually at the end. The command stayed there. I think we spent a week or more believing everything was passing.
[click] Look at the two numbers. The test failed and returned 1. What about tail? We asked it for five lines, it gave us five lines and returned 0. In Bash without pipefail, that last zero goes back to whoever ran the command. The text can say “Failed!” while the step stays green.
[click] Back to the request, before Bash starts. The harness passes the command to the PreToolUse hook. This hook recognizes the pattern and exits with 2. The harness blocks the call and gives the agent the reason. That 2 belongs to the hook. The tests haven’t run yet.
[click] The message suggests pipefail. The agent takes a simpler route and asks to run dotnet test directly against the solution we already built. Remember the controller from slide nine? Now the 1 comes from the tests and the output names the controller to investigate. Lead into the next slide: “Now we know where the result came from. If we see two passing tests tomorrow, what will that prove?”

## evidence
⏱ 3:30 · Suppose we ask the agent to refactor the invoice query. It can reorganize the code. Each customer should still have access to exactly the same invoices. The agent opens a PR.
[click] Point to the result: two tests ran, both passed. Who would approve this PR? Who wants to see the diff? Wait for a show of hands.
[click] Read the name: A cannot read B’s invoice. The test used to expect 403. The tenant check gets lost during the refactor and the endpoint returns 200. Suppose the agent sees the failure, assumes the test is out of date and changes the expected value to OK. A now gets B’s invoice, and that is exactly why the test passes. When did we authorize that change?
[click] Remember the path rule on slide 6? It flagged the very file where we just saw 403 turn into 200. Who is responsible for deciding which invoices each customer can see in your project? Assign this test file to that person in CODEOWNERS. When a PR changes the assertion, they get a review request. As long as that review is optional, the PR can merge without their approval.
[click] Now main requires their approval. Both tests are still green and the merge waits. The person responsible can ask, “We asked for a refactor. Who authorized a change to what a customer can read?” If the rule still stands, they ask for the access check and the original 403 assertion to be restored and the tests rerun.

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
