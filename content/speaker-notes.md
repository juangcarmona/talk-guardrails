# Speaker notes

One `## scene-id` section per sheet; `[click]` separates what is said at each step. ▶ marks scenes: they start on their own, hold their last frame, and then we talk. The talk is given in Spanish (`speaker-notes.es.md` is the main copy); this is a short English version.

## title

▶ Who we are. Press M for the coin: the car pulls away and stops after a few seconds. The talk in one line: with coding agents, asking is not enough; you have to make them work the way you want.

## no-rails

▶ A gravel track, nothing at the edge. A lorry comes, we swerve, we go over. GAME OVER. An agent with only a prompt: when something pushes it, nothing holds it.

## definition

A guardrail is anything that keeps a change from leaving the road, whoever makes the change. There are two ways to do it.

## paint-scene

▶ Paint and chevrons. The lorry pushes us over the line and we just make it. Paint warns, it doesn't hold.

## barrier-scene

▶ Steel. We scrape the barrier, sparks, back on the road. It doesn't ask and doesn't need the driver to pay attention.

## two-kinds

Naming what we just saw.
[click] Soft: the rule is written down; someone has to choose to follow it.
[click] Hard: break the rule and the tool stops. Nobody has to notice.

## determinism

Why it matters with agents: the same change, ten times.
[click] A rule in AGENTS.md: nine out of ten. The tenth reaches production.
[click] An architecture test: fails all ten times. Same input, same answer.

## thesis

The idea of the talk: with an agent, asking is not enough. Make it.
[click] A prompt can only ask. A gate can refuse. The rest is where to put the gates.

## soft-examples

What we ask for.
[click] Repository instructions.
[click] ADRs and specs.
[click] Rules set to warning.
[click] Prompts and skills.

## soft-practice

Who checks each rule? Mostly nobody.
[click] All of it documented, none of it guaranteed.

## soft-code

The rule is in AGENTS.md.
[click] The agent breaks it.
[click] Everything green. The rule lived in a file nothing runs.

## all-green

▶ Perfect paint, all green, and over the edge anyway.

## refuses

Hard: the rule is part of the process; if it isn't met, the process stops.
[click] It answers the same way every time.

## surfaces

Four places to say no.
[click] Commit.
[click] CI.
[click] Build.
[click] The agent harness.
[click] The first three stop code; the fourth stops the agent.

## kerb

▶ Level 1: a kerb.
[click] ▶ Level 2: a fence.

## commit-ci

[click] Commit hooks.
[click] CI checks.

## adoption-console

A home-made CI check: a bare button is forbidden; the script exits 1 and CI goes red. It started as a document.

## steel

▶ Level 3: steel, the build.

## build

Three things to switch on tomorrow: warnings as errors, a Roslyn analyzer as error, NetArchTest.

## build-console

An MSBuild target that runs before references resolve.
[click] The forbidden reference fails the build before any code compiles.

## police

▶ Level 4: the harness stops the agent itself.

## agent

What the harness enforces.
[click] Freshness.
[click] Honest verdicts.
[click] Work-in-progress limit.
[click] Integration gate.

## agent-hook

A PreToolUse hook runs before every agent command.
[click] Exit 2: the command never runs, and the agent reads why.

## agent-console

The hook blocks `dotnet test | tail`.
[click] With pipefail the verdict comes from the tests themselves.

## philosophy

[click] A rule an agent cannot fail is not a guard.
[click] Agent cooperation is not evidence.
[click] Enforce boundaries and evidence; leave preferences as guidance.

## black-spot

▶ Over the edge again, on the same bend: a black spot.
[click] ▶ That's where the steel goes.

## takeaway

Every soft guardrail is a hard one nobody has written yet.
[click] Start with the one that keeps breaking in the same place.
[click] With agents, asking is not enough: make them, and check what they say they did.

## contact

▶ We park at the viewpoint. Thank you; questions.
