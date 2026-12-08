# Thesis

**Talk:** OutRun · Guardrails for coding agents
**Slot:** 40 minutes of talk, 5 minutes of questions
**Audience:** software engineers, especially .NET teams

Paint helps a driver follow the road. Steel also guides, by keeping the car within the protected boundary. In a repository, advice helps the agent choose what to do. A hard guardrail limits what the environment will accept.

Two independent questions apply to any guardrail. How is the decision made? What happens on a negative verdict? A deterministic check can report a warning. A probabilistic decision can be binding. Human advice can be optional or carry veto power.

“Do good engineering, add AI.” The harness assembles the prompts, retained history, applicable instructions and tool descriptions for a turn. Retrieved issue text, code, ADRs, skill instructions and specs can enter later as the task calls for them.

The controller example connects an instruction in AGENTS.md to an actual xUnit and NetArchTest failure. CS8602 shows how one warning becomes a build error. Lighthouse applies a team convention and checks that its analyzer still rejects an invalid module. Git and CI decide whether local feedback affects the merge. The harness and the service control what an agent can attempt or do, and a trusted workflow decides whether to accept the result.

Close by asking the room which recurring failure deserves a new barrier, how to check for it and where to impose the decision.
