import { At } from '../components'
import { QrCode } from '../QrCode'
import { Caption, Chips, DefenceMap, Group, ThesisLines, es } from '../kit'
import type { Scene } from '../sheet'

const EMAIL = 'juan.garciacarmona@plainconcepts.com'

// The black spot. Failure 8: the change reaches production. The road from commit to main and from
// main to running, the map complete, and where to put the next barrier.
export const act8: Scene[] = [
  {
    id: 'to-main', act: 8, kind: 'slide', title: ['Failure 8: from commit to main', 'Fallo 8: del commit a main'], steps: 1, layout: 'full',
    content: t => <>
      <p className="failure-tag"><b>{t('Failure', 'Fallo')} 8</b>{t('The change reaches production. First stretch: from commit to main', 'El cambio llega a producción. Primer tramo: del commit a main')}</p>
      <div className="stations">
        <Group t={t} title={['Commit', 'Commit']} items={[['Git hooks · husky', 'Hooks de Git · husky'], ['Commit conventions · commitlint', 'Convenciones · commitlint'], ['Signed commits', 'Commits firmados']]} note={['skipped with git commit ‑‑no‑verify', 'se salta con git commit ‑‑no‑verify']} />
        <Group t={t} title={['Pull request', 'Pull request']} items={[['Branch protection · rulesets', 'Rama protegida · rulesets'], ['Required reviews', 'Reviews obligatorias'], ['CODEOWNERS, when enforced', 'CODEOWNERS, si se exige'], ['Separation of duties', 'Separación de funciones'], ['Stale approvals dismissed', 'Aprobaciones que caducan'], ['Diff size limits', 'Límite de tamaño del diff'], ['Path restrictions', 'Rutas restringidas'], ['Issue traceability', 'Trazabilidad']]} note={['changed by a repo admin', 'lo cambia un admin del repo']} />
        <Group t={t} title={['CI', 'CI']} items={[['Required status checks', 'Checks obligatorios'], ['Protected workflows', 'Workflows protegidos'], ['Trusted status provenance', 'Checks de apps autorizadas']]} note={['changed by whoever edits the workflow, unless protected', 'lo cambia quien edite el workflow, si no está protegido']} />
        <Group t={t} title={['Merge', 'Merge']} items={[['Merge queue', ''], ['Verified against the integration candidate', 'Verificado contra el candidato de integración']]} />
      </div>
      <At at={1}><p className="lead amber">{t('A CI job isn’t a gate until it’s required: with no required checks on main, red warns but doesn’t stop the merge.', 'Un job de CI no es un gate hasta que es obligatorio: sin checks obligatorios en main, el rojo avisa pero no para el merge.')}</p></At>
    </>,
  },
  {
    id: 'to-prod', act: 8, kind: 'slide', title: ['From main to running', 'De main a producción'], steps: 4, layout: 'full',
    content: t => <>
      <h2>{t('From main to running', 'De main a producción')}</h2>
      <div className="stations">
        <Group t={t} at={0} title={['Artifact', 'Artefacto']} items={[['Immutable artifacts', 'Artefactos inmutables'], ['Release contracts', 'Contratos de release'], ['Signature and SBOM checked', 'Firma y SBOM verificados']]} />
        <Group t={t} at={1} title={['Deploy', 'Desplegar']} items={[['Environment approvals', 'Aprobación de entornos'], ['Admission policies', 'Políticas de admisión'], ['Progressive delivery', 'Entrega progresiva'], ['Canary', ''], ['Feature flags', '']]} />
        <Group t={t} at={2} title={['Run', 'Ejecutar']} items={[['Runtime authorisation', 'Autorización en runtime'], ['Traces · OpenTelemetry', 'Trazas · OpenTelemetry'], ['Structured logs', 'Logs estructurados'], ['Agent traces · tool audit', 'Trazas del agente · auditoría'], ['Model version · cost per task', 'Versión del modelo · coste por tarea'], ['Resources · SLOs · error budgets', 'Recursos · SLOs · presupuesto de errores'], ['Anomaly detection', 'Detección de anomalías']]} />
        <Group t={t} at={3} title={['React', 'Reaccionar']} items={[['Automated containment', 'Contención automática'], ['Automated rollback', 'Rollback automático'], ['Evidence retention', 'Retención de evidencia']]} />
      </div>
      <At at={4}><p className="lead amber">{t('Build once, verify the artifact, promote that same artifact. A trace tells, a metric describes; a guardrail decides.', 'Construye una vez, verifica el artefacto, promueve ese mismo artefacto. Una traza cuenta, una métrica describe; un guardarraíl decide.')}</p></At>
    </>,
  },
  {
    id: 'layers', act: 8, kind: 'slide', title: ['Defence in depth', 'Defensa en profundidad'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('The whole road: defence in depth', 'Toda la carretera: defensa en profundidad')}</h2>
      <DefenceMap t={t} failures={0} />
      <At at={1}><p className="lead amber">{t('Not a pipeline: controls act before, during and after. Our synthesis, not a published taxonomy.', 'No es un pipeline: hay controles antes, durante y después. Es nuestra síntesis, no una taxonomía publicada.')}</p></At>
    </>,
  },
  {
    id: 'black-spot', act: 8, kind: 'scene', title: ['The black spot', 'El punto negro'], steps: 1, layout: 'caption',
    shot: step => step
      ? { form: 'steelAlone', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }
      : { form: 'blackSpot', traffic: [{ at: 1, outcome: 'crash', mark: true }], end: 'crash' },
    content: t => <Caption lines={[['soft', t('Again, on the same bend', 'Otra vez, en la misma curva')], ['hard', t('That’s where the steel goes', 'Ahí va la barrera')]]} />,
  },
  {
    id: 'next-barrier', act: 8, kind: 'slide', title: ['Where the next barrier goes', 'Dónde va la próxima barrera'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Where the next barrier goes', 'Dónde va la próxima barrera')}</h2>
      <Chips kind="amber" items={[t('severity', 'gravedad'), t('frequency', 'frecuencia'), t('blast radius', 'radio de impacto'), t('reversibility', 'reversibilidad'), t('detectability', 'detectabilidad'), t('false positives', 'falsos positivos'), t('enforcement cost', 'coste de aplicarlo'), t('friction', 'fricción'), t('maintainability', 'mantenibilidad'), t('can it be formalised?', '¿se puede formalizar?'), t('residual risk', 'riesgo residual')]} />
      <At at={1}>
        <table className="rules hard process tight">
          <thead><tr><th>{t('When…', 'Cuando…')}</th><th>{t('Step in the workflow', 'Paso en el flujo')}</th><th>{t('What stays', 'Lo que queda')}</th></tr></thead>
          <tbody>
            <tr><td>{t('the same review comment comes up twice', 'el mismo comentario de review sale dos veces')}</td><td>{t('turn it into a check before closing the PR', 'convertirlo en comprobación antes de cerrar el PR')}</td><td>{t('test or analyzer', 'test o analizador')}</td></tr>
            <tr><td>{t('a rule goes into AGENTS.md', 'entra una regla en AGENTS.md')}</td><td>{t('ask: can it be checked?', 'preguntar: ¿se puede comprobar?')}</td><td>{t('its check, next to it', 'su comprobación, al lado')}</td></tr>
            <tr><td>{t('the agent skips a step in a prompt', 'el agente se salta un paso de un prompt')}</td><td>{t('move the step into a script', 'pasar el paso a un script')}</td><td>{t('a script in CI', 'un script en CI')}</td></tr>
            <tr><td>{t('a', 'aparece un')} <code>#pragma</code> {t('or a', 'o un')} <code>Skip</code></td><td>{t('ask for a reason and a person', 'pedir motivo y una persona')}</td><td>{t('CI check, CODEOWNERS', 'check en CI, CODEOWNERS')}</td></tr>
          </tbody>
        </table>
      </At>
      <At at={2}><p className="lead amber">{t('Not every preference should be mandatory. Not every requirement can be formalised. Not everything formalisable is worth enforcing.', 'No toda preferencia debe ser obligatoria. No todo requisito se puede formalizar. No todo lo formalizable merece aplicarse.')}</p></At>
    </>,
  },
  {
    id: 'takeaway', act: 8, kind: 'slide', title: ['Every soft guardrail is a hard one nobody has written yet', 'Cada guardarraíl blando es uno duro que nadie ha escrito todavía'], steps: 2, layout: 'center',
    content: t => <div className="statement">
      <h2 className="mid">{es(t)
        ? <>Cada guardarraíl <span className="w-soft">blando</span> es uno <span className="w-hard">duro</span> que nadie ha escrito todavía.</>
        : <>Every <span className="w-soft">soft</span> guardrail is a <span className="w-hard">hard</span> one nobody has written yet.</>}</h2>
      <At at={1}><p className="lead">{t('Almost: some shouldn’t be, and some can’t be.', 'Casi: algunos no deben serlo, y otros no pueden.')}</p></At>
      <At at={2}><p className="lead">{t('When a rule matters enough and can be formalised, make it executable.', 'Si una regla importa lo bastante y se puede formalizar, hazla ejecutable.')}</p></At>
    </div>,
  },
  {
    id: 'principles', act: 8, kind: 'slide', title: ['Eight principles', 'Ocho principios'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('Eight failures, eight principles', 'Ocho fallos, ocho principios')}</h2>
      <ol className="principles">
        {([
          t('Guide what needs judgement.', 'Guía lo que necesita criterio.'),
          t('Enforce what can be formalised.', 'Impón lo que se puede formalizar.'),
          t('Verify independently.', 'Verifica de forma independiente.'),
          t('Constrain agent authority.', 'Limita la autoridad del agente.'),
          t('Protect what verifies.', 'Protege lo que verifica.'),
          t('Require evidence, not declarations.', 'Exige evidencia, no declaraciones.'),
          t('Escalate unresolved uncertainty.', 'Escala la incertidumbre sin resolver.'),
          t('Turn recurring failures into executable guardrails.', 'Convierte los fallos que se repiten en guardarraíles ejecutables.'),
        ]).map((line, k) => <li key={k}><i>{k + 1}</i>{line}</li>)}
      </ol>
    </>,
  },
  {
    id: 'closing-thesis', act: 8, kind: 'slide', title: ['Useful autonomy, within limits', 'Autonomía útil, dentro de límites'], steps: 3, layout: 'center',
    content: t => <div className="statement">
      <ThesisLines t={t} />
      <At at={3}><p className="lead">{t('Not maximum restriction: useful, reliable autonomy within acceptable limits.', 'No buscamos la máxima restricción: autonomía útil y fiable dentro de límites aceptables.')}</p></At>
    </div>,
  },
  {
    id: 'references', act: 8, kind: 'slide', title: ['References', 'Referencias'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('References', 'Referencias')}</h2>
      <ul className="refs">
        <li><b>OpenAI</b> · Harness Engineering <code>openai.com/index/harness-engineering</code></li>
        <li><b>Anthropic</b> · Effective harnesses for long-running agents · Harness design for long-running apps <code>anthropic.com/research</code></li>
        <li><b>Birgitta Böckeler</b> · Harness engineering for coding agent users <code>martinfowler.com/articles/harness-engineering.html</code></li>
        <li><b>Claude Code</b> · Hooks guide, permissions <code>code.claude.com/docs</code></li>
        <li><b>GitHub</b> · Copilot hooks <code>docs.github.com</code> · Agentic Workflows: Safe Outputs, Threat Detection <code>github.github.io/gh-aw</code></li>
        <li><b>OWASP</b> · GenAI Security Project, LLM06 Excessive Agency <code>genai.owasp.org</code> · AI Agent Security Cheat Sheet <code>cheatsheetseries.owasp.org</code></li>
        <li><b>NIST</b> · SSDF <code>csrc.nist.gov/Projects/ssdf</code> · <b>SLSA</b> <code>slsa.dev</code></li>
        <li><b>Microsoft</b> · .NET code analysis <code>learn.microsoft.com/dotnet/fundamentals/code-analysis</code></li>
        <li><b>AWS Security Blog</b>, 2026 · <i>Balancing speed and safety: A control framework for AI coding agents</i></li>
        <li><b>McMillan</b>, 2026 <code>arXiv 2605.10039</code> · <b>Thinking Machines</b>, 2025 · <b>Gloaguen et al.</b>, 2026 <code>arXiv 2602.11988</code></li>
        <li><b>{t('Our own work', 'Trabajo propio')}</b> · Lighthouse <code>github.com/juangcarmona/lighthouse</code> · PDaC <code>pdac.dev</code> · ProductShape · Skills <code>github.com/juangcarmona/skills</code></li>
      </ul>
      <p className="catalog-link">{t('Every guardrail in this talk, and the invoice mission you can run:', 'Todos los guardarraíles de la charla, y la misión de facturas para ejecutarla:')} github.com/juangcarmona/talk-guardrails · research/</p>
    </>,
  },
  {
    id: 'contact', act: 0, kind: 'scene', title: ['Continue?', 'Continue?'], steps: 0, layout: 'left',
    shot: () => ({ form: 'mirador' }),
    content: t => <div className="closing">
      <p className="eyebrow continue">CONTINUE?</p>
      <QrCode value={`mailto:${EMAIL}`} />
      <p className="qr-note">{t('Scan to write to me', 'Escanea para escribirme')}</p>
      <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <p className="links">Juan G. Carmona · Andoni Santamaria</p>
    </div>,
  },
]
