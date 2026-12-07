import { At, Code, Plate } from '../components'
import { Caption, Chips, Cite, DefenceMap, Runs, es, illus } from '../kit'
import type { Scene, Shot } from '../sheet'

// The first crash: the mission, the rule that was only written down, the three roads, and the
// two questions that are easy to confuse. It ends on the map of the drive.
export const act1: Scene[] = [
  {
    id: 'title', act: 0, kind: 'scene', title: ['OutRun: guardrails for coding agents', 'OutRun: guardarraíles para agentes de código'], steps: 0, layout: 'cover',
    shot: () => ({ form: 'start', end: 10 }),
    content: t => <>
      <div className="title">
        <p className="eyebrow">NetCoreConf Barcelona 2026</p>
        <h1>OutRun</h1>
        <p className="h1-sub">{t('Guardrails for coding agents', 'Guardarraíles para agentes de código')}</p>
        <p className="subtitle"><span className="w-soft">{t('What guides.', 'Lo que guía.')}</span> <span className="w-hard">{t('What blocks.', 'Lo que bloquea.')}</span></p>
      </div>
      <dl className="title-block">
        <div><dt>{t('Speakers', 'Ponentes')}</dt><dd>Juan G. Carmona · Andoni Santamaria</dd></div>
        <div><dt>{t('Event', 'Evento')}</dt><dd>NetCoreConf Barcelona 2026</dd></div>
        <div><dt>{t('Slot', 'Hora')}</dt><dd>10:15 – 11:00</dd></div>
      </dl>
    </>,
  },
  {
    id: 'mission', act: 1, kind: 'slide', title: ['The mission: invoices', 'La misión: facturas'], steps: 2, layout: 'full',
    content: t => <>
      <div className="mission">
        <i>{t('Mission', 'Misión')}</i>
        <p>{t('Add invoices to Billing: create them, and read them back only from their own tenant.', 'Añadir facturas a Billing: crearlas, y leerlas solo desde su propio tenant.')}</p>
        <small>{t('One agent · one change', 'Un agente · un cambio')}</small>
      </div>
      <div className="code-pair even mission-pair">
        <Code lang="markdown" file="AGENTS.md" className="mid wrap" mark={[3]} lines={es(t)
          ? ['- Organización por feature.', '- Endpoints con Minimal APIs.', '- Handlers CQRS internal y sealed.', '- Módulos hermanos, solo por sus contratos.', '- Las facturas emitidas no se borran ni se editan.', '- Tests negativos de autorización.']
          : ['- Use feature-first organization.', '- Implement endpoints using Minimal APIs.', '- Keep CQRS handlers internal and sealed.', '- Access sibling modules through their contracts.', '- Issued invoices are never deleted or edited.', '- Add negative authorization tests.']} />
        <At at={1}>
          <Code lang="csharp" file="Features/Invoices/CreateInvoice.cs" className="mid" note={illus(t)} mark={[1]} lines={[
            'public class CreateInvoiceHandler(InvoiceService invoices)',
            '    : ICommandHandler<CreateInvoice, Guid>',
            '{',
            '    public Task<Guid> Handle(',
            '        CreateInvoice cmd, CancellationToken ct) =>',
            '        // …',
            '}',
          ]} />
        </At>
      </div>
      <At at={2}><div className="pipeline"><i>build ✔</i><i>tests ✔</i><i>review ✔</i><i>merge ✔</i></div></At>
    </>,
  },
  {
    id: 'all-green', act: 1, kind: 'scene', title: ['Perfect paint, all green', 'Pintura perfecta, todo en verde'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'paint', traffic: [{ at: 1, outcome: 'crash' }], end: 'crash' }),
    content: t => <Caption lines={[['soft', t('Perfect paint. All green.', 'Pintura perfecta. Todo en verde.')]]} />,
  },
  {
    id: 'three-roads', act: 1, kind: 'scene', title: ['Three roads, the same lorry', 'Tres carreteras, el mismo camión'], steps: 2, layout: 'caption',
    shot: step => ([
      { form: 'gravel', traffic: [{ at: 1, outcome: 'crash' }], end: 'crash' },
      { form: 'paint', traffic: [{ at: 1, outcome: 'crash', patience: 5 }], end: 'crash' },
      { form: 'barrierScene', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' },
    ] satisfies Shot[])[step],
    content: t => <Caption lines={[
      ['none', t('Nothing at the edge', 'Sin nada en el borde')],
      ['soft', t('Paint: it warns', 'Pintura: avisa')],
      ['hard', t('Steel: it won’t let you through', 'Barrera: no te deja pasar')],
    ]} />,
  },
  {
    id: 'two-kinds', act: 1, kind: 'slide', title: ['Guardrail: two kinds', 'Guardarraíl: dos tipos'], steps: 2, layout: 'left',
    content: t => <>
      <h2 className="one-line">{t('Guardrail: two kinds', 'Guardarraíl: dos tipos')}</h2>
      <p className="def">{t('Whatever keeps behaviour, decisions or changes within acceptable limits.', 'Lo que mantiene un comportamiento, una decisión o un cambio dentro de límites aceptables.')}</p>
      <div className="stack">
        <At at={1} className="kind-card soft">
          <Plate kind="soft">{t('Soft', 'Blando')}</Plate><b>{t('Guides, warns, detects', 'Guía, avisa, detecta')}</b>
          <span>{t('Complying is not mandatory.', 'Cumplirlo no es obligatorio.')}</span>
          <Chips kind="soft" items={['AGENTS.md', 'ADR', 'warnings', 'skills', t('AI review', 'review con IA')]} />
        </At>
        <At at={2} className="kind-card hard">
          <Plate kind="hard">{t('Hard', 'Duro')}</Plate><b>{t('Prevents, rejects, contains, escalates', 'Impide, rechaza, contiene, escala')}</b>
          <span>{t('It blocks an operation, a result or a transition.', 'Bloquea una operación, un resultado o una transición.')}</span>
          <Chips kind="hard" items={[t('compiler', 'compilador'), t('required tests', 'tests obligatorios'), t('required checks', 'checks obligatorios'), t('permissions', 'permisos')]} />
        </At>
      </div>
    </>,
  },
  {
    id: 'determinism', act: 1, kind: 'slide', title: ['The same change, ten times', 'El mismo cambio, diez veces'], steps: 2, layout: 'left',
    content: t => <>
      <h2 className="one-line">{t('The same change, ten times', 'El mismo cambio, diez veces')}</h2>
      <div className="stack">
        <At at={1} className="runs-card soft">
          <header><Plate kind="soft">{t('Soft', 'Blando')}</Plate><b>{t('A rule in AGENTS.md', 'Una regla en AGENTS.md')}</b></header>
          <Runs misses={[6]} label={t('to production', 'a producción')} />
          <p className="score">{t('1 reaches production', '1 llega a producción')} <small>{t('(illustrative example)', '(ejemplo ilustrativo)')}</small></p>
        </At>
        <At at={2} className="runs-card hard">
          <header><Plate kind="hard">{t('Hard', 'Duro')}</Plate><b>{t('A required architecture test', 'Un test de arquitectura obligatorio')}</b></header>
          <Runs stops={[6]} label={t('stopped in CI', 'parado en CI')} />
          <p className="score">{t('0 reach production', '0 llegan a producción')} <small>{t('(illustrative example)', '(ejemplo ilustrativo)')}</small></p>
        </At>
      </div>
    </>,
  },
  {
    id: 'evidence', act: 1, kind: 'slide', title: ['Two experiments', 'Dos experimentos'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('Two experiments', 'Dos experimentos')}</h2>
      <div className="figures">
        <div className="figure">
          <i className="tag">{t('What they did', 'Qué hicieron')}</i>
          <p className="exp">{t('1,650 Claude Code sessions with one simple rule in CLAUDE.md: annotate every function.', '1.650 sesiones de Claude Code con una regla sencilla en CLAUDE.md: anotar cada función.')}</p>
          <i className="tag">{t('What came out', 'Qué salió')}</i>
          <b>{t('−5.6%', '−5,6 %')}</b>
          <p>{t('odds of following the rule, per function written. Found after the fact, not linear.', 'de posibilidades de cumplir la regla por función escrita. Hallado a posteriori, no lineal.')}</p>
          <Cite>McMillan, 2026</Cite>
        </div>
        <At at={1} className="figure">
          <i className="tag">{t('What they did', 'Qué hicieron')}</i>
          <p className="exp">{t('The same prompt, 1,000 times, to Qwen3-235B at temperature 0.', 'El mismo prompt, 1.000 veces, a Qwen3-235B con temperatura 0.')}</p>
          <i className="tag">{t('What came out', 'Qué salió')}</i>
          <b>80</b>
          <p>{t('different answers. With batch-invariant kernels, 1,000 identical.', 'respuestas distintas. Con kernels invariantes al lote, 1.000 idénticas.')}</p>
          <Cite>Thinking Machines, 2025</Cite>
        </At>
      </div>
    </>,
  },
  {
    id: 'two-axes', act: 1, kind: 'slide', title: ['Hard is not the same as deterministic', 'Duro no es lo mismo que determinista'], steps: 5, layout: 'full',
    content: t => <>
      <h2>{t('Hard is not the same as deterministic', 'Duro no es lo mismo que determinista')}</h2>
      <div className="axes">
        <i />
        <i className="axis">{t('soft · guides', 'blando · guía')}</i>
        <i className="axis">{t('hard · refuses', 'duro · rechaza')}</i>
        <i className="axis row">{t('deterministic', 'determinista')}</i>
        <At at={1} className="cell soft"><b>{t('Compiler or analyzer warning that doesn’t block', 'Warning del compilador o analizador que no bloquea')}</b><code>CA1848 = warning</code></At>
        <At at={2} className="cell hard"><b>{t('Required build or architecture check', 'Compilación o check de arquitectura obligatorios')}</b></At>
        <i className="axis row">{t('non-deterministic', 'no determinista')}</i>
        <At at={3} className="cell soft"><b>{t('Advisory AI code review', 'Code review con IA, consultiva')}</b></At>
        <At at={4} className="cell odd"><b>{t('Mandatory gate on an AI evaluator', 'Gate obligatorio sobre un evaluador IA')}</b></At>
      </div>
      <At at={5}><p className="lead amber">{t('Deterministic or not: how we decide. Soft or hard: what happens when the answer is no. Neither one means correct.', 'Determinista o no: cómo decidimos. Blando o duro: qué pasa cuando la respuesta es no. Ninguno significa correcto.')}</p></At>
      <Cite>{t('Human approval is a third way to decide, advisory or mandatory · Böckeler, 2026 · AWS Security Blog, 2026', 'La aprobación humana es una tercera forma de decidir, consultiva u obligatoria · Böckeler, 2026 · AWS Security Blog, 2026')}</Cite>
    </>,
  },
  {
    id: 'map', act: 1, kind: 'slide', title: ['The road ahead', 'La carretera que viene'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('The road ahead: eight ways off it', 'La carretera que viene: ocho formas de salirse')}</h2>
      <DefenceMap t={t} lit={[]} failures={1} />
    </>,
  },
]
