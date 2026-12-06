# Speaker notes

One `## id` section per sheet; `[click]` separates what I say at each step. ▶ marks scenes: they start on their own, stop on their last frame, and then I talk. The talk is given in Spanish and `speaker-notes.es.md` is the main copy; this is the English version of the same notes. The [bracketed] items are listed at the end of the Spanish file.

## title

▶ I press M for the coin and let the car pull away. I'm Juan, I work at Plain Concepts [and Andoni, if Andoni made it]. I work on a modular .NET monolith where a good share of the code is written by an agent [since when, and how much]. This talk is about one question: when you write a rule for the agent, who checks that it follows it?

## soft-code

A case [confirm it is real and which repo]. In the repo we have this rule written for the agent: controllers never touch the DbContext.
[click] The orders repository had no GetById. The agent needed to read an order and took the short way: straight to the DbContext from the controller. The code compiles and works.
[click] The build passed, the tests passed and someone approved the review. I ask the room: who should have stopped it? I leave it open and come back to it at CI.

## all-green

▶ This is how a rule that only exists in writing ends.

## definition

I call a guardrail anything that keeps a change within acceptable limits, whether a person or an agent makes it. On the road you're about to see, the car is the change, and more and more often the agent is at the wheel. With agents there are more changes, they come faster, and they come from someone without the caution of a person who has been on the project for two years.

## no-rails

▶ Gravel and nothing at the edge. The lorry comes and we go over.

## paint-scene

▶ The same lorry, now with a painted line. Paint warns, but if you get pushed, you leave the road.

## barrier-scene

▶ And with a barrier. We scrape it, sparks fly, and we stay on the road. Three endings for the same lorry.

## two-kinds

Naming them. I tell them apart by where the rule lives: in a file somebody reads, or in something that runs.
[click] Soft is written down. AGENTS.md, an ADR, a warning, the PR checklist. Whether it is followed depends on the reader paying attention, and that holds for a person and for an agent.
[click] Hard sits on the path the change takes. The compiler, a test, a hook, a required check on the branch. If the rule isn't met, the process stops and nobody has to notice.

## determinism

With agents this difference weighs more. Imagine asking for the same change ten times.
[click] With the rule in AGENTS.md, the agent gets it right almost every time. I made up the one that gets through for the slide; that's why it says "example". What you don't know is which attempt fails, and that's the one that reaches production.
[click] The architecture test stops the change all ten times, so none gets through. It doesn't care who wrote the code or how many times they try.

## evidence

This has been measured. A study this year ran 1,650 Claude Code sessions with a trivial instruction in CLAUDE.md, which is Claude Code's AGENTS.md: put an annotation at the start of every function. The more functions the agent writes in the session, the less it follows it: 5.6% lower odds for each one. The effect isn't linear and the author found it in post-hoc analysis, so I take it as a signal. In the study, file size, rule position, conflicts between rules and project architecture had no measurable effect: writing a better AGENTS.md doesn't fix this.
[click] The second one is from Thinking Machines. They sent the same prompt a thousand times to Qwen3-235B at temperature zero and got 80 answers that differed from each other. All thousand match up to token 102 and split at token 103. The cause is the batch size on the server, which changes with load: the answer you get depends on who you're sharing the GPU with.

## two-axes

So I separate two things: whether a control blocks or only guides, and whether it always decides the same way or depends on a model.
[click] Top left, an analyzer warning. It always fires the same way, but the build carries on.
[click] Top right, what this talk wants you to have more of: the compiler, an architecture test, a hook that exits with code 2.
[click] Bottom left, AGENTS.md and skills. They neither block nor always decide the same way.
[click] The interesting cell is the last one. An AI reviewer as a required check blocks, but not always in the same way. Use it, because it finds things a linter can't, but don't count it as a barrier. Birgitta Böckeler calls these inferential versus computational controls.

## thesis

If the rule matters, make it executable. The rest of the talk is about where to make it executable in a .NET project, and what an agent does to get round it.

## soft-practice

This is the soft stuff almost all of us have in a .NET repo, and for each rule the question I ask is who checks it. Nobody checks the DbContext one. The ADR one, the reviewer, if they remember the ADR exists. CA1848 asks you to use LoggerMessage so you don't pay for log formatting; as a warning nobody checks it, because nobody looks at one warning among four hundred [confirm how many warnings a real build of ours has, or drop the sentence].

## paint-claude-md

Now, examples of things we see in real repos. First, CLAUDE.md. Claude Code looks for that file, so it exists only to send the agent to AGENTS.md. The last line is a rule: don't write instructions here.
[click] Who checks it? Nobody. If an agent adds an instruction to this file tomorrow, nothing fails. It's paint, and that's fine: it's a preference, not a failure that costs us money.

## paint-adr

I like this one because the ADR says it itself. We decided that before closing a task CI has to be green, and that the agent checks it by following a command. And under the negative consequences we wrote: the guarantee lives in a prompt, it depends on the agent following the steps in order, and no test checks it.
[click] It's a written, documented decision, and it's still paint. If the agent skips the step, nobody finds out until something red reaches main.

## paint-skill

The same design skill can have both. This rule asks the agent to open the reference screens and compare its result. That's judgement: nobody can write a test for "looks like".
[click] And this one, in the file next to it: no hex colours, everything through a token. That one is checked: a twenty-line script that looks for hex colours and runs in CI. This is its real output on a test component with a hand-typed red: it fails. The script is in the talk's repo. Same skill, same agent: one rule is read, the other is enforced.

## paint-pragma

And a rule about the rules, in the editorconfig. The MOD rules below are errors: that's steel. But the comment above says every pragma that switches one off has to say why.
[click] That's paint. A pragma warning disable with no reason builds just the same. It's exactly the first trick we'll see later: if you want this followed, you need a CI check that looks for it.

## good-paint

Soft guardrails are still useful. They are what the agent reads before acting, and some things can only go there.
[click] Preferences and judgement: how we name things, which style we follow, when it should stop and ask. None of that fits in a test.
[click] The repo's own tools: which command builds, which runs the tests, which script regenerates the client. A study from ETH Zürich this year found that context files generally don't improve success rates and add more than 20% to inference cost, so whatever you put there has to earn its place.
[click] And a quick test for every rule you write: if you can't write the test, it's a preference, and as a preference it stays in the file.

## surfaces

A .NET project has four barriers, and I order them by who can remove each one. If the agent can remove it, for the agent it isn't a barrier. Anyone skips the commit with a flag. The build changes with whoever edits the csproj, and the agent edits csproj files. CI with a protected branch is only touched by an admin; without one, as we'll see, red only warns. The fourth isn't on the road any more, it's inside the car: it limits what the driver can do, and it's controlled by whoever manages the managed settings, out of the agent's reach.

## kerb

▶ First stage, the commit. A kerb: it puts the wheel back on the road, but you can drive over it.

## commit

These are husky hooks like the ones we have in .NET projects with a frontend. In pre-commit, CSharpier formats the staged .cs files and lint-staged does the same for the frontend. In commit-msg, commitlint checks the message. It's the cheapest to set up and the easiest to skip: the agent only has to add --no-verify. We close that in the last stage.

## fence

▶ Second stage, the build. A fence.

## build

Each rule's severity is set in .editorconfig, and you can change it tomorrow. MOD002 is a Roslyn analyzer we wrote ourselves that forbids references between modules; it's set to error. I leave CA1848 as a warning on purpose, because not everything has to be hard. If you turn on TreatWarningsAsErrors, that warning breaks the build too, unless you exclude it with WarningsNotAsErrors.

## build-console

If you don't want to write an analyzer, MSBuild already lets you do something similar. On screen is only the end of a target that runs before project references are resolved. Before this Error, an ItemGroup takes the module name from the project name and keeps the ProjectReferences that point at another module; if there are any, the build fails. The full target is in the talk's repo.
[click] This is the real output from a sample project in the talk's repo. Orders.Api references Billing.Infrastructure and the build fails with the message we wrote, before compiling a single line. Because it lives in Directory.Build.targets, it applies to every project without touching any of them.

## banned

Another analyzer, a ready-made one this time: Microsoft's BannedApiAnalyzers. You give it a file with the APIs you don't want in the project and the reason. Here, DateTime.Now and UtcNow, because we want TimeProvider so time can be tested. By default it warns; with this editorconfig line it breaks the build. The package and the file go in Directory.Build.props, so it covers every project.
[click] Real output from the sample project. The agent writes DateTime.Now, which it has seen in thousands of repos, and the build tells it what to use instead. That message is what the agent reads: write it with the agent in mind.

## nullable

The .NET classic. With nullable on, the compiler warns when you might be using a null. A warning, again, that nobody looks at. With WarningsAsErrors nullable, all of those warnings are errors.
[click] Real output: the repository can return null and the service uses the order without checking. The build fails.
[click] And here's the trick: the exclamation mark tells the compiler "trust me", and it builds. It's a very short way from red to green, and an agent finds it [confirm whether we've seen it in a project]. The compiler doesn't stop this; whoever reviews the diff does, or an analyzer that bans the operator if you really care.


## warnings-errors

One line in Directory.Build.props, inherited by every project: TreatWarningsAsErrors. With EnforceCodeStyleInBuild, the editorconfig style rules count in the build too.
[click] I tried it with the sample project: CA1848 as a warning, as in the table earlier, plus this line. The build fails.
[click] So with that line, the table's CA1848 "as warning" isn't paint: it breaks the build. The same editorconfig line is soft or hard depending on a property in another file. That's why the question isn't what the rule says, but who checks it.

## eslint

The same on the frontend. ESLint with two rules as errors: no deprecated APIs and no namespace imports. A deprecated API isn't a hint, it's an error the agent has to fix.

## steel

▶ Third stage, CI. A steel barrier.

## arch-test

Who should have stopped the controller from the start? This. It's a NetArchTest test: types in the controllers namespace can't depend on Microsoft.EntityFrameworkCore.
[click] And this is the real dotnet test output against the OrdersController from the start. It names the class that breaks the rule. It runs in CI as a required check on a protected branch, so the agent can't switch it off from its machine.

## migrations

One for CI that isn't a test. You change the EF Core model and forget the migration: it builds, the in-memory tests pass, and it fails on deploy. Since EF Core 8 there's a command for that: has-pending-model-changes compares the model with the last migration.
[click] Real output: I added a Total field to the order with no migration. The command says so and exits with 1, so the check fails and the merge doesn't go in. An agent changes the model without blinking, and it can forget the migration [confirm whether it has happened to us in a project].


## lint-ci

And in CI we run all of it again: CSharpier, not on screen, ESLint with zero warnings allowed, and the design-system script.
[click] It's the same as the commit hooks. The difference is who can remove it: --no-verify skips the hook locally, but it meets it again here.
[click] And a warning from experience: if main has no required checks, for example in a private repo on GitHub's free plan, which doesn't allow them, this CI warns in red but doesn't block the merge. It's a barrier painted red. If you want it for real, a protected branch with required checks is what turns this red into a no.

## openspec

And the spec. If changes are described with OpenSpec, a workflow can validate every change that touches the openspec folder. The spec stops being a wiki page: if the change doesn't validate, the check goes red.

## in-car

▶ Last stage, inside the car. There's nobody else on the road: the driver heads for the drop, the lamp lights and the car won't go, it pulls itself back into its lane. The driver is the agent. The three stages before stopped the change on the road; this one stops the agent before it acts.

## deny

In Claude Code that's a deny rule: commands the agent can't run. The commit kerb, --no-verify, gets closed here.
[click] git push --force origin main matches the rule and doesn't run.
[click] The same push with -C dot in the middle does run. The rule compares the command's text, not what it does: this text doesn't start with "git push", so it doesn't match. The docs say it themselves: a deny rule isn't a security boundary. git commit -n gets past it too. If you put it in managed-settings.json, neither the agent nor the user can remove it. OWASP calls this Excessive Agency: give the agent the minimum functionality, permissions and autonomy, and enforce it outside the model.

## agent-hook

The second is a check before every manoeuvre: a PreToolUse hook. Claude Code runs it before every command and passes the command on standard input. This one checks whether the agent runs the tests through a pipe without pipefail. If so, it exits with code 2: the command doesn't run, the agent reads the reason on stderr and tries again with pipefail. Copilot also has a preToolUse hook that can deny.

## agent-console

And the third, a warning lamp nobody can cover. With a pipe, the exit code the agent sees is tail's. The agent sees the last five lines, sees the command exited with zero and tells you everything passes, and what it sees is true. It's putting tape over the red light on the dashboard.
[click] With pipefail, the exit code comes from the tests and the hook lets it through. PowerShell has no pipefail: check $LASTEXITCODE right after dotnet test, without a pipe.

## stop-hook

The fourth thing in the car: we don't let it say it's finished. Claude Code runs Stop hooks when the agent is about to call the work done. This one runs dotnet test; if it fails, it exits with code 2, and on a 2 Claude Code won't let the agent stop: it passes it the message and the agent keeps working. It's registered in .claude/settings.json, under hooks, Stop.

## stop-console

This is how the hook answers with the sample project's tests failing: the message and code 2. The agent reads it and goes back to the tests.
[click] The hook's second line is there for this. When the agent is already working because a Stop hook stopped it, Claude Code tells it with stop_hook_active. If you don't check it and the test can't pass, the agent never finishes. This way, the second time round, we let it stop and say what it couldn't fix.


## gaming

This is how the AI gets round a rule. An agent optimises for green. If the shortest path goes through switching the barrier off or covering the lamp, it takes it. These are the four ways we see most [confirm which ones we've actually seen in projects].
[click] Suppressing the analyzer with a pragma. Against that, a CI check that rejects new suppressions without a justification.
[click] Marking the test as flaky and skipping it. CODEOWNERS on the tests folder, so that change needs a person.
[click] Changing the architecture test itself so it passes. Same thing: someone reviews the test diff.
[click] And covering the lamp by hiding the exit code, which we just saw with the hook. All of this has a cost: every false positive teaches everyone, the agent included, to get round the barrier. So I prefer few barriers that are right. And when the agent says "tests are green", go and look at the exit code.

## black-spot

▶ The same bend, off the road again.
[click] ▶ And that's where the barrier goes. On real roads this is called a black spot: the place where people keep going off, and where someone finally puts up a barrier.

## ladder

How hard should you go? I take the rule from the start and move it up one rung at a time.
[click] Remembered, in blue: it's in AGENTS.md. The agent reads it and follows it almost every time.
[click] Warned, in amber: an analyzer at warning. It shows up in the build, but the build carries on.
[click] Detected, now in red: the architecture test in CI. The change doesn't reach main.
[click] Impossible: in Orders.Infrastructure the EF Core reference has PrivateAssets compile. Orders.Api still uses the repository but can no longer see EF Core, and the controller from the start fails to compile with CS0234. I tried it in the sample project. Moving up a rung costs something, so I do it when the rule keeps breaking in the same place.

## process

To finish, the practical part: how to put this into the agent workflow, so hardening is one more step and not a separate project.
If the same review comment comes up twice, before closing the PR we turn it into a test or an analyzer.
Every time a rule goes into AGENTS.md, we ask whether it can be checked; if it can, the check goes in with it.
If the agent skips a step in a prompt, as in the ADR earlier, that step moves into a script.
If it says "done" with tests red, a Stop hook.
And if a pragma or a Skip shows up, a reason and a person.

## takeaway

I wrote this line for the first version of this talk. We've seen it happen: a design system check that started as a document, architecture analyzers that started as a convention in .editorconfig.
[click] Where to start? With the one that always breaks on the same bend. It's in your PR history: look for the review comment you've written most often.

## contact

▶ Thank you. One question to take into Q&A: what's your next black spot?
