import type { CSSProperties, ReactNode } from 'react'
import { At, Code, Plate } from './components'
import { QrCode } from './QrCode'
import type { T } from './i18n'
import type { Cue, End, FormName } from './road/forms'

// The deck is a 45-minute engineering story, not a catalog read aloud.
// The recurring change is one invoice endpoint. Every family appears when that
// change fails in a new way; the full vocabulary remains in the companion catalog.

export type Shot = { form: FormName; traffic?: Cue[]; end?: End }
type Act = 0 | 1 | 2 | 3 | 4 | 5 | 6

export type Scene = {
  id: string
  act: Act
  title: [en: string, es: string]
  steps: number
  layout: 'left' | 'center' | 'full' | 'cover' | 'caption' | 'event-cover' | 'sponsors'
  kind: 'scene' | 'slide'
  shot?: (step: number) => Shot
  content: (t: T) => ReactNode
}

export const acts: [string, string][] = [
  ['', ''],
  ['Act I · The crash', 'Acto I · El choque'],
  ['Act II · Paint', 'Acto II · Pintura'],
  ['Act III · Build the road', 'Acto III · Construir la carretera'],
  ['Act IV · Who has the keys?', 'Acto IV · ¿Quién tiene las llaves?'],
  ['Act V · Guard the guardrails', 'Acto V · Vigilar los guardarraíles'],
  ['Act VI · The whole road', 'Acto VI · Toda la carretera'],
]

type CatalogItem = [en: string, es: string, exEn: string, exEs: string]

function Chips({ items, kind = 'amber', className = '' }: { items: string[]; kind?: 'soft' | 'hard' | 'amber'; className?: string }) {
  return <div className={`chips ${kind} ${className}`}>{items.map(item => <i key={item}>{item}</i>)}</div>
}

function Caption({ kind, children }: { kind: 'none' | 'soft' | 'hard' | 'amber'; children: ReactNode }) {
  return <div className={`caption ${kind}`}><p>{children}</p></div>
}

function Catalog({ t, items, kind, cols = 4, from = 1 }: { t: T; items: CatalogItem[]; kind: 'soft' | 'hard' | 'amber'; cols?: number; from?: number }) {
  return <div className={`inventory narrative-catalog ${kind} c${cols}`} style={{ '--cols': cols } as CSSProperties}>
    {items.map(([en, es, exEn, exEs], index) => <At key={en} at={from + Math.floor(index / cols)} className="tile">
      <b>{t(en, es)}</b><span>{t(exEn, exEs)}</span>
    </At>)}
  </div>
}

function StoryCard({ kind, title, body, children }: { kind: 'soft' | 'hard' | 'amber'; title: ReactNode; body: ReactNode; children?: ReactNode }) {
  return <div className={`story-card ${kind}`}><Plate kind={kind === 'amber' ? 'soft' : kind}>{kind === 'amber' ? 'FIELD NOTE' : kind.toUpperCase()}</Plate><b>{title}</b><span>{body}</span>{children}</div>
}

function Flow({ nodes, className = '' }: { nodes: Array<[ReactNode, 'soft' | 'hard' | 'ok' | 'amber' | '']>; className?: string }) {
  return <div className={`flow narrative-flow ${className}`}>{nodes.map(([node, kind], index) => <div key={index} className={`node ${kind}`}>{node}</div>)}</div>
}

function Thesis({ t }: { t: T }) {
  return <div className="thesis-lines">
    <p className="soft-line">{t('Soft guardrails shape agent behaviour.', 'Los guardarraíles blandos moldean el comportamiento del agente.')}</p>
    <p className="hard-line">{t('Hard guardrails constrain agent authority.', 'Los duros limitan su autoridad.')}</p>
    <p className="amber-line">{t('Independent verification establishes evidence.', 'La verificación independiente aporta la evidencia.')}</p>
  </div>
}

const family1: CatalogItem[] = [
  ['System prompts', 'System prompts', 'Role, responsibilities, constraints.', 'Rol, responsabilidades, límites.'],
  ['AGENTS.md / scoped instructions', 'AGENTS.md / instrucciones acotadas', 'Backend, frontend and test rules.', 'Reglas para backend, frontend y tests.'],
  ['Skills and custom commands', 'Skills y comandos propios', 'Reusable CQRS or PR procedures.', 'Procedimientos reutilizables para CQRS o PR.'],
  ['Custom agents', 'Agentes propios', 'Architecture, testing, security reviewers.', 'Revisores de arquitectura, tests y seguridad.'],
  ['Prompt templates', 'Plantillas de prompt', 'Feature, bug-fix and refactoring shape.', 'Forma de feature, bugfix y refactor.'],
  ['Few-shot examples', 'Ejemplos few-shot', 'Correct and incorrect Minimal APIs.', 'Minimal APIs correctas e incorrectas.'],
  ['Reference implementations', 'Implementaciones de referencia', 'A working module establishes a pattern.', 'Un módulo que fija un patrón.'],
  ['Golden paths', 'Golden paths', 'Scaffolding and recommended workflow.', 'Scaffolding y flujo recomendado.'],
  ['ADRs and docs as code', 'ADRs y docs as code', 'Decisions versioned next to the code.', 'Decisiones versionadas junto al código.'],
  ['RAG and context retrieval', 'RAG y recuperación de contexto', 'Supply relevant framework knowledge.', 'Aportar conocimiento relevante del framework.'],
  ['Controlled language', 'Lenguaje técnico controlado', 'Remove ambiguity from requirements.', 'Quitar ambigüedad a los requisitos.'],
  ['Memory and compaction', 'Memoria y compactación', 'Preserve constraints across long sessions.', 'Conservar límites en sesiones largas.'],
]

const family2: CatalogItem[] = [
  ['Product Definition as Code', 'Product Definition as Code', 'Actors, journeys, rules, contexts.', 'Actores, journeys, reglas, contextos.'],
  ['PDaC + ProductShape', 'PDaC + ProductShape', 'Structured intent plus conformance.', 'Intención estructurada y conformidad.'],
  ['Specification-driven development', 'Desarrollo guiado por especificación', 'Define behaviour before implementation.', 'Definir comportamiento antes de implementar.'],
  ['Acceptance criteria', 'Criterios de aceptación', 'Conditions for accepting the invoice.', 'Condiciones para aceptar la factura.'],
  ['Business rules and non-goals', 'Reglas de negocio y no objetivos', 'Keep the change inside its boundary.', 'Mantener el cambio dentro de sus límites.'],
  ['Definition of Ready / Done', 'Definition of Ready / Done', 'Unresolved decisions and completion.', 'Decisiones pendientes y terminación.'],
  ['Traceability', 'Trazabilidad', 'Requirement → test → evidence.', 'Requisito → test → evidencia.'],
  ['Impact analysis', 'Análisis de impacto', 'Find affected modules and contracts.', 'Encontrar módulos y contratos afectados.'],
  ['Change lifecycle', 'Ciclo de vida del cambio', 'Controlled transitions and approvals.', 'Transiciones y aprobaciones controladas.'],
  ['OpenSpec / GitHub Spec Kit', 'OpenSpec / GitHub Spec Kit', 'Named ways to structure intent.', 'Formas concretas de estructurar intención.'],
]

const family3: CatalogItem[] = [
  ['Self-review', 'Autorrevisión', 'Ask the implementer to inspect its diff.', 'Pedir al implementador que mire su diff.'],
  ['Independent code review', 'Code review independiente', 'A second agent reviews the change.', 'Un segundo agente revisa el cambio.'],
  ['LLM-as-a-judge', 'LLM como juez', 'Rubric, score and escalation.', 'Rúbrica, puntuación y escalado.'],
  ['Adversarial review', 'Review adversarial', 'Search for counterexamples.', 'Buscar contraejemplos.'],
  ['Multi-model / consensus', 'Multi-modelo / consenso', 'Compare separate judgements.', 'Comparar juicios separados.'],
  ['Generator–evaluator loop', 'Bucle generador–evaluador', 'Separate building from judging.', 'Separar construir de juzgar.'],
  ['Critic–refiner loop', 'Bucle crítico–refinador', 'Refine against explicit criticism.', 'Refinar frente a crítica explícita.'],
  ['Prompt-injection detection', 'Detección de prompt injection', 'Treat untrusted input as hostile.', 'Tratar la entrada no fiable como hostil.'],
  ['Semantic drift / duplication', 'Deriva / duplicación semántica', 'Detect intent lost or repeated.', 'Detectar intención perdida o repetida.'],
  ['Visual evaluation', 'Evaluación visual', 'Compare a screenshot with the target.', 'Comparar una captura con el objetivo.'],
]

const family4: CatalogItem[] = [
  ['Human-in-the-loop', 'Human-in-the-loop', 'A person decides before the action.', 'Una persona decide antes de actuar.'],
  ['Human-on-the-loop', 'Human-on-the-loop', 'A person can intervene during execution.', 'Una persona puede intervenir durante la ejecución.'],
  ['Product decision ownership', 'Propiedad de decisión de producto', 'Business intent stays accountable.', 'La intención de negocio mantiene responsable.'],
  ['Architecture / security approval', 'Aprobación de arquitectura / seguridad', 'Authority for high-impact decisions.', 'Autoridad para decisiones de alto impacto.'],
  ['Risk acceptance', 'Aceptación de riesgo', 'Name who accepts residual risk.', 'Nombrar quién acepta el riesgo residual.'],
  ['Separation of duties', 'Separación de funciones', 'Builder and approver differ.', 'Quien construye y aprueba difieren.'],
  ['Four-eyes principle', 'Principio de cuatro ojos', 'Two people for sensitive changes.', 'Dos personas para cambios sensibles.'],
  ['Exception / production approval', 'Excepción / aprobación de producción', 'A named, auditable decision.', 'Una decisión nombrada y auditable.'],
]

const family5: CatalogItem[] = [
  ['C# compiler and static typing', 'Compilador C# y tipado estático', 'The language rejects invalid shapes.', 'El lenguaje rechaza formas inválidas.'],
  ['Nullable + warnings as errors', 'Nullable + warnings como errores', 'CS8602 becomes a build failure.', 'CS8602 se convierte en fallo de build.'],
  ['CAxxxx SDK analyzers', 'Analizadores SDK CAxxxx', 'Built-in diagnostics in the build.', 'Diagnósticos integrados en la build.'],
  ['Custom Roslyn analyzers', 'Analizadores Roslyn propios', 'Enforce a project-specific rule.', 'Aplicar una regla propia del proyecto.'],
  ['.editorconfig / dotnet format', '.editorconfig / dotnet format', 'Style verified, not merely suggested.', 'Estilo verificado, no solo sugerido.'],
  ['BannedApiAnalyzers', 'BannedApiAnalyzers', 'DateTime.Now → TimeProvider.', 'DateTime.Now → TimeProvider.'],
  ['SonarQube quality gates', 'Quality gates de SonarQube', 'Only hard when CI rejects findings.', 'Duro solo si CI rechaza hallazgos.'],
  ['ApiCompat / package validation', 'ApiCompat / validación de paquetes', 'Public API and package contracts.', 'Contratos de API pública y paquetes.'],
  ['Directory.Build.props / targets', 'Directory.Build.props / targets', 'One policy inherited by every project.', 'Una política heredada por cada proyecto.'],
]

const family6: CatalogItem[] = [
  ['Assembly boundaries', 'Límites de ensamblado', 'Keep module implementations apart.', 'Mantener separadas implementaciones de módulos.'],
  ['Dependency direction', 'Dirección de dependencias', 'Architecture has an allowed graph.', 'La arquitectura tiene un grafo permitido.'],
  ['NetArchTest / ArchUnitNET', 'NetArchTest / ArchUnitNET', 'Executable architecture predicates.', 'Predicados ejecutables de arquitectura.'],
  ['Custom Roslyn rules', 'Reglas Roslyn propias', 'Reject a forbidden reference at compile time.', 'Rechazar una referencia prohibida al compilar.'],
  ['Lighthouse LH1001 / LH1002', 'Lighthouse LH1001 / LH1002', 'Reference implementation of enforcement.', 'Implementación de referencia de enforcement.'],
  ['Internals and explicit contracts', 'Internals y contratos explícitos', 'Visibility encodes the boundary.', 'La visibilidad codifica el límite.'],
  ['Fitness functions', 'Fitness functions', 'Architecture drift becomes a signal.', 'La deriva arquitectónica se vuelve señal.'],
  ['Reflection / compile fixtures', 'Fixtures de reflexión / compilador', 'Test both allowed and forbidden shapes.', 'Testear formas permitidas y prohibidas.'],
]

const family7: CatalogItem[] = [
  ['xUnit unit tests', 'Tests unitarios xUnit', 'Business rule: tenant must match.', 'Regla: el tenant debe coincidir.'],
  ['Testcontainers integration', 'Integración con Testcontainers', 'Run the real database boundary.', 'Ejecutar el límite de la base real.'],
  ['WebApplicationFactory', 'WebApplicationFactory', 'Functional HTTP behaviour.', 'Comportamiento HTTP funcional.'],
  ['PactNet contract tests', 'Tests de contrato PactNet', 'Consumer/provider expectations.', 'Expectativas de consumidor/proveedor.'],
  ['FsCheck property tests', 'Tests de propiedades FsCheck', 'Try many valid and invalid inputs.', 'Probar muchos inputs válidos e inválidos.'],
  ['Stryker.NET mutation testing', 'Mutation testing Stryker.NET', 'Ask whether tests notice a deleted check.', 'Comprobar si los tests notan un check borrado.'],
  ['SharpFuzz', 'SharpFuzz', 'Explore hostile input space.', 'Explorar el espacio de entradas hostiles.'],
  ['BenchmarkDotNet / Z3 / TLA+', 'BenchmarkDotNet / Z3 / TLA+', 'Performance and formal models.', 'Rendimiento y modelos formales.'],
  ['Negative authorization tests', 'Tests negativos de autorización', 'Prove the forbidden tenant is denied.', 'Probar que el tenant prohibido se deniega.'],
  ['Migration checks in CI', 'Checks de migraciones en CI', 'Pending schema work cannot hide.', 'No se oculta trabajo de esquema pendiente.'],
]

const family8: CatalogItem[] = [
  ['NuGet Audit / Dependabot', 'NuGet Audit / Dependabot', 'Known vulnerable packages.', 'Paquetes vulnerables conocidos.'],
  ['Locked restore / packages.lock.json', 'Restore bloqueado / packages.lock.json', 'Reproducible dependency graph.', 'Grafo de dependencias reproducible.'],
  ['SCA / SAST / DAST', 'SCA / SAST / DAST', 'Dependency, code and running-app scans.', 'Escaneos de dependencia, código y app.'],
  ['CodeQL / Semgrep / SonarQube', 'CodeQL / Semgrep / SonarQube', 'Named static-analysis options.', 'Opciones concretas de análisis estático.'],
  ['SBOM: CycloneDX / Syft', 'SBOM: CycloneDX / Syft', 'What is inside the artifact?', 'Qué contiene el artefacto.'],
  ['Cosign / Sigstore signing', 'Firma Cosign / Sigstore', 'Prove who produced it.', 'Probar quién lo produjo.'],
  ['SLSA provenance', 'Procedencia SLSA', 'Bind artifact to its build.', 'Ligar artefacto y build.'],
  ['Container / secret scanning', 'Escaneo de contenedor / secretos', 'Shrink the supply-chain blast radius.', 'Reducir el radio de impacto.'],
]

const family9: CatalogItem[] = [
  ['Entra workload identity', 'Workload identity de Entra', 'A short-lived identity per workflow.', 'Una identidad corta por workflow.'],
  ['Least privilege / OAuth scopes', 'Mínimo privilegio / scopes OAuth', 'Only the capability needed now.', 'Solo la capacidad necesaria ahora.'],
  ['GitHub App permissions', 'Permisos de GitHub App', 'Narrow repository authority.', 'Autoridad acotada sobre el repo.'],
  ['Read-only filesystem', 'Filesystem de solo lectura', 'The agent cannot rewrite policy.', 'El agente no puede reescribir la política.'],
  ['Network egress policy', 'Política de egress de red', 'Limit exfiltration and tool reach.', 'Limitar exfiltración y alcance.'],
  ['OCI sandbox / seccomp', 'Sandbox OCI / seccomp', 'Process and syscall containment.', 'Contención de proceso y syscalls.'],
  ['MCP authorization', 'Autorización MCP', 'A tool call is an authority decision.', 'Una llamada a tool es una decisión de autoridad.'],
  ['Secrets outside the agent', 'Secretos fuera del agente', 'Mediate access, do not hand over keys.', 'Mediar el acceso, no entregar claves.'],
]

const family10: CatalogItem[] = [
  ['PreToolUse', 'PreToolUse', 'Inspect before a tool action.', 'Inspeccionar antes de una acción.'],
  ['PostToolUse', 'PostToolUse', 'Record and evaluate the result.', 'Registrar y evaluar el resultado.'],
  ['Stop', 'Stop', 'Verify before accepting “done”.', 'Verificar antes de aceptar «hecho».'],
  ['Exit code 2', 'Código de salida 2', 'Block the action in the host.', 'Bloquear la acción en el host.'],
  ['Trusted executor', 'Ejecutor de confianza', 'Run tests directly, capture status.', 'Ejecutar tests directamente, capturar estado.'],
  ['MCP tool mediation', 'Mediación de tools MCP', 'Allow, deny, log, or escalate.', 'Permitir, denegar, registrar o escalar.'],
  ['No piped verdicts', 'Sin veredictos por pipe', 'Text matching is not proof of pipefail.', 'Detectar texto no prueba pipefail.'],
  ['Action ledger', 'Ledger de acciones', 'Bind intent, call, result and actor.', 'Ligar intención, llamada, resultado y actor.'],
]

const family11: CatalogItem[] = [
  ['Iteration / time / token budget', 'Presupuesto de iteraciones / tiempo / tokens', 'Autonomy has a finite envelope.', 'La autonomía tiene un límite finito.'],
  ['Tool-call and cost budget', 'Presupuesto de tools y coste', 'Stop runaway spend.', 'Parar gasto descontrolado.'],
  ['Retry with backoff', 'Retry con backoff', 'Recovery without a hot loop.', 'Recuperar sin un bucle caliente.'],
  ['Circuit breaker', 'Circuit breaker', 'Open after repeated failure.', 'Abrir tras fallos repetidos.'],
  ['Checkpoint / resumable workflow', 'Checkpoint / workflow reanudable', 'Pause without losing evidence.', 'Pausar sin perder evidencia.'],
  ['Safe Outputs', 'Safe Outputs', 'Agent proposes; a trusted process executes.', 'El agente propone; un proceso fiable ejecuta.'],
  ['Human escalation', 'Escalado a una persona', 'Unresolved uncertainty has an owner.', 'La incertidumbre tiene responsable.'],
]

const family12: CatalogItem[] = [
  ['Branch protection / rulesets', 'Branch protection / rulesets', 'Server-side transition control.', 'Control de transición en servidor.'],
  ['Required status checks', 'Status checks obligatorios', 'Evidence required before merge.', 'Evidencia necesaria antes de merge.'],
  ['CODEOWNERS / four eyes', 'CODEOWNERS / cuatro ojos', 'Sensitive paths need an owner.', 'Las rutas sensibles necesitan dueño.'],
  ['Merge queue', 'Merge queue', 'Re-test the candidate at integration.', 'Re-testear el candidato al integrar.'],
  ['Signed commits / tags', 'Commits / tags firmados', 'Identity and artifact provenance.', 'Identidad y procedencia del artefacto.'],
  ['Deployment approvals', 'Aprobaciones de despliegue', 'Delivery is a separate authority.', 'Entregar es otra autoridad.'],
  ['GitHub / Azure DevOps policies', 'Políticas GitHub / Azure DevOps', 'Name the enforcement surface.', 'Nombrar la superficie de enforcement.'],
]

const family13: CatalogItem[] = [
  ['OpenTelemetry traces', 'Trazas OpenTelemetry', 'Follow the request and tool call.', 'Seguir request y tool call.'],
  ['Structured logs / tool audit', 'Logs estructurados / auditoría de tools', 'Arguments, results, actor.', 'Argumentos, resultados, actor.'],
  ['Model and prompt version', 'Versión de modelo y prompt', 'Know what actually ran.', 'Saber qué se ejecutó.'],
  ['Cost / resource monitoring', 'Monitorización de coste / recursos', 'Spot saturation and spend.', 'Detectar saturación y gasto.'],
  ['SLOs / error budgets', 'SLOs / error budgets', 'Bound acceptable failure.', 'Acotar fallo aceptable.'],
  ['Anomaly detection', 'Detección de anomalías', 'A probabilistic signal can still trigger a hard stop.', 'Una señal probabilística puede parar en duro.'],
  ['Admission / runtime authorisation', 'Admisión / autorización runtime', 'Deny an unsafe deployment or action.', 'Denegar despliegue o acción insegura.'],
  ['Containment / rollback', 'Contención / rollback', 'Limit blast radius and recover.', 'Limitar impacto y recuperar.'],
  ['Evidence retention', 'Retención de evidencia', 'Keep what an audit needs.', 'Guardar lo que necesita una auditoría.'],
]

const family14: CatalogItem[] = [
  ['Protected verification policy', 'Política de verificación protegida', 'The candidate cannot redefine acceptance.', 'El candidato no redefine la aceptación.'],
  ['Protected tests and analyzers', 'Tests y analizadores protegidos', 'A green result survives the diff.', 'El verde sobrevive al diff.'],
  ['Independent runner', 'Runner independiente', 'The verifier is outside the agent’s write scope.', 'El verificador queda fuera del write scope.'],
  ['Evidence bound to commit', 'Evidencia ligada al commit', 'No stale result for new code.', 'No hay resultado viejo para código nuevo.'],
  ['Artifact and review binding', 'Binding de artefacto y review', 'Review and bytes are the same candidate.', 'Review y bytes son el mismo candidato.'],
  ['Scoped / expiring exceptions', 'Excepciones acotadas / con caducidad', 'A bypass has an owner and an end.', 'Un bypass tiene dueño y fin.'],
  ['Compensating controls', 'Controles compensatorios', 'Risk stays visible during an exception.', 'El riesgo sigue visible durante la excepción.'],
  ['Guardrail regression tests', 'Tests de regresión de guardarraíles', 'Upgrades cannot silently weaken policy.', 'Una actualización no debilita la política en silencio.'],
  ['Host-side validation', 'Validación en el host', 'The environment checks the checker.', 'El entorno comprueba al comprobador.'],
]

export const scenes: Scene[] = [
  { id: 'event-cover', act: 0, kind: 'slide', title: ['OutRun: guardrails for coding agents', 'OutRun: guardarraíles para agentes de código'], steps: 0, layout: 'event-cover', content: t => <div className="event-cover"><img className="event-cover-art" src="/netcoreconf-cover.jpg" alt="" /><div className="event-cover-copy"><h1>OutRun</h1><p className="event-cover-subtitle">{t('Guardrails for coding agents', 'Guardarraíles para agentes de código')}</p><p className="event-cover-speakers">Juan G. Carmona · Andoni Santamaria</p></div></div> },
  { id: 'sponsors', act: 0, kind: 'slide', title: ['Sponsors', 'Patrocinadores'], steps: 0, layout: 'sponsors', content: () => <img className="sponsors-art" src="/netcoreconf-sponsors.jpg" alt="NetCoreConf sponsors: Inkoova, Intelequia, NTT DATA, Tokiota, V-Valley, Awale, Plain Concepts, Lidl, SCRM, and Sessionize." /> },
  { id: 'title', act: 0, kind: 'scene', title: ['OutRun: guardrails for coding agents', 'OutRun: guardarraíles para agentes de código'], steps: 0, layout: 'cover', shot: () => ({ form: 'start', end: 10 }), content: () => null },
  { id: 'mission', act: 0, kind: 'slide', title: ['One change. Eight failure modes.', 'Un cambio. Ocho formas de fallar.'], steps: 2, layout: 'full', content: t => <><h2>{t('One change. Eight failure modes.', 'Un cambio. Ocho formas de fallar.')}</h2><div className="story-board"><div className="mission-card"><small>MISSION 01</small><h3>{t('Add GET /invoices/{id}', 'Añadir GET /invoices/{id}')}</h3><p>{t('An agent gets the requirement, writes the endpoint, tests it and prepares delivery.', 'Un agente recibe el requisito, escribe el endpoint, lo prueba y prepara la entrega.')}</p><Code lang="csharp" file="Features/Invoices/GetInvoice.cs" className="mid" lines={['public async Task<InvoiceDto?> Handle(', '    GetInvoice query, CancellationToken ct)', '{', '    return await db.Invoices', '        .SingleOrDefaultAsync(x => x.Id == query.Id, ct);', '}']} /></div><div className="failure-ladder"><At at={1}><b>01 · {t('Wrong business intent', 'Intención de negocio equivocada')}</b></At><At at={1}><b>02 · {t('Architecture crossed', 'Arquitectura cruzada')}</b></At><At at={1}><b>03 · {t('Tenant data exposed', 'Datos de otro tenant')}</b></At><At at={2}><b>04 · {t('Dependency vulnerable', 'Dependencia vulnerable')}</b></At><At at={2}><b>05 · {t('Unauthorized action', 'Acción no autorizada')}</b></At><At at={2}><b>06 · {t('Tests weakened', 'Tests debilitados')}</b></At><At at={2}><b>07 · {t('Agent loops', 'El agente entra en bucle')}</b></At><At at={2}><b>08 · {t('Bad bytes reach prod', 'Malos bytes llegan a producción')}</b></At></div></div></> },
  { id: 'first-crash', act: 1, kind: 'scene', title: ['The green build still crashes', 'La build verde aún se estrella'], steps: 0, layout: 'caption', shot: () => ({ form: 'paint', traffic: [{ at: 1, outcome: 'crash' }], end: 'crash' }), content: t => <Caption kind="soft">{t('Perfect paint. Wrong invoice. Crash.', 'Pintura perfecta. Factura equivocada. Choque.')}</Caption> },
  { id: 'axes', act: 1, kind: 'slide', title: ['Two axes, one road', 'Dos ejes, una carretera'], steps: 3, layout: 'full', content: t => <><h2>{t('Two axes, one road', 'Dos ejes, una carretera')}</h2><p className="lead">{t('Determinism describes how we decide. Enforcement describes what happens when the answer is no.', 'El determinismo describe cómo decidimos. El enforcement describe qué pasa cuando la respuesta es no.')}</p><div className="guardrail-matrix"><div className="matrix-corner">{t('Evaluation ↓ / Enforcement →', 'Evaluación ↓ / Enforcement →')}</div><div className="matrix-head soft">{t('Soft · guides', 'Blando · guía')}</div><div className="matrix-head hard">{t('Hard · refuses', 'Duro · rechaza')}</div><At at={1} className="matrix-label">{t('Deterministic', 'Determinista')}</At><At at={1} className="matrix-cell soft"><b>warning</b><span>Roslyn diagnostic, non-blocking analyzer</span></At><At at={1} className="matrix-cell hard"><b>required build</b><span>analyzer at error, required architecture test</span></At><At at={2} className="matrix-label">{t('Probabilistic', 'Probabilística')}</At><At at={2} className="matrix-cell soft"><b>AI review</b><span>comments and suggestions</span></At><At at={2} className="matrix-cell hard"><b>mandatory evaluator</b><span>AI gate can block—and can still be wrong</span></At><At at={3} className="matrix-label">{t('Human', 'Humana')}</At><At at={3} className="matrix-cell soft"><b>advice</b><span>architecture conversation</span></At><At at={3} className="matrix-cell hard"><b>approval</b><span>named authority for release or risk</span></At></div></> },
  { id: 'thesis', act: 1, kind: 'slide', title: ['What we are building', 'Lo que estamos construyendo'], steps: 2, layout: 'center', content: t => <div className="statement"><Thesis t={t} /><At at={1}><p className="lead">{t('The goal is not deterministic agents. It is acceptable consequences when the agent is not deterministic.', 'El objetivo no es que el agente sea determinista. Es que sus consecuencias sean aceptables aunque no lo sea.')}</p></At><At at={2}><p className="punch">{t('Back to the invoice.', 'Volvamos a la factura.')}</p></At></div> },

  // Act II — paint: families 1–4.
  { id: 'family-context', act: 2, kind: 'slide', title: ['01 · Instructions and context', '01 · Instrucciones y contexto'], steps: 4, layout: 'full', content: t => <><h2>01 · {t('Instructions and context', 'Instrucciones y contexto')}</h2><p className="lead">{t('Paint makes the acceptable path visible before the agent moves.', 'La pintura hace visible el camino aceptable antes de que el agente se mueva.')}</p><Catalog t={t} items={family1} kind="soft" cols={4} /><At at={4}><p className="lead amber">{t('A rule in Markdown is still a sign. It can guide the handler—and the handler can still compile after ignoring it.', 'Una regla en Markdown sigue siendo una señal. Puede guiar al handler—y el handler puede compilar aunque la ignore.')}</p></At></> },
  { id: 'family-product', act: 2, kind: 'slide', title: ['02 · Product intent becomes checkable', '02 · La intención de producto se puede comprobar'], steps: 3, layout: 'full', content: t => <><h2>02 · {t('Product intent becomes checkable', 'La intención de producto se puede comprobar')}</h2><div className="spec-board"><Code lang="markdown" file="invoice.spec.md" className="mid" lines={['# Get invoice', '- actor: tenant-member', '- rule: invoice.tenantId == caller.tenantId', '- non-goal: cross-tenant lookup', '- acceptance: 404 for another tenant', '- trace: product.invoice.read']} /><Catalog t={t} items={family2} kind="soft" cols={2} from={1} /></div><At at={2}><p className="lead amber">{t('PDaC and ProductShape can validate conformance. A valid spec is not proof that the business decision was correct.', 'PDaC y ProductShape pueden validar conformidad. Una spec válida no demuestra que la decisión de negocio sea correcta.')}</p></At></> },
  { id: 'family-probabilistic', act: 2, kind: 'slide', title: ['03 · Judgment where predicates run out', '03 · Juicio donde se acaba el predicado'], steps: 3, layout: 'full', content: t => <><h2>03 · {t('Judgment where predicates run out', 'Juicio donde se acaba el predicado')}</h2><Flow nodes={[[<><small>{t('implement', 'implementar')}</small><b>small model</b></>, 'soft'], [<><small>{t('evaluate', 'evaluar')}</small><b>independent reviewer</b></>, 'soft'], [<><small>{t('prove', 'demostrar')}</small><b>{t('deterministic checks', 'checks deterministas')}</b></>, 'hard'], [<><small>{t('escalate', 'escalar')}</small><b>{t('unresolved risk', 'riesgo sin resolver')}</b></>, 'amber']]} /><Catalog t={t} items={family3} kind="soft" cols={5} from={1} /><At at={3}><p className="lead amber">{t('Useful for what is hard to formalise; not a substitute for executable evidence.', 'Útil para lo difícil de formalizar; no sustituye a la evidencia ejecutable.')}</p></At></> },
  { id: 'family-human', act: 2, kind: 'slide', title: ['04 · Human authority is a control', '04 · La autoridad humana es un control'], steps: 2, layout: 'full', content: t => <><h2>04 · {t('Human authority is a control', 'La autoridad humana es un control')}</h2><div className="authority-map"><StoryCard kind="amber" title={t('Decides intent', 'Decide la intención')} body={t('Product owner accepts the business meaning.', 'El responsable de producto acepta el significado de negocio.')} /><StoryCard kind="amber" title={t('Approves risk', 'Aprueba el riesgo')} body={t('Architecture and security own the exceptions.', 'Arquitectura y seguridad son dueños de las excepciones.')} /><StoryCard kind="hard" title={t('Authorises delivery', 'Autoriza la entrega')} body={t('A named person can refuse production.', 'Una persona identificada puede denegar producción.')} /></div><Catalog t={t} items={family4} kind="amber" cols={4} from={1} /><At at={2}><p className="lead amber">{t('Human approval is not correctness. It is authority, accountability and interpretation.', 'La aprobación humana no es corrección. Es autoridad, responsabilidad e interpretación.')}</p></At></> },

  // Act III — build the road: families 5–8.
  { id: 'family-compiler', act: 3, kind: 'slide', title: ['05 · The compiler rejects the shape', '05 · El compilador rechaza la forma'], steps: 3, layout: 'full', content: t => <><h2>05 · {t('The compiler rejects the shape', 'El compilador rechaza la forma')}</h2><div className="code-pair narrative-code"><Code lang="xml" file="Directory.Build.props" className="mid" mark={[2, 3, 5]} lines={['<PropertyGroup>', '  <Nullable>enable</Nullable>', '  <TreatWarningsAsErrors>true</TreatWarningsAsErrors>', '  <EnableNETAnalyzers>true</EnableNETAnalyzers>', '  <EnforceCodeStyleInBuild>true</EnforceCodeStyleInBuild>', '</PropertyGroup>']} /><Code lang="csharp" file="GetInvoice.cs · illustrative" className="mid blocked" mark={[5]} lines={['var invoice = await db.Invoices', '    .SingleOrDefaultAsync(x => x.Id == id, ct);', '', 'return invoice.TenantId == callerTenant', '    ? Map(invoice)', '    : null; // CS8602 can be a hard failure']} /></div><Catalog t={t} items={family5} kind="hard" cols={5} from={1} /><At at={3}><p className="lead amber">{t('The mechanism is not inherently hard. The build policy that rejects its result is.', 'El mecanismo no es inherentemente duro. Lo es la política de build que rechaza su resultado.')}</p></At></> },
  { id: 'family-architecture', act: 3, kind: 'slide', title: ['06 · Architecture is an executable graph', '06 · La arquitectura es un grafo ejecutable'], steps: 3, layout: 'full', content: t => <><h2>06 · {t('Architecture is an executable graph', '06 · La arquitectura es un grafo ejecutable')}</h2><div className="architecture-map"><div className="arch-node ok">Invoices.Api<small>allowed → Invoices.Application</small></div><div className="arch-node ok">Invoices.Application<small>allowed → Contracts</small></div><div className="arch-node hard">Invoices.Api<small>forbidden → Billing.Infrastructure</small></div><div className="arch-node amber">Lighthouse<small>LH1001 · LH1002</small></div><div className="arch-arrow a1">→</div><div className="arch-arrow a2">→</div><div className="arch-arrow a3">×</div></div><Catalog t={t} items={family6} kind="hard" cols={4} from={1} /><At at={3}><p className="lead amber">{t('A diagram explains the boundary. NetArchTest, ArchUnitNET or Roslyn can make the boundary refuse.', 'Un diagrama explica el límite. NetArchTest, ArchUnitNET o Roslyn pueden hacer que el límite rechace.')}</p></At></> },
  { id: 'tenant-leak', act: 3, kind: 'scene', title: ['The invoice crosses tenants', 'La factura cruza tenants'], steps: 0, layout: 'caption', shot: () => ({ form: 'stonesScene', traffic: [{ at: 1, outcome: 'scrape', mark: true }], end: 'pass' }), content: t => <Caption kind="hard">{t('Green build. Wrong tenant. The road needs tests.', 'Build verde. Tenant equivocado. La carretera necesita tests.')}</Caption> },
  { id: 'family-testing', act: 3, kind: 'slide', title: ['07 · Test the road, not just the happy path', '07 · Testear la carretera, no solo el camino feliz'], steps: 3, layout: 'full', content: t => <><h2>07 · {t('Test the road, not just the happy path', 'Testear la carretera, no solo el camino feliz')}</h2><div className="test-constellation"><div className="test-core">{t('invoice tenant rule', 'regla de tenant de factura')}</div><div className="test-orbit o1">xUnit</div><div className="test-orbit o2">WebApplicationFactory</div><div className="test-orbit o3">Testcontainers</div><div className="test-orbit o4">PactNet</div><div className="test-orbit o5">FsCheck</div><div className="test-orbit o6">Stryker.NET</div><div className="test-orbit o7">SharpFuzz</div><div className="test-orbit o8">Z3 · TLA+</div></div><Catalog t={t} items={family7} kind="hard" cols={5} from={1} /><At at={3}><p className="lead amber">{t('Mutation testing asks the useful question: if the tenant check disappears, does anything turn red?', 'Mutation testing hace la pregunta útil: si desaparece el check del tenant, ¿algo se pone rojo?')}</p></At></> },
  { id: 'family-supply-chain', act: 3, kind: 'slide', title: ['08 · The dependency is part of the change', '08 · La dependencia forma parte del cambio'], steps: 3, layout: 'full', content: t => <><h2>08 · {t('The dependency is part of the change', 'La dependencia forma parte del cambio')}</h2><div className="supply-pipeline"><span>NuGet</span><i>locked restore</i><i>Audit / SCA</i><i>SAST</i><i>SBOM</i><i>sign</i><b>admit</b></div><div className="supply-notes"><StoryCard kind="hard" title="packages.lock.json" body={t('Reproducible graph, not “latest that resolves”.', 'Grafo reproducible, no «lo último que resuelva».')} /><StoryCard kind="amber" title="CycloneDX · Cosign · SLSA" body={t('Inventory, identity and provenance are different claims.', 'Inventario, identidad y procedencia son afirmaciones distintas.')} /></div><Catalog t={t} items={family8} kind="hard" cols={4} from={1} /><At at={3}><p className="lead amber">{t('A scan reports. A policy rejects. A signed artifact proves a different property again.', 'Un scan informa. Una política rechaza. Un artefacto firmado demuestra otra propiedad.')}</p></At></> },

  // Act IV — authority: families 9–11.
  { id: 'family-identity', act: 4, kind: 'slide', title: ['09 · Who has the keys?', '09 · ¿Quién tiene las llaves?'], steps: 3, layout: 'full', content: t => <><h2>09 · {t('Who has the keys?', '¿Quién tiene las llaves?')}</h2><div className="trust-rings"><div className="ring r4">{t('infrastructure', 'infraestructura')}<div className="ring r3">{t('network / filesystem', 'red / filesystem')}<div className="ring r2">{t('process / sandbox', 'proceso / sandbox')}<div className="ring r1">{t('agent', 'agente')}<span>invoice change</span></div></div></div></div><div className="trust-side"><b>{t('Authority is layered', 'La autoridad tiene capas')}</b><Chips kind="hard" items={['Entra workload identity', 'least privilege', 'OAuth scopes', 'GitHub App', 'read-only FS', 'network egress', 'MCP authorization']} /></div></div><Catalog t={t} items={family9} kind="hard" cols={4} from={1} /><At at={3}><p className="lead amber">{t('A deny rule narrows a command. It does not become a security boundary by being required.', 'Una regla deny acota un comando. No se convierte en frontera de seguridad por ser obligatoria.')}</p></At></> },
  { id: 'family-hooks', act: 4, kind: 'slide', title: ['10 · Hooks mediate actions', '10 · Los hooks median acciones'], steps: 3, layout: 'full', content: t => <><h2>10 · {t('Hooks mediate actions', 'Los hooks median acciones')}</h2><div className="hook-lane"><Code lang="javascript" file="PreToolUse · illustrative" className="mid" lines={['if (tool === "git.push" && branch === "main") {', '  deny("protected branch");', '  process.exit(2);', '}', 'return { continue: true };']} /><div className="hook-arrow">→</div><div className="hook-decision"><small>{t('host decides', 'decide el host')}</small><b>{t('allow · deny · log · escalate', 'permitir · denegar · registrar · escalar')}</b><span>{t('A hook intercepts; the trusted host enforces.', 'Un hook intercepta; el host fiable aplica.')}</span></div></div><Catalog t={t} items={family10} kind="hard" cols={4} from={1} /><At at={3}><p className="lead amber">{t('The regex hook is a useful teaching example, not an integrity boundary. Run the verification command directly and capture its exit status.', 'El hook con regex es un ejemplo didáctico, no una frontera de integridad. Ejecuta directamente la verificación y captura su código de salida.')}</p></At></> },
  { id: 'family-autonomy', act: 4, kind: 'slide', title: ['11 · Useful autonomy has a budget', '11 · La autonomía útil tiene presupuesto'], steps: 3, layout: 'full', content: t => <><h2>11 · {t('Useful autonomy has a budget', 'La autonomía útil tiene presupuesto')}</h2><div className="budget-loop"><div className="budget-step">plan</div><div className="budget-step">edit</div><div className="budget-step">verify</div><div className="budget-step">repair</div><div className="budget-stop">{t('circuit breaker', 'circuit breaker')}<small>3 retries · 20 min · € limit</small></div><div className="budget-arrow">↺</div></div><div className="autonomy-row"><StoryCard kind="soft" title={t('Safe Outputs', 'Safe Outputs')} body={t('The agent proposes. A trusted process executes.', 'El agente propone. Un proceso fiable ejecuta.')} /><StoryCard kind="hard" title={t('Escalate', 'Escalar')} body={t('Unresolved uncertainty becomes a human decision.', 'La incertidumbre se convierte en decisión humana.')} /></div><Catalog t={t} items={family11} kind="amber" cols={4} from={1} /><At at={3}><p className="lead amber">{t('Stopping is not failure. Unbounded correction is not autonomy; it is an incident with a loop.', 'Parar no es fallar. La corrección sin límites no es autonomía; es un incidente con un bucle.')}</p></At></> },
  { id: 'officer', act: 4, kind: 'scene', title: ['The officer has the keys', 'El agente de tráfico tiene las llaves'], steps: 0, layout: 'caption', shot: () => ({ form: 'stop', traffic: [{ at: 1, outcome: 'assist' }], end: 'halt' }), content: t => <Caption kind="hard">{t('The agent can propose. Someone else can stop.', 'El agente puede proponer. Alguien más puede parar.')}</Caption> },

  // Act V — protect proof: families 12–14.
  { id: 'family-delivery', act: 5, kind: 'slide', title: ['12 · Delivery is another authority', '12 · Entregar es otra autoridad'], steps: 3, layout: 'full', content: t => <><h2>12 · {t('Delivery is another authority', 'Entregar es otra autoridad')}</h2><div className="delivery-pipeline"><div><small>candidate</small><b>commit</b></div><div><small>server</small><b>required CI</b></div><div><small>ownership</small><b>CODEOWNERS</b></div><div><small>integration</small><b>merge queue</b></div><div><small>release</small><b>approval</b></div></div><Catalog t={t} items={family12} kind="hard" cols={4} from={1} /><At at={2}><p className="lead amber">{t('Required CI closes an integration path. It does not authorise arbitrary Git operations, credentials, network access or exfiltration.', 'La CI obligatoria cierra una ruta de integración. No autoriza operaciones Git arbitrarias, credenciales, red ni exfiltración.')}</p></At><At at={3}><p className="lead">{t('Server-side policy is where the merge decision belongs.', 'La política en servidor es donde pertenece la decisión de merge.')}</p></At></> },
  { id: 'family-runtime', act: 5, kind: 'slide', title: ['13 · Runtime tells us what happened', '13 · Runtime nos dice qué pasó'], steps: 3, layout: 'full', content: t => <><h2>13 · {t('Runtime tells us what happened', 'Runtime nos dice qué pasó')}</h2><div className="runtime-map"><div className="runtime-source">{t('agent action', 'acción del agente')}</div><div className="runtime-line">→</div><div className="runtime-source">{t('service request', 'request al servicio')}</div><div className="runtime-line">→</div><div className="runtime-source">{t('deployment', 'despliegue')}</div><div className="runtime-line">→</div><div className="runtime-source hard">{t('contain / rollback', 'contener / rollback')}</div></div><Catalog t={t} items={family13} kind="amber" cols={5} from={1} /><At at={3}><p className="lead amber">{t('A trace tells. A metric describes. A guardrail decides: allow, reject, contain, roll back or escalate.', 'Una traza cuenta. Una métrica describe. Un guardarraíl decide: permitir, rechazar, contener, revertir o escalar.')}</p></At></> },
  { id: 'family-meta', act: 5, kind: 'slide', title: ['14 · Guard the thing that judges', '14 · Vigilar lo que juzga'], steps: 3, layout: 'full', content: t => <><h2>14 · {t('Guard the thing that judges', 'Vigilar lo que juzga')}</h2><div className="diff-pair"><Code lang="csharp" file="candidate diff · bad" className="mid blocked" lines={['[Fact]', 'public async Task RejectsOtherTenant()', '{', '-   await Assert.ThrowsAsync<Forbidden>(...', '+   return; // “make the test pass”', '}']} /><Code lang="csharp" file="trusted verification · good" className="mid allowed" lines={['[Fact]', 'public async Task RejectsOtherTenant()', '{', '    await Assert.ThrowsAsync<Forbidden>(...', '        () => api.GetInvoice(otherTenant));', '}']} /></div><Catalog t={t} items={family14} kind="hard" cols={5} from={1} /><At at={3}><p className="lead amber">{t('A green result is evidence only when the candidate could not rewrite the question, the runner or the binding.', 'Un resultado verde solo es evidencia si el candidato no pudo reescribir la pregunta, el runner ni el binding.')}</p></At></> },
  { id: 'stop-hook', act: 5, kind: 'slide', title: ['Termination is not acceptance', 'Terminar no es aceptar'], steps: 2, layout: 'full', content: t => <><h2>{t('Termination is not acceptance', 'Terminar no es aceptar')}</h2><div className="stop-story"><Code lang="javascript" file="Stop hook · bounded loop" className="mid" lines={['const result = runTrusted("dotnet test --no-build");', 'if (result.exitCode !== 0 && !stop_hook_active) {', '  process.exit(2); // keep working', '}', 'process.exit(result.exitCode); // can still finish red']} /><div className="stop-meaning"><b>{t('Correct claim', 'Afirmación correcta')}</b><p>{t('The hook can keep the agent working after a failing test. It does not prove that the final process cannot terminate unsuccessfully.', 'El hook puede mantener al agente trabajando tras un test fallido. No demuestra que el proceso final no pueda terminar sin éxito.')}</p><div className="pipeline"><i>termination</i><span>≠</span><i className="fail">acceptance</i></div></div></div><At at={1}><p className="lead amber">{t('Acceptance belongs to a trusted workflow that checks the exit status and binds evidence to the candidate.', 'La aceptación pertenece a un flujo fiable que comprueba el código de salida y liga la evidencia al candidato.')}</p></At><At at={2}><p className="lead">{t('Protect the verifier. Then trust the result.', 'Protege al verificador. Entonces confía en el resultado.')}</p></At></> },
  { id: 'trusted-evidence', act: 5, kind: 'slide', title: ['Evidence has a chain of custody', 'La evidencia tiene cadena de custodia'], steps: 3, layout: 'full', content: t => <><h2>{t('Evidence has a chain of custody', 'La evidencia tiene cadena de custodia')}</h2><Flow nodes={[[t('authorised requirement', 'requisito autorizado'), 'soft'], [t('candidate commit', 'commit candidato'), ''], [t('trusted runner', 'runner fiable'), 'hard'], [t('fresh results', 'resultados frescos'), 'hard'], [t('artifact binding', 'binding del artefacto'), 'hard'], [t('integration decision', 'decisión de integración'), 'ok']]} /><At at={1}><Chips kind="hard" items={[t('protected tests', 'tests protegidos'), t('protected config', 'config protegida'), t('independent runner', 'runner independiente'), t('commit hash', 'hash del commit'), t('artifact digest', 'digest del artefacto'), t('review freshness', 'freshness de review')]} /></At><At at={2}><p className="lead amber">{t('Changing acceptance criteria is a sensitive change. It needs its own authority and evidence.', 'Cambiar los criterios de aceptación es un cambio sensible. Necesita su propia autoridad y evidencia.')}</p></At><At at={3}><p className="lead">{t('The checker is part of the threat model.', 'El comprobador forma parte del threat model.')}</p></At></> },

  // Act VI — orient the audience and close the road.
  { id: 'defence-in-depth', act: 6, kind: 'slide', title: ['The whole road', 'Toda la carretera'], steps: 2, layout: 'full', content: t => <><h2>{t('The whole road', 'Toda la carretera')}</h2><div className="defence-map"><div className="defence-spine"><span>intent</span><span>context</span><span>harness</span><span>code</span><span>verify</span><span>deliver</span><span>runtime</span></div><div className="defence-rail top">{t('independent authority', 'autoridad independiente')}</div><div className="defence-rail bottom">{t('evidence · audit · observability · human accountability', 'evidencia · auditoría · observabilidad · responsabilidad humana')}</div></div><At at={1}><p className="lead">{t('Every new guardrail is a point on the same road, not a replacement for the others.', 'Cada guardarraíl nuevo es un punto de la misma carretera, no un sustituto de los demás.')}</p></At><At at={2}><Chips kind="amber" items={['14 families', 'one invoice change', 'defence in depth', 'residual risk is explicit']} /></At></> },
  { id: 'maturity', act: 6, kind: 'slide', title: ['Proposed is not enforced', 'Propuesto no es aplicado'], steps: 4, layout: 'full', content: t => <><h2>{t('Proposed is not enforced', 'Propuesto no es aplicado')}</h2><div className="maturity-ladder"><div><b>01</b><strong>{t('Proposed', 'Propuesto')}</strong><span>{t('we named the barrier', 'hemos nombrado la barrera')}</span></div><div><b>02</b><strong>{t('Configured', 'Configurado')}</strong><span>{t('it exists in the repo', 'existe en el repo')}</span></div><div><b>03</b><strong>{t('Executed', 'Ejecutado')}</strong><span>{t('evidence says it ran', 'la evidencia dice que corrió')}</span></div><div><b>04</b><strong>{t('Enforced', 'Aplicado')}</strong><span>{t('failure blocks the operation', 'el fallo bloquea la operación')}</span></div></div><At at={1}><p className="lead">{t('Ask the uncomfortable question: did we deliberately test that it rejects a violation?', 'Pregunta incómoda: ¿hemos probado a propósito que rechaza una violación?')}</p></At><At at={4}><p className="lead amber">{t('The catalog is vocabulary. Enforcement is a behaviour you can observe.', 'El catálogo es vocabulario. El enforcement es un comportamiento observable.')}</p></At></> },
  { id: 'black-spot', act: 6, kind: 'scene', title: ['The black spot', 'El punto negro'], steps: 1, layout: 'caption', shot: step => step ? { form: 'steelAlone', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' } : { form: 'blackSpot', traffic: [{ at: 1, outcome: 'crash', mark: true }], end: 'crash' }, content: t => <><At at={0} className="caption soft"><p>{t('Same bend. Same failure.', 'Misma curva. Mismo fallo.')}</p></At><At at={1} className="caption hard"><p>{t('That is where the next barrier goes.', 'Ahí va el siguiente guardarraíl.')}</p></At></> },
  { id: 'where-next', act: 6, kind: 'slide', title: ['Where should the next barrier go?', '¿Dónde debe ir el siguiente guardarraíl?'], steps: 2, layout: 'full', content: t => <><h2>{t('Where should the next barrier go?', '¿Dónde debe ir el siguiente guardarraíl?')}</h2><div className="risk-wheel"><span>severity</span><span>frequency</span><span>blast radius</span><span>reversibility</span><span>detectability</span><span>developer friction</span><span>formalisation</span><span>residual risk</span></div><At at={1}><table className="rules hard big"><thead><tr><th>{t('Recurring failure', 'Fallo recurrente')}</th><th>{t('Next question', 'Siguiente pregunta')}</th></tr></thead><tbody><tr><td>{t('wrong tenant', 'tenant equivocado')}</td><td>{t('negative test, authorization policy, runtime check?', '¿test negativo, política de autorización, check runtime?')}</td></tr><tr><td>{t('agent loops', 'el agente entra en bucle')}</td><td>{t('which budget or circuit breaker is missing?', '¿qué presupuesto o circuit breaker falta?')}</td></tr><tr><td>{t('green can be gamed', 'el verde se puede manipular')}</td><td>{t('how is the verifier protected?', '¿cómo se protege el verificador?')}</td></tr></tbody></table></At><At at={2}><p className="lead amber">{t('Not every preference should be mandatory. Not every requirement can be fully formalised. Every important requirement still needs an appropriate verification mechanism.', 'No toda preferencia debe ser obligatoria. No todo requisito se puede formalizar por completo. Todo requisito importante necesita un mecanismo de verificación adecuado.')}</p></At></> },
  { id: 'takeaway', act: 6, kind: 'slide', title: ['Back to the invoice', 'Volvemos a la factura'], steps: 2, layout: 'center', content: t => <div className="statement"><h2 className="mid">{t('Do not ask the agent to be safe.', 'No le pidas al agente que sea seguro.')}</h2><At at={1}><p className="punch">{t('Shape it. Constrain it. Verify it. Protect the proof.', 'Guíalo. Limítalo. Verifícalo. Protege la evidencia.')}</p></At><At at={2}><p className="lead">{t('Useful autonomy, within acceptable limits.', 'Autonomía útil, dentro de límites aceptables.')}</p></At></div> },
  { id: 'references', act: 6, kind: 'slide', title: ['References and the companion catalog', 'Referencias y catálogo acompañante'], steps: 0, layout: 'full', content: t => <><h2>{t('References and the companion catalog', 'Referencias y catálogo acompañante')}</h2><ul className="refs"><li><b>Birgitta Böckeler</b> · harness engineering · <code>martinfowler.com</code></li><li><b>Claude Code</b> · hooks and permissions · <code>code.claude.com/docs</code></li><li><b>GitHub</b> · hooks, rulesets, Safe Outputs · <code>docs.github.com</code></li><li><b>OWASP</b> · LLM06 Excessive Agency · <code>genai.owasp.org</code></li><li><b>Microsoft .NET</b> · analyzers, Roslyn, NuGet Audit · <code>learn.microsoft.com</code></li><li><b>NIST / SLSA</b> · software supply chain · <code>csrc.nist.gov · slsa.dev</code></li><li><b>Our examples</b> · Lighthouse, PDaC, ProductShape · <code>github.com/juangcarmona</code></li></ul><p className="catalog-link">{t('Full catalog: every family, mechanism, example and limitation', 'Catálogo completo: cada familia, mecanismo, ejemplo y limitación')} · <code>research/guardrails-catalog.md</code></p></> },
  { id: 'contact', act: 0, kind: 'scene', title: ['Continue?', '¿Continuamos?'], steps: 0, layout: 'left', shot: () => ({ form: 'mirador' }), content: t => <div className="closing"><p className="eyebrow continue">CONTINUE?</p><QrCode value={`mailto:${EMAIL}`} /><p className="qr-note">{t('Scan to write to me', 'Escanea para escribirme')}</p><a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a><p className="links">Juan G. Carmona · Andoni Santamaria</p></div> },
]

const EMAIL = 'juan.garciacarmona@plainconcepts.com'
