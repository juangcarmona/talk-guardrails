import { At, Code } from '../components'
import { Chips, Cite, Failure, Flow, Group, List, illus, real } from '../kit'
import type { Scene } from '../sheet'

// Learning to drive. Failure 1: the agent builds very well what nobody asked for. Paint is what it
// reads before it acts: product intent, context, procedures, examples. And another driver watching.
export const act2: Scene[] = [
  {
    id: 'lesson', act: 2, kind: 'scene', title: ['Failure 1: it misreads the brief', 'Fallo 1: no entiende el encargo'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'paint', traffic: [{ at: 1, outcome: 'hold' }], end: 'pass' }),
    content: t => <Failure n={1} t={t} kind="soft" what={['It misreads the brief', 'No entiende el encargo']} answer={['Paint: where to drive', 'Pintura: por dónde ir']} />,
  },
  {
    id: 'misread', act: 2, kind: 'slide', title: ['Excellent code, the wrong feature', 'Código excelente, la funcionalidad equivocada'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Excellent code, the wrong feature', 'Código excelente, la funcionalidad equivocada')}</h2>
      <div className="code-pair even">
        <Code lang="markdown" file="product/billing/rules.md" className="mid wrap soft-file" note={illus(t)} mark={[2]} lines={[
          '## BR-INV-03 · Issued invoices',
          'An issued invoice is never deleted or edited.',
          'A correction is a credit note that references it.',
        ]} />
        <At at={1}>
          <Code lang="csharp" file={t('Program.cs · the agent’s diff', 'Program.cs · el diff del agente')} className="mid" note={illus(t)} mark={[1, 3]} lines={[
            '+ app.MapDelete("/api/invoices/{id:guid}", …);',
            '+ app.MapPut("/api/invoices/{id:guid}", …);',
            '+ // full CRUD, with tests',
          ]} />
        </At>
      </div>
      <At at={2}><p className="lead amber">{t('It compiles, the tests it wrote pass, and the review sees clean code. Nobody told it what not to build.', 'Compila, los tests que escribió pasan y la review ve código limpio. Nadie le dijo qué no había que construir.')}</p></At>
    </>,
  },
  {
    id: 'lanes', act: 2, kind: 'slide', title: ['What the agent reads before it starts', 'Lo que el agente lee antes de empezar'], steps: 4, layout: 'full',
    content: t => <>
      <h2>{t('What the agent reads before it starts', 'Lo que el agente lee antes de empezar')}</h2>
      <div className="lanes">
        <Group t={t} kind="soft" at={0} title={['Product and specification', 'Producto y especificación']} items={[
          ['Product Definition as Code', ''], ['Spec-driven development', 'Desarrollo guiado por spec'], ['Acceptance criteria', 'Criterios de aceptación'], ['Business rules', 'Reglas de negocio'],
          ['Non-goals', ''], ['Definition of Ready', ''], ['Definition of Done', ''], ['Task decomposition', 'Descomposición en tareas'], ['Implementation plan', 'Plan de implementación'],
          ['Scope', 'Alcance'], ['Explicit assumptions', 'Supuestos explícitos'], ['Clarification', 'Aclaración'], ['Traceability', 'Trazabilidad'], ['Impact analysis', 'Análisis de impacto'], ['Change lifecycle', 'Ciclo de vida del cambio'],
        ]} />
        <Group t={t} kind="soft" at={1} title={['Repository instructions', 'Instrucciones del repo']} items={[
          ['System prompts', ''], ['AGENTS.md · CLAUDE.md · copilot-instructions.md', ''], ['Scoped instructions', 'Instrucciones por ámbito'], ['Coding standards', 'Estándares de código'],
          ['Architecture guidelines', 'Guías de arquitectura'], ['ADRs', ''], ['Docs as Code', ''], ['Controlled technical language', 'Lenguaje técnico controlado'],
        ]} />
        <Group t={t} kind="soft" at={2} title={['Procedures', 'Procedimientos']} items={[
          ['Skills', ''], ['Custom commands', 'Comandos propios'], ['Specialised agents', 'Agentes especializados'], ['Prompt templates', 'Plantillas de prompt'], ['Golden paths', ''],
        ]} />
        <Group t={t} kind="soft" at={3} title={['Examples and context', 'Ejemplos y contexto']} items={[
          ['Few-shot examples', 'Ejemplos few-shot'], ['Reference implementations', 'Implementaciones de referencia'], ['RAG and retrieval', 'RAG y recuperación'],
          ['Context engineering', 'Ingeniería de contexto'], ['Agent memory', 'Memoria del agente'], ['Context compaction', 'Compactación de contexto'],
        ]} />
      </div>
      <At at={4}><p className="lead amber">{t('All of it makes the right outcome likelier. None of it makes the agent read it, understand it or obey it.', 'Todo hace más probable acertar. Nada obliga al agente a leerlo, entenderlo ni obedecerlo.')}</p></At>
    </>,
  },
  {
    id: 'pdac', act: 2, kind: 'slide', title: ['From described to checked', 'De lo descrito a lo comprobado'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('From described to checked', 'De lo descrito a lo comprobado')}</h2>
      <p className="inv-head"><b>PDaC</b> · {t('actors, journeys, use cases, business rules, requirements, constraints, bounded contexts', 'actores, journeys, casos de uso, reglas de negocio, requisitos, restricciones, bounded contexts')} · <b>ProductShape</b> · {t('executable validation and conformance', 'validación y conformidad ejecutables')}</p>
      <At at={1}>
        <table className="rules hard mid">
          <thead><tr><th>{t('Described', 'Descrito')}</th><th>{t('Checked', 'Comprobado')}</th></tr></thead>
          <tbody>
            <tr><td>{t('BR-INV-03: issued invoices are immutable', 'BR-INV-03: las facturas emitidas no cambian')}</td><td>{t('a test: DELETE on an issued invoice is refused', 'un test: DELETE sobre una emitida se rechaza')}</td></tr>
            <tr><td>{t('Every requirement traces to a rule', 'Todo requisito apunta a una regla')}</td><td>{t('reject missing or invalid links', 'rechazar enlaces ausentes o inválidos')}</td></tr>
            <tr><td>{t('Draft → Issued → Paid or Credited', 'Borrador → Emitida → Pagada o Rectificada')}</td><td>{t('enforce the allowed transitions', 'imponer las transiciones permitidas')}</td></tr>
            <tr><td>{t('Valid references between artefacts', 'Referencias válidas entre artefactos')}</td><td>{t('validate identifiers and references', 'validar identificadores y referencias')}</td></tr>
          </tbody>
        </table>
      </At>
      <At at={2}><p className="lead amber">{t('A valid spec doesn’t prove the business is right. Conformance checks specific properties.', 'Una spec válida no prueba que el negocio sea correcto. La conformidad comprueba propiedades concretas.')}</p></At>
      <Cite>pdac.dev · github.com/juangcarmona/productshape · {t('OpenSpec, GitHub Spec Kit work in the same space', 'OpenSpec y GitHub Spec Kit trabajan en lo mismo')}</Cite>
    </>,
  },
  {
    id: 'wild', act: 2, kind: 'slide', title: ['Paint in our own repos', 'Pintura en nuestros repos'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Paint in our own repos', 'Pintura en nuestros repos')}</h2>
      <div className="wild">
        <Code lang="markdown" file="CLAUDE.md" className="mid wrap" mark={[2]} lines={[
          'The instructions for agents are in AGENTS.md. Read that.',
          '[[Don’t add instructions to this file.]]',
        ]} />
        <At at={1}>
          <Code lang="markdown" file={t('docs/adr/0012-green-ci-before-closing.md · Consequences', 'docs/adr/0012-green-ci-before-closing.md · Consecuencias')} className="mid wrap" lines={[
            '- **Negative:** the check [[lives in a prompt]], not in a script. It [[depends on the agent following the steps in order]], and no test checks it.',
          ]} />
        </At>
        <At at={2} className="wild-pair">
          <Code lang="markdown" file={t('knowledge/look-and-feel.md · checked by eye', 'knowledge/look-and-feel.md · se mira a ojo')} className="mid wrap soft-file" lines={['Compare your result with the reference screens.']} />
          <Code lang="console" file={t('knowledge/tokens.md · checked in CI', 'knowledge/tokens.md · lo comprueba CI')} className="mid hard-file" note={real(t)} lines={[
            '$ node scripts/check-tokens.mjs src',
            'Card.tsx:2  raw hex colour [[#ff0000]]: use a design token',
            'FAIL: 1 raw colour(s)',
          ]} />
        </At>
      </div>
    </>,
  },
  {
    id: 'ai-review', act: 2, kind: 'slide', title: ['Another driver watching', 'Otro conductor mirando'], steps: 3, layout: 'full',
    content: t => <>
      <h2>{t('Another driver watching: AI review', 'Otro conductor mirando: review con IA')}</h2>
      <div className="lanes four">
        <Group t={t} at={0} title={['Review', 'Revisar']} items={[
          ['Self-review', 'Autorrevisión'], ['Independent review', 'Revisión independiente'], ['Architecture review', 'Revisión de arquitectura'], ['Security review', 'Revisión de seguridad'],
          ['Against the spec', 'Contra la spec'], ['Adversarial review', 'Revisión adversarial'], ['Multi-model review', 'Revisión multimodelo'], ['Consensus', 'Consenso'],
        ]} />
        <Group t={t} at={1} title={['Judge and score', 'Juzgar y puntuar']} items={[
          ['LLM-as-a-judge', ''], ['Model-based scoring', 'Puntuación con modelo'], ['Risk classification', 'Clasificación de riesgo'], ['Visual evaluation', 'Evaluación visual'], ['Confidence-based escalation', 'Escalado por confianza'],
        ]} />
        <Group t={t} at={2} title={['Detect', 'Detectar']} items={[
          ['Scope creep', ''], ['Prompt injection', ''], ['Semantic drift', 'Deriva semántica'], ['Semantic duplication', 'Duplicación semántica'],
        ]} />
        <Group t={t} at={3} title={['Loops', 'Bucles']} items={[
          ['Generator–evaluator', 'Generador–evaluador'], ['Critic–refiner', 'Crítico–refinador'], ['AI-assisted test generation', 'Tests generados con IA'],
        ]} />
      </div>
    </>,
  },
  {
    id: 'ai-pipeline', act: 2, kind: 'slide', title: ['Cheap where possible, strong where it matters', 'Barato donde se puede, fuerte donde importa'], steps: 6, layout: 'full',
    content: t => <>
      <h2>{t('Cheap where possible, strong where it matters', 'Barato donde se puede, fuerte donde importa')}</h2>
      <Flow nodes={[
        [<><small>1</small>{t('A cheaper model implements the invoice change', 'Un modelo barato implementa el cambio')}</>, 'soft'],
        [<><small>2</small>{t('Another model reviews it against BR-INV-03', 'Otro modelo lo revisa contra BR-INV-03')}</>, 'soft'],
        [<><small>3</small>{t('Deterministic checks produce evidence', 'Checks deterministas producen evidencia')}</>, 'hard'],
        [<><small>4</small>{t('A stronger model looks at what is unresolved', 'Un modelo más fuerte mira lo no resuelto')}</>, 'soft'],
        [<><small>5</small>{t('The trusted workflow accepts, rejects or escalates', 'El flujo de confianza acepta, rechaza o escala')}</>, 'hard'],
      ]} />
      <At at={5}><Chips kind="amber" items={[t('shared blind spots', 'puntos ciegos compartidos'), t('different names ≠ independent reasoning', 'nombres distintos ≠ razonamiento independiente'), t('inconsistent judgements', 'juicios inconsistentes'), t('consensus on the wrong answer', 'consenso en lo equivocado'), t('uncalibrated confidence', 'confianza sin calibrar'), t('scores get optimised', 'se optimiza la nota'), t('blind outside its context', 'ciego fuera de su contexto')]} /></At>
      <At at={6}><p className="lead amber">{t('Probabilistic evaluators for what needs judgement. Executable predicates for what can be formalised. I have no data that this routing is always better.', 'Evaluadores probabilísticos para lo que necesita criterio. Predicados ejecutables para lo formalizable. No tengo datos de que este reparto sea siempre mejor.')}</p></At>
    </>,
  },
  {
    id: 'good-paint', act: 2, kind: 'slide', title: ['Paint that works', 'Pintura que funciona'], steps: 3, layout: 'left',
    content: t => <>
      <h2 className="one-line">{t('Paint that works', 'Pintura que funciona')}</h2>
      <List kind="soft" items={[
        [t('Preferences and judgement', 'Preferencias y criterio'), t('Naming, style, when to stop and ask.', 'Nombres, estilo, cuándo parar y preguntar.')],
        [t('The repo’s own tools', 'Las herramientas del repo'), t('Which command builds, which one runs the tests.', 'Qué comando compila y cuál pasa los tests.')],
        [t('A check for every rule', 'Una comprobación para cada regla'), t('If it can’t be fully formalised, it still needs checking: a person, an AI review, partial checks.', 'Si no se puede formalizar del todo, sigue necesitando verificación: una persona, una review con IA, checks parciales.')],
      ]} />
    </>,
  },
]
