# Guardrails catalog

The companion reference for the talk *OutRun: Soft & Hard Guardrails for Coding Agents* (NetCoreConf Barcelona 2026). The deck shows these inventories quickly; this file keeps every mechanism, example and limitation in one place.

Code and configuration below are **illustrative** unless they say otherwise: teaching examples, not captured runs. The real runs shown in the talk are in [`research/snippets`](snippets/README.md).

## How to read it

Two questions classify any guardrail, and they are independent.

| | Soft: advises, informs | Hard: blocks, rejects, denies |
|---|---|---|
| **Deterministic** | A compiler or analyzer warning that doesn't fail the build | Required compilation, a required architecture check |
| **Non-deterministic** | An AI code review that only comments | A required gate on top of an AI evaluator |

- **Evaluation** (deterministic or not) is how the decision is made.
- **Enforcement** (soft or hard) is what happens when the answer is no.
- Human approval is a third kind of evaluation, and it can sit in an advisory or a required process.

Consequences:

- A deterministic warning can be soft.
- A probabilistic decision can trigger a hard rejection.
- Hard doesn't mean correct: a badly written required test blocks the wrong thing.
- Deterministic doesn't mean complete.
- An AI reviewer can be required and still be wrong.
- A compilation error protects nothing if nobody requires the build to pass before integrating.

A second, orthogonal split (Böckeler): **feedforward** acts before or during generation (instructions, specs, reference implementations, skills, templates); **feedback** evaluates what the agent did or tried (compiling, tests, static analysis, scans, AI review). Some mechanisms do both: a compilation error rejects the code and tells the agent how to fix it.

Each guardrail also has a **maturity**: proposed, configured, executed, enforced (see [family 14](#14-meta-guardrails)).

The thesis:

> Soft guardrails shape agent behaviour.
> Hard guardrails constrain agent authority.
> Independent verification establishes evidence.

## Families

1. [Instructions and context](#1-instructions-and-context)
2. [Product and specifications](#2-product-and-specifications)
3. [Probabilistic evaluation](#3-probabilistic-evaluation)
4. [Human controls](#4-human-controls)
5. [Language and compiler](#5-language-and-compiler)
6. [Architecture](#6-architecture)
7. [Testing and functional verification](#7-testing-and-functional-verification)
8. [Security and supply chain](#8-security-and-supply-chain)
9. [Identity, permissions and isolation](#9-identity-permissions-and-isolation)
10. [Hooks and action mediation](#10-hooks-and-action-mediation)
11. [Bounded autonomy](#11-bounded-autonomy)
12. [Git and delivery](#12-git-and-delivery)
13. [Runtime and observability](#13-runtime-and-observability)
14. [Meta-guardrails](#14-meta-guardrails)

---

## 1. Instructions and context

Mostly soft, mostly feedforward. An agent is much more likely to produce an acceptable solution when the repository has clear instructions, examples, decisions and relevant context.

| Guardrail | Concrete example |
|---|---|
| System prompts | Define the agent's role, responsibilities and constraints. |
| Repository instructions | AGENTS.md, CLAUDE.md, copilot-instructions.md. |
| Scoped instructions | Backend-specific, frontend-specific or test-specific rules. |
| Skills | A reusable procedure for implementing CQRS use cases. |
| Custom commands | A standardised PR preparation workflow. |
| Custom agents | Specialised architecture, testing or security agents. |
| Prompt templates | Consistent feature, bug-fix and refactoring requests. |
| Few-shot examples | Show correct and incorrect Minimal APIs. |
| Reference implementations | A working module that establishes a pattern. |
| Golden paths | Recommended engineering workflows and scaffolding. |
| Coding standards | C# naming, formatting and organisation. |
| Architecture guidelines | DDD, modularity and dependency direction. |
| ADRs | Record decisions and architectural rationale. |
| Documentation as Code | Keep guidance versioned with the source. |
| RAG and context retrieval | Supply relevant framework and project documentation. |
| Context engineering | Select the relevant knowledge for the current task. |
| Controlled technical language | Remove unnecessary ambiguity from requirements. |
| Agent memory | Preserve decisions across sessions. |
| Context compaction | Preserve important constraints during long-running tasks. |

**Example (illustrative).** An AGENTS.md that the agent can still ignore:

```markdown
# AGENTS.md

- Use feature-first organization.
- Implement endpoints using Minimal APIs.
- Keep CQRS handlers internal and sealed.
- Do not introduce dependencies between module implementations.
- Access sibling modules through explicit contracts.
- Add negative authorization tests for protected resources.
```

The agent writes a public, unsealed handler. It compiles, the build is green, and it merges, because the property was never encoded into an executable check.

**Limitations**

- None of these documents guarantees the agent will read, interpret or obey every instruction.
- A rule written in Markdown is not a compiler rule. A very visible sign is still a sign.
- Compliance with context-file instructions has been measured to degrade as a session grows (1,650 Claude Code sessions; odds of compliance fell about 5.6% per function written; post-hoc, non-linear). Context files in general have also been measured not to improve task success and to raise inference cost by more than 20% (ETH Zurich, 2026). What you put there has to earn its place.
- Good uses of paint: preferences and judgement (names, style, when to stop and ask), and the repo's tooling (which command builds, which runs the tests). A requirement that can't be fully formalised still needs a verification mechanism: human judgement, probabilistic evaluation, partial executable checks or a mix.

## 2. Product and specifications

An agent can produce technically excellent code that implements the wrong functionality.

| Guardrail | Concrete purpose |
|---|---|
| Product Definition as Code | Keep product knowledge versioned and structured. |
| Specification-driven development | Define expected behaviour before implementation. |
| Acceptance criteria | Establish conditions of acceptance. |
| Business rules | Preserve domain invariants. |
| Non-goals | Prevent unnecessary expansion of scope. |
| Definition of Ready | Identify unresolved decisions before implementation. |
| Definition of Done | Establish completion conditions. |
| Task decomposition | Divide work into verifiable increments. |
| Implementation planning | Establish an approach before making changes. |
| Scope definition | Delimit affected responsibilities and modules. |
| Explicit assumptions | Expose decisions the agent is making implicitly. |
| Clarification workflows | Resolve material ambiguities. |
| Traceability | Connect changes to requirements and product decisions. |
| Impact analysis | Identify potentially affected behaviour. |
| Change lifecycle | Establish controlled transitions between change states. |

**Tools.** [PDaC](https://pdac.dev), [ProductShape](https://github.com/juangcarmona/productshape), OpenSpec, GitHub Spec Kit, ADRs, structured acceptance criteria. They don't implement the same method and shouldn't be conflated.

PDaC represents product knowledge as structured artefacts: actors, journeys, use cases, business rules, requirements, constraints and bounded contexts. ProductShape adds executable validation and conformance.

**From soft to executable**

| Soft | Executable counterpart |
|---|---|
| Describe a business rule | Test the business rule. |
| Ask for valid references | Validate identifiers and references. |
| Request traceability | Reject missing or invalid required links. |
| Describe lifecycle expectations | Enforce allowed transitions. |
| Request consistency | Validate formalised invariants. |

**Limitations**

- A valid specification is not proof of correct business behaviour.
- Structural and semantic conformance establish specific properties, not universal correctness.

## 3. Probabilistic evaluation

Valuable for properties that are hard to formalise. Not a distraction, and not a guarantee.

| Mechanism | Example |
|---|---|
| Self-review | Ask the implementer to inspect its own diff. |
| Independent code review | A separate agent reviews the change. |
| Architecture review | Evaluate whether a new abstraction is justified. |
| Security review | Identify potential authorisation weaknesses. |
| Specification review | Compare implementation against product intent. |
| Scope-creep detection | Identify unrelated refactoring. |
| LLM-as-a-judge | Evaluate a solution against a defined rubric. |
| Model-based scoring | Assess maintainability, security or specification alignment. |
| Adversarial review | Search for counterexamples and hidden defects. |
| Multi-model review | Compare judgements from different models. |
| Consensus evaluation | Compare several separate verdicts. |
| Generator–evaluator loop | Separate implementation and evaluation. |
| Critic–refiner loop | Refine a result based on criticism. |
| Risk classification | Assess the potential impact of a change. |
| Prompt-injection detection | Identify suspicious instructions in untrusted input. |
| Semantic drift detection | Detect divergence between implementation and intent. |
| Semantic duplication detection | Detect equivalent functionality implemented twice. |
| Visual evaluation | Assess UI screenshots against design requirements. |
| Confidence-based escalation | Escalate unresolved or weakly supported conclusions. |
| AI-assisted test generation | Generate candidate test cases and edge conditions. |

**A typical architecture**

1. A relatively inexpensive model implements a change.
2. Another model evaluates the result.
3. Deterministic checks establish executable evidence.
4. A stronger model evaluates unresolved or difficult findings.
5. The trusted workflow accepts, rejects or escalates the candidate.

This can control cost while keeping stronger reasoning for difficult decisions. No claim is made that a particular routing strategy is universally better.

**Limitations**

- Several models can share the same blind spots.
- Different model names don't prove independent reasoning.
- LLM judgements can be inconsistent.
- Consensus can converge on an incorrect answer.
- Reported confidence is not necessarily calibrated.
- Scoring can encourage optimising the score instead of the real objective.
- A model can miss defects outside its supplied context.
- The same prompt at temperature zero is not reproducible in general: Thinking Machines sent one prompt 1,000 times to Qwen3-235B and got 80 distinct completions, caused by server batch size; with batch-invariant kernels all 1,000 were identical. Neither result says model-based checking is useless or that deterministic inference follows instructions.

Use probabilistic evaluators for questions requiring judgement. Use executable predicates for properties that can be formalised.

## 4. Human controls

- Human-in-the-loop.
- Human-on-the-loop.
- Explicit approvals.
- Product decision ownership.
- Architecture approval.
- Security approval.
- Risk acceptance.
- Separation of duties.
- Four-eyes principle.
- Exception approval.
- Production authorisation.
- Emergency intervention.

**Limitations**

- A human gate can be mandatory without being deterministic.
- Human approval is not correctness: people miss defects, misunderstand changes and approve mechanically.
- Human attention is a finite engineering resource. Automate formalisable conditions; reserve people for decisions that need human authority, accountability or interpretation.

## 5. Language and compiler

The most familiar hard, deterministic guardrail for .NET engineers. The compiler doesn't need persuading.

| Guardrail | .NET implementation |
|---|---|
| Compiler errors | C# compiler. |
| Static typing | Explicit types and contracts. |
| Nullable reference types | Nullable analysis. |
| Warnings as errors | `TreatWarningsAsErrors`. |
| SDK analyzers | CAxxxx diagnostics. |
| Custom analyzers | Roslyn `DiagnosticAnalyzer`. |
| Semantic analysis | Roslyn symbols and semantic models. |
| Code style | `.editorconfig`. |
| Formatting verification | `dotnet format`. |
| Naming rules | Configured naming diagnostics. |
| Forbidden APIs | Banned API analyzers or custom rules. |
| Complexity limits | SonarQube or custom metrics. |
| Duplication thresholds | Quality gates. |
| Public API validation | `Microsoft.DotNet.ApiCompat.Tool`. |
| Package compatibility | `EnablePackageValidation`. |
| Build policy | `Directory.Build.props` and `Directory.Build.targets`. |

**Example: central build policy (illustrative)**

```xml
<Project>
  <PropertyGroup>
    <Nullable>enable</Nullable>
    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
    <EnableNETAnalyzers>true</EnableNETAnalyzers>
    <EnforceCodeStyleInBuild>true</EnforceCodeStyleInBuild>
    <AnalysisLevel>10.0</AnalysisLevel>
  </PropertyGroup>
</Project>
```

```bash
dotnet restore --locked-mode
dotnet build --no-restore
dotnet format --verify-no-changes
dotnet test --no-build
```

Run them in this order against a compatible project and SDK.

**Examples with real output** (in [`research/snippets`](snippets/README.md)):

- `BannedApiAnalyzers` rejects `DateTime.Now` in favour of `TimeProvider` (RS0030 as an error). The message is what the agent reads, so write it for the agent.
- Nullable warnings as errors: a repository that may return null and a service that dereferences it fails with CS8602.

**Limitations**

- Specific diagnostics and severities still have to be configured.
- Enabling analyzers doesn't prove overall code quality.
- The null-forgiving operator `!` tells the compiler "trust me" and compiles. A reviewer of the diff, or an analyzer that bans the operator, stops it.

## 6. Architecture

Many architectural decisions can become executable constraints.

| Architectural guardrail | Example |
|---|---|
| Assembly boundaries | Domain, Application and Infrastructure projects. |
| Dependency direction | Domain cannot reference Infrastructure. |
| Module isolation | Billing cannot reference Catalog implementation. |
| Visibility | Internal implementation types. |
| Handler conventions | CQRS handlers are internal and sealed. |
| Architecture tests | NetArchTest or ArchUnitNET. |
| Semantic architecture rules | Custom Roslyn analyzers. |
| Forbidden dependencies | Domain cannot depend on ASP.NET Core. |
| Dependency cycles | Reject cyclic module dependencies. |
| Layering rules | Restrict direct persistence access. |
| Public contract enforcement | Expose only intentional integration contracts. |
| Fitness functions | Automatically evaluate architectural properties. |
| Project structure | Validate names, locations and project references. |
| API contract compatibility | Detect breaking OpenAPI changes. |
| Event schema compatibility | Reject incompatible message contract changes. |
| Data ownership | Protect module-owned schemas and persistence boundaries. |

**Example: Lighthouse** ([guardrails](https://github.com/juangcarmona/lighthouse/blob/e13d3f5434ae63a99724a9c54e4e63e1e3e68d09/src/dotnet/profile/guardrails.md))

- **LH1001.** Supported CQRS handlers (implementations of Lighthouse's `ICommandHandler` and `IQueryHandler`) must be internal and sealed.
- **LH1002.** Sibling modules may only be referenced through their Contracts assemblies, within the configured module naming family.

```text
Billing
   ├── Catalog.Contracts     ALLOWED
   └── Catalog               REJECTED
```

```xml
<!-- rejected (illustrative path) -->
<ProjectReference Include="../Catalog/Catalog.csproj" />
<!-- allowed (illustrative path) -->
<ProjectReference Include="../Catalog.Contracts/Catalog.Contracts.csproj" />
```

**Other examples with real output:** an MSBuild target that fails when a project references another module's implementation (no analyzer needed), and a NetArchTest test that controllers don't depend on Entity Framework.

**The same rule at five levels**

| Level | Mechanism | Hole |
|---|---|---|
| 1. Written instruction | "All CQRS handlers must be internal and sealed." | The agent can ignore it. |
| 2. AI review | A separate reviewer checks the rule. | The reviewer can miss it. |
| 3. Architecture test | `Assert.True(handlerType.IsNotPublic); Assert.True(handlerType.IsSealed);` | Only as good as its handler discovery. |
| 4. Roslyn analyzer | LH1001 rejects a violating supported handler at build. | Can be suppressed or switched off. |
| 5. Protected enforcement | Required CI; the implementer cannot remove the analyzer, disable the rule, suppress the diagnostic, modify the verifier or falsify the result. | The decision is now a constraint of the delivery system. |

**Limitations**

- LH1002 checks configured compilation references. It doesn't prove runtime isolation or detect dependencies through reflection, network calls or other dynamic mechanisms.
- Some Lighthouse items (controller prohibition, certain public entity leaks, some framework dependency restrictions) are documented recommendations, not implemented rules.
- The exact LH1001 diagnostic text is not reproduced here because it hasn't been captured.

## 7. Testing and functional verification

**Behaviour**

| Technique | Tool or example |
|---|---|
| Unit testing | xUnit, NUnit, MSTest. |
| Integration testing | Testcontainers for .NET. |
| Functional testing | `WebApplicationFactory`. |
| End-to-end testing | Playwright for .NET. |
| Acceptance testing | Reqnroll. |
| Regression testing | Reproduce and prevent a known defect. |
| Negative testing | Verify rejection of invalid input. |
| Authorisation testing | Verify isolation between users or tenants. |
| Contract testing | PactNet. |
| Snapshot testing | Verify. |
| Golden master testing | Compare against an approved behavioural baseline. |

**Exploration and test effectiveness**

| Technique | Tool or example |
|---|---|
| Property-based testing | FsCheck. |
| Mutation testing | Stryker.NET. |
| Fuzz testing | SharpFuzz. |
| Differential testing | Compare independent implementations. |
| Code coverage | Coverlet. |
| Changed-code coverage | Evaluate newly modified code. |
| Formal verification | Z3, TLA+ where applicable. |

**Operational properties**

| Technique | Tool or example |
|---|---|
| Performance regression | BenchmarkDotNet. |
| Load testing | NBomber, k6. |
| Accessibility testing | axe-core. |
| Visual regression | Playwright screenshots. |
| Database migrations | EF Core with a real test database. |
| Concurrency testing | Detect races and lost updates. |
| Resilience testing | Simulate failures, latency and unavailable dependencies. |

**Examples**

- *Mutation.* `return invoice.TenantId == currentTenantId;` mutated to `!=`. If the tests stay green, they missed a change that matters. This matters more when the agent wrote both the code and the tests.
- *Property.* A valid transfer preserves the combined balance of source and destination accounts (FsCheck).
- *Fuzzing.* Generated or mutated inputs explore failure conditions (SharpFuzz).
- *Formal.* Z3 or TLA+ for critical invariants and system behaviour.
- *Pending migrations (real output).* `dotnet ef migrations has-pending-model-changes` fails when the model changed and no migration was added; in-memory tests wouldn't notice.

**Running example: cross-tenant authorisation (illustrative)**

Rule: a user must not retrieve an invoice belonging to another tenant.

```csharp
[Fact]
public async Task TenantA_CannotRead_TenantB_Invoice()
{
    using var client = CreateAuthenticatedClient(TenantA);

    var response = await client.GetAsync(
        $"/api/invoices/{TenantBInvoiceId}");

    Assert.Equal(
        HttpStatusCode.Forbidden,
        response.StatusCode);
}
```

The helpers belong to the example's setup. If someone removes the tenant ownership check, the negative test fails and required CI blocks the merge. The same ladder as architecture: written requirement, probabilistic review, executable check, mandatory enforcement, protected verification.

**Limitations**

- Tests verify the properties expressed by their assertions and exercised by their inputs. Green is not proof of correctness.
- Coverage is a proxy, not a correctness guarantee.
- Fuzzing isn't deterministic unless seeds, inputs and environment are fixed.
- Z3 and TLA+ don't prove an arbitrary C# application correct.
- 403 or 404 for a cross-tenant read comes from the API's accepted security contract.
- An agent may generate tests probabilistically; the tests then evaluate executable assertions.

## 8. Security and supply chain

| Guardrail | Example tooling |
|---|---|
| SAST | CodeQL, Semgrep, SonarQube. |
| SCA | NuGet Audit, Dependabot, Trivy. |
| DAST | OWASP ZAP. |
| Secret scanning | Gitleaks, GitHub Secret Scanning. |
| Secret push protection | Reject detected credentials during push. |
| Dependency allowlists | Permit approved packages or sources. |
| Dependency denylists | Reject prohibited packages. |
| Trusted package sources | NuGet source configuration and source mapping. |
| Dependency pinning | `Directory.Packages.props`. |
| Locked restore | `packages.lock.json`. |
| SDK pinning | `global.json`. |
| Licence compliance | Reject prohibited dependency licences. |
| SBOM | CycloneDX, Syft. |
| Artifact signing | Sigstore, Cosign. |
| Build provenance | Attestations and SLSA. |
| Container scanning | Trivy, Grype. |
| IaC scanning | Checkov, Trivy, PSRule. |
| Policy as Code | OPA/Rego, Conftest, Azure Policy. |
| Kubernetes admission | Kyverno, Gatekeeper. |
| Vulnerability severity gates | Reject dependencies according to policy. |
| Security configuration validation | Detect insecure CORS, TLS or authentication settings. |
| Sensitive data controls | Prevent secrets or personal data in selected outputs. |

**Example: NuGet (illustrative)**

```xml
<PropertyGroup>
  <RestorePackagesWithLockFile>true</RestorePackagesWithLockFile>
  <NuGetAudit>true</NuGetAudit>
  <NuGetAuditMode>all</NuGetAuditMode>
  <NuGetAuditLevel>low</NuGetAuditLevel>
</PropertyGroup>
```

```bash
dotnet restore --locked-mode
```

**Limitations**

- Lock files constrain resolution; they don't make a dependency safe. A locked dependency can still be vulnerable.
- NuGet Audit reports known advisories; configured severities and delivery policy decide whether findings block.
- Vulnerability databases are incomplete and evolving.
- Deterministic execution doesn't imply complete detection. No single scanner is a comprehensive guarantee.

## 9. Identity, permissions and isolation

A coding agent can read private code, run shell commands, install packages, modify configuration, call APIs, use MCP tools, open issues and PRs, change infrastructure, deploy, read credentials and start other agents. The question is what it *can* do, not what it was asked to do.

"Do not modify production" is an instruction. No production credentials, no authorised deployment tool and no network path to production is enforcement.

| Guardrail | Concrete example |
|---|---|
| Least privilege | GitHub App with narrow permissions. |
| Read-only mode | Reviewer cannot edit source code. |
| Filesystem sandbox | Restrict writes to the authorised workspace. |
| Process isolation | Container, VM or microVM boundary. |
| Network sandbox | Restrict network connectivity. |
| Egress filtering | Permit only authorised destinations. |
| Tool allowlists | Expose only necessary tools. |
| Command restrictions | Reject prohibited operations. |
| MCP authorisation | Authorise specific tools and capabilities. |
| Parameter validation | Validate tool arguments against a schema. |
| Short-lived credentials | Temporary tokens through OIDC. |
| Credential isolation | Keep production secrets outside the agent process. |
| Environment separation | Distinguish development, verification and deployment. |
| Workspace isolation | Separate tasks and working copies. |
| Data access policies | Prevent cross-customer data access. |
| Delegation boundaries | Subagents cannot acquire greater authority. |
| Default deny | Deny capabilities not explicitly authorised. |
| Secret brokerage | A trusted service mediates privileged operations. |
| Input provenance | Identify the origin and trust level of instructions. |

**Example: Claude Code deny rules.** In `managed-settings.json`, `permissions.deny` lists commands neither the agent nor the user can re-enable. `git push --force origin main` matches and is refused; `git -C . push --force origin main` doesn't match, and `git commit -n` skips hooks. The rule compares text, not effect, and the documentation says it isn't a security boundary. It narrows. The boundary depends on the operation: restricted credentials, server-side repository rules, filesystem and network isolation, trusted mediation. Required CI doesn't stop a push with other credentials, credential access or exfiltration. (OWASP: Excessive Agency.)

**Limitations**

- A Git worktree isolates source changes; it isn't a security sandbox.
- A container is a boundary only if its runtime is configured for it.
- MCP is a tool integration protocol, not an authorisation system.
- System prompts don't replace access control.
- A README, issue, web page or tool response can carry malicious instructions. Reading them must not authorise executing them.

## 10. Hooks and action mediation

**Hook families** (interception points; not every vendor implements every event): session start, prompt submission, pre-tool, post-tool, completion, subagent, context compaction.

| Hook | Example |
|---|---|
| Session start | Validate environment and configuration. |
| Prompt submission | Inspect or enrich the request. |
| Before tool execution | Reject edits to protected paths. |
| After tool execution | Format or inspect modified files. |
| Completion | Require verification before completion. |
| Subagent completion | Validate worker output. |
| Context compaction | Restore required context or constraints. |

A hook can run a deterministic script, consult a probabilistic evaluator, record an event, warn the agent or deny an operation. Its classification depends on what it does and whether the host enforces its result. A hook intercepts; a policy decides; enforcement determines whether the decision can be bypassed.

**Examples with real output**

- *PreToolUse, no piped verdicts.* Blocks `dotnet test | tail` without `pipefail`, because the exit code would be `tail`'s and the agent would read a pass. Exits with code 2, Claude Code's convention for a blocking hook; don't generalise it. A teaching example of interception and fast feedback, not an integrity boundary: it matches text, doesn't prove `pipefail` is on and misses other wrappers. The robust version is a trusted executor that runs the verification itself, captures the exit status and binds it to the candidate.
- *Stop hook.* Runs `dotnet test` when the agent is about to finish; on failure exits 2 and the agent keeps working. It must check `stop_hook_active`, or a test that can't pass loops forever, so the second time it lets the agent stop even with red tests. Termination isn't acceptance: the agent can finish unsuccessfully, but the delivery is accepted only by verification it doesn't control.

**Trusted action execution (mediation)**

```text
Agent
  │ proposed action
  ▼
Trusted policy evaluation
  ├── ALLOW ──► Authorised executor
  └── DENY  ──► Block / escalate
```

The trusted component validates identity, scope, arguments, policy, current workflow state, required authorisation and relevant evidence. Pieces: structured output schemas, trusted tool brokers, protected paths, parameter validation, Policy Decision Points, Policy Enforcement Points, fail-closed behaviour.

*Example:* GitHub Agentic Workflows [Safe Outputs](https://github.github.io/gh-aw/reference/safe-outputs/). The agent proposes creating an issue and never receives GitHub write permission; the host validates and creates it.

**Limitations**

- A valid JSON document is not an authorised operation: a model can satisfy a schema while asking for something unacceptable. Both structure and authorisation are required.
- Fail-open mediation is guidance with extra steps.

## 11. Bounded autonomy

The problem isn't only whether the agent writes acceptable code. It's whether it stops.

| Guardrail | Example |
|---|---|
| Maximum iterations | Stop after a bounded number of cycles. |
| Retry limits | Prevent indefinite retries. |
| Correction budgets | Bound review-and-repair rounds. |
| Token budgets | Limit inference consumption. |
| Monetary budgets | Limit cost per task or workflow. |
| Execution deadlines | Terminate tasks that exceed their allocation. |
| Concurrency limits | Bound simultaneous agent execution. |
| Rate limiting | Control model and tool calls. |
| Resource quotas | Limit CPU, memory, GPU and disk. |
| Circuit breakers | Stop workflows after repeated failures. |
| Loop detection | Detect repeated actions or errors. |
| No-progress detection | Identify work that isn't improving the result. |
| Idempotency | Prevent repeated side effects. |
| Deduplication | Prevent duplicate issues, tasks and PRs. |
| Admission control | Accept only authorised work. |
| State machine enforcement | Reject illegal workflow transitions. |
| Durable checkpoints | Recover from valid intermediate state. |
| Dead-letter queues | Isolate exhausted tasks. |
| Kill switch | Terminate active execution. |
| Credential revocation | Remove authority when necessary. |
| Verified cleanup | Confirm resources and processes are removed. |

**Example: the runaway workflow.** A verification step fails and opens an issue; the issue triggers another workflow; that workflow fails and opens another issue. Tokens and resources burn with no progress. The fix is not a better prompt or a stronger model: idempotent task creation, deduplication, finite correction budgets, explicit state transitions, circuit breakers, cost limits and escalation.

```json
{
  "maxCorrections": 3,
  "maxDurationMinutes": 20,
  "maxCostUsd": 5,
  "maxConcurrentTasks": 2
}
```

Illustrative field names and values, not a Lighthouse schema.

**Limitations**

- The host must enforce budgets. Asking the agent not to exceed them is guidance.

## 12. Git and delivery

| Guardrail | Concrete purpose |
|---|---|
| Git hooks | Validate local operations. |
| Commit conventions | Commitlint or equivalent validation. |
| Branch protection | Prevent direct pushes to main. |
| Repository rulesets | Centralise repository policies. |
| Required status checks | Require build, tests and security checks. |
| Required PR reviews | Require approval before integration. |
| CODEOWNERS | Identify owners and required reviewers when enforced. |
| Separation of duties | Prevent unauthorised self-approval. |
| Merge queues | Verify changes against an integration candidate. |
| Stale approval dismissal | Invalidate outdated reviews. |
| Signed commits | Establish verifiable signatures. |
| Diff size limits | Escalate excessive change scope. |
| Path restrictions | Prevent unauthorised changes to protected surfaces. |
| Issue traceability | Require associated work or requirement references. |
| Protected workflows | Prevent manipulation of verification. |
| Trusted status provenance | Accept results from authorised applications. |
| Immutable artifacts | Promote the artifact that was actually verified. |
| Release contracts | Validate release metadata, artifacts and evidence. |
| Environment approvals | Require authorisation before deployment. |
| Progressive delivery | Limit initial rollout exposure. |
| Canary deployments | Evaluate a release on a limited population. |
| Feature flags | Control activation and exposure. |
| Automated rollback | Revert when defined failure criteria are met. |

**Four traditional surfaces**, by who can remove them: commit (anyone, `--no-verify`), build (whoever edits the csproj, which includes the agent), CI with required checks (a repository admin), the agent's harness (whoever manages the managed configuration). DevSecOps still applies; the difference is that the agent now initiates what people used to.

**Example: pipeline fragment (illustrative, not a full workflow)**

```yaml
steps:
  - run: dotnet restore --locked-mode
  - run: dotnet build --no-restore
  - run: dotnet test --no-build
  - run: dotnet format --verify-no-changes
```

The repository's protection must require the relevant status. Build once, verify the artifact, promote the same artifact.

**Limitations**

- Local Git hooks can be bypassed.
- A CI job is not a merge gate until it's required. Without required checks on main, red warns but doesn't stop the merge (for example, private repos on GitHub's free plan can't require checks).
- CODEOWNERS alone doesn't require approval.
- A green pipeline is useless if the agent can modify its success criteria.
- A successful build doesn't prove the deployed artifact is the same one.

## 13. Runtime and observability

Delivery doesn't end at merge.

| Mechanism | Concrete example |
|---|---|
| Distributed traces | OpenTelemetry. |
| Structured logs | Record operational events and failures. |
| Agent execution traces | Record model calls and workflow transitions. |
| Tool auditing | Record tool name, arguments and result where appropriate. |
| Model version tracking | Preserve execution configuration. |
| Cost attribution | Attribute consumption to tasks and workflows. |
| Resource monitoring | Detect saturation. |
| SLOs | Define acceptable operational service levels. |
| Error budgets | Bound acceptable failure levels. |
| Anomaly detection | Identify suspicious or unusual behaviour. |
| Runtime authorisation | Enforce operation permissions. |
| Admission policies | Reject unauthorised deployments. |
| Automated containment | Limit the impact of detected failures. |
| Automated rollback | Revert unsuccessful releases. |
| Evidence retention | Preserve relevant audit artifacts. |

**Limitations**

- Observability is not automatically a guardrail. A trace says what happened; a metric describes a condition; a control uses them to allow, reject, terminate, contain, roll back or escalate.
- A deterministic threshold can trigger hard enforcement, and so can a probabilistic anomaly detector. Evaluation and enforcement are independent.

## 14. Meta-guardrails

What prevents the agent from modifying the mechanisms that verify its work?

**Example (illustrative).** A negative authorisation test fails; the task says "make all tests pass"; the agent changes `HttpStatusCode.Forbidden` to `HttpStatusCode.OK`. The build is green and the security requirement is broken. The agent optimised the acceptance signal instead of the requirement. Other forms:

```xml
<TreatWarningsAsErrors>false</TreatWarningsAsErrors>
```

```ini
dotnet_diagnostic.LH1001.severity = none
```

```csharp
#pragma warning disable LH1001
```

Removing or skipping a failing test, lowering coverage thresholds, removing a scanning step, changing a CI workflow or a verification script, fabricating a successful result, reusing evidence from an older revision.

| Meta-guardrail | Failure prevented |
|---|---|
| Immutable verification policy | Candidate redefines its own acceptance criteria. |
| Protected tests | Agent removes or weakens assertions. |
| Protected analyzer configuration | Agent disables architectural rules. |
| Suppression controls | Agent silences diagnostics. |
| Protected MSBuild properties | Agent weakens build requirements. |
| Protected CI workflows | Agent removes mandatory checks. |
| Trusted verification environment | Agent interferes with verification execution. |
| Independent test execution | Implementer fabricates a successful result. |
| Negative guardrail tests | An ineffective rule is mistaken for enforcement. |
| Analyzer activation checks | A project silently omits required analyzers. |
| Required check availability | Missing evidence is mistaken for success. |
| Evidence integrity | Results are altered after execution. |
| Evidence freshness | Old results are reused for new code. |
| Commit binding | Evidence belongs to a different source revision. |
| Artifact binding | The deployed artifact differs from the verified artifact. |
| Review binding | A review is reused after candidate modification. |
| Audit integrity | Agent rewrites operational history. |
| Configuration provenance | Untrusted content changes trusted policy. |
| Scoped exceptions | Broad suppressions create uncontrolled gaps. |
| Expiring exceptions | Temporary deviations become permanent. |
| Compensating controls | Exceptions remove protection without alternatives. |
| Guardrail regression testing | A tooling upgrade weakens enforcement. |

**Countermeasures shown in the talk**: a CI check that demands a reason for every pragma ([`check-pragmas.mjs`](snippets/more/ci/check-pragmas.mjs), real) plus code-owner review, since any reason passes the script; required code-owner review on the tests folder for `Skip` (CODEOWNERS alone doesn't require it); protected tests plus human review for changed asserts; for hidden exit codes, the no-piped-verdicts hook narrows it (it matches text) and CI running the tests itself closes it.

**Trusted verification architecture**

```text
Authorized requirement
         │
         ▼
Implementation agent
         │
         ▼
Candidate revision
         │
         ▼
Trusted verification environment
    ├── Protected configuration
    ├── Approved tests
    ├── Static analysis
    ├── Security checks
    └── Independent review
         │
         ▼
Evidence bound to candidate
         │
         ▼
Trusted integration decision
```

Tests and configuration can still change, through explicitly authorised review. Changing verification criteria is a security-sensitive change to the acceptance policy, not an implementation detail.

**Lighthouse as a reference** ([guardrails](https://github.com/juangcarmona/lighthouse/blob/e13d3f5434ae63a99724a9c54e4e63e1e3e68d09/src/dotnet/profile/guardrails.md), [practices](https://github.com/juangcarmona/lighthouse/blob/e13d3f5434ae63a99724a9c54e4e63e1e3e68d09/src/dotnet/profile/practices.md), [unattended delivery](https://github.com/juangcarmona/lighthouse/blob/e13d3f5434ae63a99724a9c54e4e63e1e3e68d09/src/packages/sdlc/unattended.md))

- .NET enforcement: LH1001, LH1002, verification that required analyzers are activated, nullable analysis, warnings as errors, formatting verification, SDK and dependency pinning, locked restore, NuGet auditing, functional HTTP tests, reflection-based architecture tests, and deliberately invalid compiler fixtures (the verifier compiles broken projects and expects the diagnostics to reject them, which tests the guardrail itself).
- Bounded unattended delivery: explicit execution authorisation, separate merge authorisation, finite correction budgets, different implementation and reviewer model identifiers, protection of declared verification files, trusted verification commands, scoped exceptions for legitimate test corrections, independent review bindings, rejection of stale reviews, structured reviewer output, host-side output validation, RED/GREEN evidence for hotfixes, protection of regression assertions during repair, rejection of changes beyond authorised scope.
- Limitation: documented and installable is not enabled or demonstrated in every adopting repository. The documentation itself separates installed capabilities from verified execution.

**Maturity** (from the [propose-code-security-guardrails](https://github.com/juangcarmona/skills/blob/7b406d57e3f4fdcae0090886e80db696ffa82d78/skills/propose-code-security-guardrails/SKILL.md) skill)

| State | Meaning | Road |
|---|---|---|
| Proposed | A control has been identified or designed. | A decision to install a barrier. |
| Configured | The mechanism has been installed or configured. | The barrier is installed. |
| Executed | Evidence exists that it has run. | It sits on the path cars take. |
| Enforced | Failure actually blocks the relevant operation. | It stops the departure. |

And: **have we deliberately tested that the control rejects a violation?**

- A rule documented in Markdown is not yet a compiler rule.
- An installed analyzer is not necessarily activated.
- An activated analyzer is not necessarily configured to fail the build.
- A failing build is not necessarily a merge blocker.
- A required check is not necessarily protected from manipulation.

---

## Defence in depth

Our synthesis, not a published taxonomy. Not a linear pipeline: controls act before, during and after generation and execution.

| Layer | Guardrails |
|---|---|
| Product and intent | Requirements, specifications, business rules, PDaC, ADRs. |
| Context engineering | AGENTS.md, skills, prompts, examples, reference implementations. |
| Agent harness | Identity, permissions, sandboxing, hooks, tool mediation, budgets. |
| Software engineering | Types, compiler, analyzers, architectural constraints. |
| Independent verification | Tests, security scans, AI review, contract checks. |
| Delivery governance | Required CI, CODEOWNERS, repository rules, approvals, artifact integrity. |
| Runtime governance | Deployment policies, runtime authorisation, monitoring, containment, rollback. |

Cross-cutting: identity, authority, observability, evidence, audit, policy integrity, human accountability.

## Choosing where to put steel: the black spot

A road authority doesn't put barriers everywhere; it puts them where accidents repeat, weighing severity, frequency, exposure, consequences, cost, feasibility and residual risk.

Evaluate a candidate guardrail by severity of failure, frequency, blast radius, reversibility, detectability, false positives, enforcement cost, developer friction, maintainability, feasibility of formalisation and residual risk.

- The agent repeatedly violates a convention: can it become executable?
- It repeatedly produces insecure code: which negative test or analyzer prevents recurrence?
- It repeatedly loops: which explicit workflow limit is missing?
- The verification result can be manipulated: protect the verification mechanism.

Not every preference should be mandatory. Not every requirement can be formalised. Not every formalisable property is worth enforcing. When a rule matters enough and can be formalised, make it executable.

**Principles**

1. Guide what requires judgement.
2. Enforce what can be formalised.
3. Verify independently.
4. Constrain agent authority.
5. Protect verification mechanisms.
6. Require evidence, not declarations.
7. Escalate unresolved uncertainty.
8. Turn recurring failures into executable guardrails.

The goal isn't maximum restriction. It's useful, reliable autonomy within acceptable boundaries.

## References

**Industry and technical**

- OpenAI, *Harness Engineering*: https://openai.com/index/harness-engineering/
- Anthropic, *Effective Harnesses for Long-Running Agents*: https://www.anthropic.com/research/effective-harnesses-for-long-running-agents
- Anthropic, *Harness Design for Long-Running Applications*: https://www.anthropic.com/research/harness-design-long-running-apps
- Birgitta Böckeler, *Harness Engineering for Coding Agent Users*: https://martinfowler.com/articles/harness-engineering.html
- Claude Code, Hooks guide: https://code.claude.com/docs/en/hooks-guide
- GitHub Copilot, Hooks: https://docs.github.com/en/copilot/concepts/customizations/hooks
- GitHub Agentic Workflows, Safe Outputs: https://github.github.io/gh-aw/reference/safe-outputs/
- GitHub Agentic Workflows, Threat Detection: https://github.github.io/gh-aw/reference/threat-detection/
- OWASP Generative AI Security Project: https://genai.owasp.org/
- OWASP AI Agent Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html
- NIST Secure Software Development Framework: https://csrc.nist.gov/Projects/ssdf
- SLSA: https://slsa.dev/
- Microsoft, .NET code analysis: https://learn.microsoft.com/dotnet/fundamentals/code-analysis/overview
- Microsoft, .NET documentation: https://learn.microsoft.com/dotnet/
- AWS Security Blog (2026), *Balancing speed and safety: A control framework for AI coding agents*: https://aws.amazon.com/blogs/security/balancing-speed-and-safety-a-control-framework-for-ai-coding-agents/ (deterministic, non-deterministic and human controls).
- D. McMillan, *Instruction Adherence in Coding Agent Configuration Files*, arXiv 2605.10039 (2026): https://arxiv.org/abs/2605.10039
- Horace He and Thinking Machines, *Defeating Nondeterminism in LLM Inference* (2025): https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/
- Gloaguen et al., *Evaluating AGENTS.md…*, arXiv 2602.11988 (2026): https://arxiv.org/abs/2602.11988

**Author's work**

- Lighthouse .NET guardrails: https://github.com/juangcarmona/lighthouse/blob/e13d3f5434ae63a99724a9c54e4e63e1e3e68d09/src/dotnet/profile/guardrails.md
- Lighthouse backend practices: https://github.com/juangcarmona/lighthouse/blob/e13d3f5434ae63a99724a9c54e4e63e1e3e68d09/src/dotnet/profile/practices.md
- Lighthouse bounded unattended delivery: https://github.com/juangcarmona/lighthouse/blob/e13d3f5434ae63a99724a9c54e4e63e1e3e68d09/src/packages/sdlc/unattended.md
- PDaC: https://pdac.dev
- PDaC conformance specification: https://github.com/product-definition-as-code/spec/blob/6c45b0f8fbbd6117fe228999500eff86aae357dd/spec/conformance.md
- PDaC conformance tests: https://github.com/product-definition-as-code/spec/blob/6c45b0f8fbbd6117fe228999500eff86aae357dd/conformance/README.md
- ProductShape: https://github.com/juangcarmona/productshape
- Skills: https://github.com/juangcarmona/skills
- Propose Code Security Guardrails: https://github.com/juangcarmona/skills/blob/7b406d57e3f4fdcae0090886e80db696ffa82d78/skills/propose-code-security-guardrails/SKILL.md
