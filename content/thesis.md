# Thesis

**Talk:** Soft & Hard Guardrails (EN) · Guardarraíles blandos y duros (ES)
**Speaker:** Juan G. Carmona
**Duration:** 45 minutes
**Audience:** software engineers, .NET developers, architects and DevEx teams

## The idea in one sentence

> Soft guardrails shape agent behaviour; hard guardrails constrain agent authority; independent verification establishes evidence.

The goal is not deterministic agents. The goal is to prevent non-deterministic decisions from producing unacceptable consequences.

## What the audience takes home

1. **Keep the axes separate.** Soft/hard describes enforcement. Deterministic/probabilistic/human describes evaluation. A tool is not inherently hard; the workflow that rejects its negative result is.
2. **Follow one change through fourteen families.** Instructions and context; product and specifications; probabilistic evaluation; human controls; language and compiler; architecture; testing; security and supply chain; identity, permissions and isolation; hooks; bounded autonomy; Git and delivery; runtime and observability; meta-guardrails.
3. **Promote recurring failures deliberately.** Turn a repeated failure into an executable check, a trusted authorization decision, a bounded workflow or an explicitly owned human decision.
4. **Protect the verdict.** Termination is not acceptance. A green result is evidence only when the candidate cannot rewrite the question, the verifier or the binding.

## The recurring example

The agent implements `GET /invoices/{id}`. The talk keeps the same invoice while the failure changes: wrong product intent, crossed architecture, cross-tenant exposure, vulnerable dependency, unauthorized action, weakened tests, runaway correction and delivery of unverified bytes.

## The metaphor

The audience drives a coastal mountain road from sunset to night. Paint and chevrons guide the car. Concrete, timber and steel refuse certain exits. The traffic officer represents runtime authorization and human authority. The black spot is a failure that repeats at the same bend: the place where the next barrier earns its cost.
