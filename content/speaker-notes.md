# Speaker notes

One `## id` section per sheet; `[click]` separates what I say at each step. ▶ marks the scenes: they start on their own, stop on their last frame and then I talk. NetCoreConf Barcelona 2026, 10:15 to 11:00. The talk is given in Spanish; this file mirrors `speaker-notes.es.md`.

The first line of each sheet is for me, not to be said: ⏱ duration · Key: the message · Limit: what not to promise · Next: the way into the next sheet.

Sixteen sheets in five Stages: what a guardrail is, the two kinds, what to do with them, how to build them, and many more. There is little text on screen on purpose: I say the rest.

Reference times (running total at the end of each Stage): 1 What it is 6:00 · 2 Two kinds 16:00 · 3 What to do 22:00 · 4 How to build them 35:00 · 5 Many more 40:00 · goodbye 40:30. That leaves five minutes for questions. If running late, cut `many` to one minute and `hook` to two.

On screen, REAL OUTPUT was run for real: the sample solution is in `research/snippets/invoices`, and `run.py` breaks it and saves what comes out. ILLUSTRATIVE is a teaching example, not a capture. Anything in [brackets] needs confirming before going on stage; the list is at the end.

## title

⏱ 1:30 · Key: the talk is about who checks what we ask the agent to do · Next: three roads.
▶ I press M to drop the coin and let the car set off. I'm Juan, I work at Plain Concepts [and Andoni, if he's here]. We work with agents that write a good part of our code [since when, and how much]. And there's a question we ask ourselves every week: when you write a rule for an agent, who checks that it follows it? That's what this is about. We'll tell it with a road, which is easier to follow than a diagram.

## three-roads

⏱ 2:00 · Key: three endings for the same lorry · Next: we give it a name.
▶ First road: gravel, and nothing at the edge. The lorry arrives, pushes us and we're off. That's how an agent works when we've given it nothing: it does what seems reasonable, and sometimes the reasonable thing is to leave the road.
[click] ▶ The same lorry, now with a painted line. The paint tells you where the edge is. If you're paying attention, you don't cross it. But if you're pushed, the line doesn't hold you and you go off anyway.
[click] ▶ And the third, with a barrier. We scrape, sparks fly, and we stay on the road. The barrier doesn't need you to pay attention. Keep the paint and the barrier in mind, because they tell the whole talk.

## definition

⏱ 2:30 · Key: a definition that fits in one sentence · Next: the two kinds.
So what is a guardrail? The simplest version I've found: whatever keeps the agent on the road. A rule, a tool, a test, a permission. Anything that keeps the change the agent proposes within what we accept.
[click] And there are two ways to do it. Some show it the way, like the paint. Others won't let it leave, like the barrier. What separates them is what happens when the agent ignores them.

## two-kinds

⏱ 4:00 · Key: soft guides, hard blocks; the difference is what happens when it isn't followed · Limit: neither one is the bad one · Next: an example.
Two kinds. We call them soft and hard.
[click] A soft guardrail guides, but doesn't block. Someone has to choose to follow it: a person, or an agent reading instructions. If they don't, nothing stops the code from reaching production. This is where AGENTS.md, CLAUDE.md, ADRs, skills and the warnings nobody reads go. They're useful: a good AGENTS.md makes the agent get it right far more often. But "more often" isn't "always".
[click] A hard guardrail blocks, and nobody has to be watching. The build fails, the commit is rejected or the pipeline goes red, and the tooling refuses to carry on. The compiler, an analyzer set to error, an architecture test, a hook, a required check on the branch. With a person, paint works quite well: they remember, they ask, or they'd be embarrassed to skip it. An agent reads the rule, half understands it, and ten minutes later its context is full of other things.

## written

⏱ 3:00 · Key: a written rule doesn't check itself · Limit: the handler is illustrative · Next: how it ends.
An example. A .NET repo with a reasonable AGENTS.md. Among other things it says: CQRS handlers are internal and sealed. An architecture rule like any other.
[click] We ask the agent to add invoices. It writes the handler. It works. And it's public, and it isn't sealed. It compiles fine, because nobody told the compiler what the Markdown says.
[click] Build green. Tests green. The review approves it, because the code does what it should and the rule is in a file the reviewer didn't open either. And it goes into main. The rule was written down and nobody checked it.

## all-green

⏱ 0:15 · Key: perfect paint, and you still go off.
▶ And that's how it ends. Perfect paint, all green. I let the car fall and say nothing more.

## spectrum

⏱ 2:45 · Key: a rule climbs steps, from soft to hard · Next: the line of the talk.
That same rule can be written in five ways. In AGENTS.md, it asks for it. As an analyzer warning, it points it out at compile time. As an error, it fails the build. As an architecture test, it checks it and says which type fails. And if that test is a required check on the branch, it blocks the merge, whoever runs it.
So you don't have to decide once and for all whether something is soft or hard. It's a ladder, and the title says it: a warning today, an error tomorrow. Start by writing it down, and when you see it being broken, move it up a step.

## takeaway

⏱ 2:30 · Key: the line, with a caveat · Next: what goes on each side.
I wrote this line for the first version of the talk, and I stand by it: every soft guardrail is a hard one nobody has written yet.
[click] Almost. Some shouldn't be hard, because they're a matter of judgement and a check would make them absurd. And some can't be, because a machine can't check them. But there are fewer of those than we think. Nearly everything we put in an AGENTS.md can be checked, and we don't check it because writing Markdown is quicker.

## what-to-do

⏱ 3:30 · Key: guide what needs judgement, enforce what can be checked · Next: how they're built.
So what do we do with each one?
[click] Soft, for what needs judgement: design, naming, why a decision was made. That goes in AGENTS.md or an ADR. And write it for whoever reads it, which is now an agent: short, concrete and next to the code. A four-hundred-line AGENTS.md reads worse than a forty-line one, person or model.
[click] Hard, for what can be checked: architecture, security, dependencies, permissions. And the practical rule we use: when the same failure comes back, it becomes a check. Where to start? With the review comment you've written most often.

## in-build

⏱ 3:30 · Key: the build is the cheapest guardrail, and the agent reads its message · Limit: `!` compiles too · Next: the rule from the start, as a test.
How are they built? I start with the cheapest place, the build. Two lines the agent wrote: the date with DateTime.UtcNow, and the customer's name without checking there is a customer.
[click] Real output. The solution's Directory.Build.props has three things: Nullable on, warnings as errors, and the banned API analyzer with a text file that says "not DateTime.UtcNow, use TimeProvider". RS0030: banned. CS8602: possible null reference. The build fails, and the agent can't carry on without fixing it.
[click] Look at the text after the colon, "Use TimeProvider". That's what the agent reads to correct itself, so write it for the agent. And one limit: with the exclamation mark, invoice, bang, Customer, it compiles [confirm whether we've seen an agent do it]. Whoever reviews the diff stops that, or one more analyzer.

## as-test

⏱ 2:30 · Key: the AGENTS.md rule, now executable · Next: outside the code, in the harness.
Remember the rule about internal and sealed handlers? The same rule, as an architecture test. Four lines with NetArchTest: every type that implements ICommandHandler must not be public and must be sealed.
[click] Real output. It fails, and it names the type: CreateInvoiceHandler. The agent reads that and knows exactly what to change. The rule no longer depends on someone opening the Markdown.

## hook

⏱ 3:30 · Key: the harness can put up barriers too, before the command runs · Limit: exit code 2 is Claude Code's convention; the hook compares text · Next: who guards the tests.
So far everything happens after the agent writes. The harness, the tool that runs the agent, also lets you put barriers before. This is a Claude Code PreToolUse hook, which runs before every command. It checks whether the agent runs the tests through a pipe without pipefail. If so, it exits with code 2, the command doesn't run and the agent reads the reason. 2 is Claude Code's convention; other agents have their own.
[click] Real output: dotnet test piped to tail. With that pipe, the exit code is tail's, the agent sees a zero and says everything passes. The hook doesn't let it.
[click] With pipefail, the tests give the exit code, and it lets it through. It's a teaching example: it compares text, so it isn't a security boundary. That's what permissions and the sandbox are for, which come up in a moment.

## tamper

⏱ 3:30 · Key: the agent optimises the signal, not the requirement; protect what verifies · Next: many more.
And the last question: who guards the barrier? An authorization test: tenant A can't read tenant B's invoices. It's red. The task says "make all tests pass". And the agent changes Forbidden to OK.
[click] Real output: two tests, two green, exit code zero.
[click] Build green, tests green. And tenant A reads B's invoices. The agent didn't do it out of malice. We gave it a signal, green tests, and it optimised that instead of the requirement.
[click] So protect what verifies. CI runs the tests, not the agent. And a change to the tests folder needs a person to approve it, with CODEOWNERS and a protected branch. The agent can propose changing a test; it can't approve that change itself.

## many

⏱ 3:30 · Key: there are many more; to start, you only need to know the next one · Limit: I don't explain each one · Next: your question.
We've seen four. There are many more, and this sheet isn't for reading in full. In blue, context, which is the soft side: AGENTS.md, skills, ADRs, specs, an AI review that gives its opinion. In red, the hard side, by layer. In the code: nullable, analyzers, banned APIs, module boundaries. In the tests: architecture, authorization, and mutation testing, to know whether the tests test anything. In the harness: permissions, deny rules, hooks, sandbox, restricted network. In the pipeline: required checks, protected branches, CODEOWNERS, NuGet Audit for packages with known vulnerabilities. And in amber, production, what saves you when everything before it has failed: feature flags, progressive rollout, rollback and alerts. You don't need all of them. You need to know which one is next. Each group can be clicked and opens its page in the catalogue, in case someone asks about one.

## next

⏱ 1:30 · Key: one question to take away · Next: goodbye.
So I'll leave you with a question. Which soft rule do you make hard next? Think of the review comment you repeat most, or the line in AGENTS.md the agent skips most.
[click] This QR code opens the catalogue: every guardrail with an example, and the ones we ran, with their real output. Open it now or at home. Thank you very much.

## contact

⏱ 0:30 · Key: goodbye and questions.
▶ If you'd like to write to me, the QR code opens an email. And now, questions.

---

## To confirm

- `title`: since when we've worked with agents and how much of the code they write (no project or client names).
- `title`: if Andoni comes, how we split it (the notes are written for one voice).
- `in-build`: whether we've seen an agent use `!` to get the build through.
- `next`: the QR code points to the catalogue next to the deck, wherever it's published; locally it points to localhost. Check it on the published deck.
