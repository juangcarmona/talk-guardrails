import { useContext, type CSSProperties, type ReactNode } from 'react'
import { At, Code, Plate, StepContext } from './components'
import { QrCode } from './QrCode'
import type { T } from './i18n'
import type { Cue, End, FormName } from './road/forms'

// The sheet list mirrors content/outline.md. NetCoreConf Barcelona 2026, 45 minutes:
// short scenes on the road (they play once and hold their last frame) and slides read
// over the road held still. Code panels say what they are: "real output" was run for real
// from research/snippets; "illustrative" is a teaching example, not a captured run.
// The full lists behind the inventory sheets are in research/guardrails-catalog.md.

/** What a scene shows on the road at one step: the form, the lorries it sends and when it stops. */
export type Shot = {
  form: FormName
  /** The lorries this step sends down the road, timed from when it opens. None if absent. */
  traffic?: Cue[]
  /** When the scene stops and holds its last frame. Absent: it keeps playing. */
  end?: End
}

type Act = 0 | 1 | 2 | 3 | 4 | 5 | 6

export type Scene = {
  id: string
  act: Act
  title: [en: string, es: string]
  steps: number
  layout: 'left' | 'center' | 'full' | 'cover' | 'caption'
  /** A scene plays on the road; a slide holds the road still behind its text. */
  kind: 'scene' | 'slide'
  /** Scenes only: what the road does at each step. */
  shot?: (step: number) => Shot
  content: (t: T) => ReactNode
}

export const acts: [string, string][] = [
  ['', ''],
  ['Stage 1 · The road', 'Stage 1 · La carretera'],
  ['Stage 2 · Paint', 'Stage 2 · Pintura'],
  ['Stage 3 · Steel', 'Stage 3 · Barrera'],
  ['Stage 4 · Who is driving?', 'Stage 4 · ¿Quién conduce?'],
  ['Stage 5 · Guard the guardrails', 'Stage 5 · Vigilar los guardarraíles'],
  ['Stage 6 · The whole road', 'Stage 6 · Toda la carretera'],
]

type Row = [head: ReactNode, body: ReactNode, code?: string]

/** Rows that reveal one per step (or all at once with `all`), with a coloured edge: blue for soft, red for hard. */
function List({ items, kind, all = false, scale }: { items: Row[]; kind: 'soft' | 'hard'; all?: boolean; scale?: string[] }) {
  return <ul className={`signs ${kind}`}>
    {items.map(([head, body, code], k) => <At key={k} at={all ? 0 : k + 1} as="div" className={`sign-row ${scale?.[k] ?? ''}`}><b>{head}</b><span>{body}{code && <code className="tag">{code}</code>}</span></At>)}
  </ul>
}

function Chips({ items, kind, className = '' }: { items: string[]; kind: 'soft' | 'hard' | 'amber'; className?: string }) {
  return <div className={`chips ${kind} ${className}`}>{items.map(item => <i key={item}>{item}</i>)}</div>
}

/** Ten attempts at the same rule-breaking change. The same neutral mark for stopped or followed;
 *  a red one, labelled, where the change got through to production. */
function Runs({ misses = [], stops = [], label }: { misses?: number[]; stops?: number[]; label?: string }) {
  return <div className="runs">{Array.from({ length: 10 }, (_, k) => misses.includes(k)
    ? <i key={k} className="miss">!{label && <small>{label}</small>}</i>
    : stops.includes(k) ? <i key={k} className="stop">■{label && <small>{label}</small>}</i>
    : <i key={k} className="ok">✓</i>)}</div>
}

/** The one arcade line a scene puts over the road; one per step when it has steps. With `stack`,
 *  all of them on the same step, each one a few seconds after the one before. */
function Caption({ lines, stack = false }: { lines: [kind: 'none' | 'soft' | 'hard', text: string][]; stack?: boolean }) {
  if (stack) return <>{lines.map(([kind, text], k) => <At key={k} at={0} className={`caption ${kind} ${k ? 'later' : ''}`}><p>{text}</p></At>)}</>
  return <>{lines.map(([kind, text], k) => <At key={k} at={k} until={lines.length > 1 ? k + 1 : undefined} className={`caption ${kind}`}><p>{text}</p></At>)}</>
}

/** Where a figure comes from: author and year, small, at the foot of the slide. */
function Cite({ children }: { children: ReactNode }) {
  return <p className="cite">{children}</p>
}

/** One guardrail in an inventory: English name, Spanish name ('' if the same), example in both, and whether the talk stops on it later. */
type Item = [en: string, es: string, exEn: string, exEs: string, deep?: boolean]

/** A wall of related guardrails, one row per step. Names to recognise, not to explain one by one. */
function Inventory({ t, items, kind, cols = 4, names = false, at }: { t: T; items: Item[]; kind: 'soft' | 'hard' | 'amber'; cols?: number; names?: boolean; at?: number }) {
  return <div className={`inventory ${kind} c${cols} ${names ? 'names' : ''}`} style={{ '--cols': cols } as CSSProperties}>
    {items.map(([en, es, exEn, exEs, deep], k) => <At key={k} at={at ?? Math.floor(k / cols)} className={`tile ${deep ? 'deep' : ''}`}><b>{t(en, es || en)}</b><span>{t(exEn, exEs || exEn)}</span></At>)}
  </div>
}

/** An inventory sheet: title, optional line under it, the tiles, and whatever comes after the last row. */
function inventory(id: string, act: Act, title: [string, string], kind: 'soft' | 'hard' | 'amber', items: Item[],
  opts: { cols?: number; head?: [string, string]; after?: (t: T, at: number) => ReactNode; afterSteps?: number; names?: boolean } = {}): Scene {
  const cols = opts.cols ?? 4
  const rows = Math.ceil(items.length / cols)
  return {
    id, act, kind: 'slide', title, steps: rows - 1 + (opts.afterSteps ?? 0), layout: 'full',
    content: t => <>
      <h2>{t(...title)}</h2>
      {opts.head && <p className="inv-head">{t(...opts.head)}</p>}
      <Inventory t={t} items={items} kind={kind} cols={cols} names={opts.names} />
      {opts.after?.(t, rows)}
    </>,
  }
}

/** Boxes joined by arrows, one per step from `from`. */
function Flow({ nodes, from = 0, together = false, className = '' }: { nodes: [content: ReactNode, kind?: string][]; from?: number; together?: boolean; className?: string }) {
  return <div className={`flow ${className}`}>{nodes.map(([content, kind], k) => <At key={k} at={together ? from : from + k} className={`node ${kind ?? ''}`}>{content}</At>)}</div>
}

/** A table row that reveals at a step, like At. */
function Tr({ at, children }: { at: number; children: ReactNode }) {
  const step = useContext(StepContext)
  return <tr className={`rv ${step >= at ? 'on' : ''}`}>{children}</tr>
}

/** The three lines the talk builds towards. */
function ThesisLines({ t, from = 0 }: { t: T; from?: number }) {
  return <div className="thesis-lines">
    <At at={from} className="soft-line"><p>{t('Soft guardrails shape agent behavior.', 'Los guardarraíles blandos moldean el comportamiento del agente.')}</p></At>
    <At at={from + 1} className="hard-line"><p>{t('Hard guardrails constrain agent authority.', 'Los duros limitan su autoridad.')}</p></At>
    <At at={from + 2} className="amber-line"><p>{t('Independent verification establishes evidence.', 'La verificación independiente aporta la evidencia.')}</p></At>
  </div>
}

const es = (t: T) => t('en', 'es') === 'es'
const real = (t: T) => ({ text: t('real output', 'salida real'), real: true })
const illus = (t: T) => ({ text: t('illustrative', 'ilustrativo') })

export const scenes: Scene[] = [
  // Opening: the case, before any theory.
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
    id: 'soft-code', act: 0, kind: 'slide', title: ['The rule was written down', 'La regla estaba escrita'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('The rule was written down', 'La regla estaba escrita')}</h2>
      <div className="code-pair even">
        <Code lang="markdown" file="AGENTS.md" className="mid wrap" mark={[3]} lines={es(t)
          ? ['- Organización por feature.', '- Endpoints con Minimal APIs.', '- Handlers CQRS internal y sealed.', '- Ninguna dependencia entre implementaciones de módulos.', '- Módulos hermanos, solo por sus contratos.', '- Tests negativos de autorización.']
          : ['- Use feature-first organization.', '- Implement endpoints using Minimal APIs.', '- Keep CQRS handlers internal and sealed.', '- No dependencies between module implementations.', '- Access sibling modules through explicit contracts.', '- Add negative authorization tests.']} />
        <At at={1}>
          <Code lang="csharp" file="Features/Invoices/CreateInvoice.cs" className="mid" note={illus(t)} mark={[1]} lines={[
            'public class CreateInvoiceHandler',
            '    : ICommandHandler<CreateInvoice, Guid>',
            '{',
            '    public async Task<Guid> Handle(',
            '        CreateInvoice cmd, CancellationToken ct)',
            '    {',
            '        // …',
            '    }',
            '}',
          ]} />
        </At>
      </div>
      <At at={2}><div className="pipeline"><i>build ✔</i><i>tests ✔</i><i>review ✔</i><i>merge ✔</i></div></At>
    </>,
  },
  {
    id: 'all-green', act: 0, kind: 'scene', title: ['Perfect paint, all green', 'Pintura perfecta, todo en verde'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'paint', traffic: [{ at: 1, outcome: 'crash' }], end: 'crash' }),
    content: t => <Caption lines={[['soft', t('Perfect paint. All green.', 'Pintura perfecta. Todo en verde.')]]} />,
  },

  // Stage 1 · The road: what a guardrail is, and the two axes that are easy to confuse.
  {
    id: 'definition', act: 1, kind: 'slide', title: ['Guardrail', 'Guardarraíl'], steps: 1, layout: 'center',
    content: t => <div className="statement">
      <p className="eyebrow">{t('Guardrail', 'Guardarraíl')}</p>
      <h2 className="mid">{t('Whatever keeps behaviour, decisions or changes within acceptable limits', 'Lo que mantiene un comportamiento, una decisión o un cambio dentro de límites aceptables')}</h2>
      <At at={1}><div className="stmt-stack">
        <Chips kind="soft" className="big" items={[t('guide', 'guiar'), t('warn', 'avisar'), t('detect', 'detectar')]} />
        <Chips kind="hard" className="big" items={[t('prevent', 'impedir'), t('reject', 'rechazar'), t('contain', 'contener'), t('escalate', 'escalar')]} />
      </div></At>
    </div>,
  },
  {
    id: 'no-rails', act: 1, kind: 'scene', title: ['Nothing at the edge', 'Sin nada en el borde'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'gravel', traffic: [{ at: 1, outcome: 'crash' }], end: 'crash' }),
    content: t => <Caption lines={[['none', t('Nothing at the edge', 'Sin nada en el borde')]]} />,
  },
  {
    id: 'paint-scene', act: 1, kind: 'scene', title: ['Paint warns', 'La pintura avisa'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'paint', traffic: [{ at: 1, outcome: 'crash', patience: 5 }], end: 'crash' }),
    content: t => <Caption lines={[['soft', t('Paint: it warns', 'Pintura: avisa')]]} />,
  },
  {
    id: 'barrier-scene', act: 1, kind: 'scene', title: ['Steel won’t let you through', 'La barrera no te deja pasar'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'barrierScene', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('Steel: it won’t let you through', 'Barrera: no te deja pasar')]]} />,
  },
  {
    id: 'road-map', act: 1, kind: 'slide', title: ['The road and the repo', 'La carretera y el repo'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('The road and the repo', 'La carretera y el repo')}</h2>
      <table className="rules soft big huge">
        <thead><tr><th>{t('On the road', 'En la carretera')}</th><th>{t('In software', 'En el software')}</th></tr></thead>
        <tbody>
          <tr><td>{t('No protection', 'Sin protección')}</td><td>{t('everything is up to the driver', 'todo depende del conductor')}</td></tr>
          <tr><td>{t('Road markings', 'Marcas viales')}</td><td>{t('instructions: where to drive', 'instrucciones: por dónde ir')}</td></tr>
          <tr><td>{t('Bend signs', 'Señales de curva')}</td><td>{t('warnings about the dangerous bends', 'avisos de las curvas peligrosas')}</td></tr>
          <tr><td>{t('Barrier', 'Barrera')}</td><td>{t('executable constraints: some exits are impossible', 'restricciones ejecutables: algunas salidas son imposibles')}</td></tr>
          <tr><td>{t('Traffic officer', 'Agente de tráfico')}</td><td>{t('authorisation: can refuse to let you through', 'autorización: puede no dejarte pasar')}</td></tr>
          <tr><td>{t('Road authority', 'Titular de la vía')}</td><td>{t('decides which controls exist and where', 'decide qué controles hay y dónde')}</td></tr>
        </tbody>
      </table>
    </>,
  },
  {
    id: 'two-kinds', act: 1, kind: 'slide', title: ['Two kinds of guardrail', 'Dos tipos de guardarraíl'], steps: 2, layout: 'left',
    content: t => <>
      <h2 className="one-line">{t('Two kinds of guardrail', 'Dos tipos de guardarraíl')}</h2>
      <div className="stack">
        <At at={1} className="kind-card soft">
          <Plate kind="soft">{t('Soft', 'Blando')}</Plate><b>{t('Guides', 'Guía')}</b>
          <span>{t('It advises or reports. Complying is not mandatory.', 'Aconseja o informa. Cumplirlo no es obligatorio.')}</span>
          <Chips kind="soft" items={['AGENTS.md', 'ADR', 'warnings', 'skills', t('AI review', 'review con IA')]} />
        </At>
        <At at={2} className="kind-card hard">
          <Plate kind="hard">{t('Hard', 'Duro')}</Plate><b>{t('Refuses', 'Rechaza')}</b>
          <span>{t('It blocks an operation, rejects a result or denies a transition.', 'Bloquea una operación, rechaza un resultado o deniega una transición.')}</span>
          <Chips kind="hard" items={[t('compiler', 'compilador'), t('analyzers at error', 'analizadores en error'), t('required tests', 'tests obligatorios'), t('required checks', 'checks obligatorios'), t('permissions', 'permisos')]} />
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
          <p>{t('odds of following the rule, for every function the agent writes.', 'de posibilidades de cumplir la regla por cada función que escribe el agente.')}</p>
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
      <At at={5}><p className="lead amber">{t('Deterministic or not: how we decide. Soft or hard: what happens when the answer is no.', 'Determinista o no: cómo decidimos. Blando o duro: qué pasa cuando la respuesta es no.')}</p></At>
      <Cite>{t('Human approval is a third way to decide, advisory or mandatory · Böckeler, 2026 · AWS Security Blog, 2026', 'La aprobación humana es una tercera forma de decidir, consultiva u obligatoria · Böckeler, 2026 · AWS Security Blog, 2026')}</Cite>
    </>,
  },
  inventory('axes-lessons', 1, ['What follows from the two axes', 'Lo que sale de los dos ejes'], 'amber', [
    ['A deterministic warning can be soft.', 'Un warning determinista puede ser blando.', '', ''],
    ['A probabilistic decision can trigger a hard refusal.', 'Una decisión probabilística puede disparar un rechazo duro.', '', ''],
    ['Hard doesn’t mean correct.', 'Duro no significa correcto.', '', ''],
    ['Deterministic doesn’t mean complete.', 'Determinista no significa completo.', '', ''],
    ['An AI reviewer can be mandatory and still be wrong.', 'Un revisor IA puede ser obligatorio y equivocarse.', '', ''],
    ['A compiler error protects nothing if the build isn’t required to pass.', 'Un error de compilación no protege nada si compilar no es obligatorio.', '', ''],
  ], { cols: 2, names: true }),
  {
    id: 'feed', act: 1, kind: 'slide', title: ['Before and after: feedforward and feedback', 'Antes y después: feedforward y feedback'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Before and after: feedforward and feedback', 'Antes y después: feedforward y feedback')}</h2>
      <div className="pair tight">
        <div className="kind-card soft">
          <Plate kind="soft">Feedforward</Plate><b>{t('Before or while it generates', 'Antes o mientras genera')}</b>
          <Chips kind="soft" items={[t('instructions', 'instrucciones'), 'specs', t('reference implementations', 'implementaciones de referencia'), 'skills', t('templates', 'plantillas'), t('architecture guidance', 'guías de arquitectura')]} />
        </div>
        <At at={1} className="kind-card amber">
          <Plate kind="hard">Feedback</Plate><b>{t('On what it produced or tried', 'Sobre lo que hizo o intentó')}</b>
          <Chips kind="amber" items={[t('build', 'compilación'), 'tests', t('static analysis', 'análisis estático'), t('security scans', 'escaneo de seguridad'), t('AI review', 'review con IA'), 'quality gates']} />
        </At>
      </div>
      <At at={2}><p className="lead amber">{t('Some do both: a build error rejects the code and tells the agent how to fix it. Guidance makes the good outcome likely; verification checks it happened.', 'Algunos hacen las dos cosas: un error de compilación rechaza el código y le dice al agente cómo arreglarlo. La guía hace probable lo aceptable; la verificación comprueba que ha pasado.')}</p></At>
      <Cite>Böckeler, 2026</Cite>
    </>,
  },
  {
    id: 'thesis', act: 1, kind: 'slide', title: ['Shape, constrain, verify', 'Moldear, limitar, verificar'], steps: 2, layout: 'center',
    content: t => <div className="statement"><ThesisLines t={t} /></div>,
  },

  // Stage 2 · Paint: instructions, product intent and probabilistic evaluation.
  {
    id: 'soft-practice', act: 2, kind: 'slide', title: ['Who checks each rule', 'Quién comprueba cada regla'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('Who checks each rule', 'Quién comprueba cada regla')}</h2>
      <table className="rules soft wide big huge">
        <thead><tr><th>{t('Where', 'Dónde')}</th><th>{t('Rule', 'Regla')}</th><th>{t('Who checks it', 'Quién la comprueba')}</th></tr></thead>
        <tbody>
          <tr><td><code>AGENTS.md</code></td><td>{t('“Handlers are internal and sealed”', '«Los handlers son internal y sealed»')}</td><td className="who none">{t('Nobody', 'Nadie')}</td></tr>
          <tr><td>ADR</td><td>{t('“Modules talk through contracts”', '«Los módulos se hablan por contratos»')}</td><td className="who">{t('The reviewer, if they remember', 'Quien revisa, si se acuerda')}</td></tr>
          <tr><td><code>.editorconfig</code></td><td><code>CA1848</code> {t('as warning', 'en warning')}</td><td className="who none">{t('Nobody', 'Nadie')}</td></tr>
          <tr><td>{t('PR checklist', 'Checklist de PR')}</td><td>{t('“Add tests for what you change”', '«Añade tests de lo que cambies»')}</td><td className="who">{t('The reviewer, if there’s time', 'Quien revisa, si hay tiempo')}</td></tr>
        </tbody>
      </table>
    </>,
  },
  inventory('inv-context-1', 2, ['Instructions and context · 1/2', 'Instrucciones y contexto · 1/2'], 'soft', [
    ['System prompts', '', 'Role, responsibilities and limits of the agent.', 'Rol, responsabilidades y límites del agente.'],
    ['Repository instructions', 'Instrucciones del repo', 'AGENTS.md, CLAUDE.md, copilot-instructions.md', '', true],
    ['Scoped instructions', 'Instrucciones por ámbito', 'Rules only for backend, frontend or tests.', 'Reglas solo para backend, frontend o tests.'],
    ['Skills', '', 'A reusable procedure for CQRS use cases.', 'Un procedimiento reutilizable para casos de uso CQRS.', true],
    ['Custom commands', 'Comandos propios', 'Prepare every PR the same way.', 'Preparar cada PR siempre igual.'],
    ['Custom agents', 'Agentes especializados', 'Architecture, testing, security.', 'Arquitectura, testing, seguridad.'],
    ['Prompt templates', 'Plantillas de prompt', 'Features, bugs and refactors asked the same way.', 'Features, bugs y refactors pedidos igual.'],
    ['Few-shot examples', 'Ejemplos few-shot', 'Minimal APIs done right and done wrong.', 'Minimal APIs bien y mal hechas.'],
    ['Reference implementations', 'Implementación de referencia', 'A working module that sets the pattern.', 'Un módulo que funciona y marca el patrón.'],
    ['Golden paths', '', 'Recommended workflows and scaffolding.', 'Flujos y scaffolding recomendados.'],
  ]),
  inventory('inv-context-2', 2, ['Instructions and context · 2/2', 'Instrucciones y contexto · 2/2'], 'soft', [
    ['Coding standards', 'Estándares de código', 'C# naming, formatting and layout.', 'Nombres, formato y organización en C#.'],
    ['Architecture guidelines', 'Guías de arquitectura', 'DDD, modularity, dependency direction.', 'DDD, modularidad, dirección de dependencias.'],
    ['ADRs', '', 'Decisions and why we took them.', 'Las decisiones y su porqué.', true],
    ['Docs as Code', '', 'Guidance versioned with the source.', 'La guía, versionada con el código.'],
    ['RAG and context retrieval', 'RAG y recuperación de contexto', 'The framework and project docs that matter.', 'La documentación del framework y del proyecto que importa.'],
    ['Context engineering', '', 'Choosing what the agent knows for this task.', 'Elegir qué sabe el agente en esta tarea.'],
    ['Controlled technical language', 'Lenguaje técnico controlado', 'Requirements without needless ambiguity.', 'Requisitos sin ambigüedad innecesaria.'],
    ['Agent memory', 'Memoria del agente', 'Decisions that survive the session.', 'Decisiones que sobreviven a la sesión.'],
    ['Context compaction', 'Compactación de contexto', 'Constraints that survive long tasks.', 'Restricciones que sobreviven en tareas largas.'],
  ]),
  {
    id: 'md-not-compiler', act: 2, kind: 'slide', title: ['A rule in Markdown is not a compiler rule', 'Una regla en Markdown no es una regla del compilador'], steps: 1, layout: 'center',
    content: t => <div className="statement">
      <h2 className="mid">{t('A rule written in Markdown is not a compiler rule.', 'Una regla escrita en Markdown no es una regla del compilador.')}</h2>
      <At at={1}><p className="lead">{t('A bright road sign is still a road sign.', 'Una señal muy visible sigue siendo una señal.')}</p></At>
    </div>,
  },
  {
    id: 'paint-claude-md', act: 2, kind: 'slide', title: ['Paint · CLAUDE.md', 'Pintura · CLAUDE.md'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('Paint · CLAUDE.md', 'Pintura · CLAUDE.md')}</h2>
      <Code lang="markdown" file="CLAUDE.md" mark={[3]} lines={[
        '# CLAUDE.md',
        'The instructions for agents are in AGENTS.md. Read that.',
        '[[Don’t add instructions to this file.]]',
      ]} />
      <At at={1}><p className="lead">{t('Nothing stops the agent writing instructions here. No test looks at this file.', 'Nada impide que el agente escriba instrucciones aquí. Ningún test mira este fichero.')}</p></At>
    </>,
  },
  {
    id: 'paint-adr', act: 2, kind: 'slide', title: ['Paint · an ADR that says so', 'Pintura · un ADR que lo reconoce'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('Paint · an ADR that says so', 'Pintura · un ADR que lo reconoce')}</h2>
      <Code lang="markdown" file={t('docs/adr/0012-green-ci-before-closing.md (excerpt)', 'docs/adr/0012-green-ci-before-closing.md (fragmento)')} className="wrap" lines={[
        '## Consequences',
        '- **Negative:** the check [[lives in a prompt]] (.claude/commands/close-task.md), not in a script. It [[depends on the agent following the steps in order]], and no test checks it.',
      ]} />
      <At at={1}><p className="lead">{t('The decision is written down. Whether it holds depends on the agent reading the prompt in order.', 'La decisión está escrita. Que se cumpla depende de que el agente lea el prompt en orden.')}</p></At>
    </>,
  },
  {
    id: 'paint-skill', act: 2, kind: 'slide', title: ['The same skill, paint and steel', 'La misma skill, pintura y barrera'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('The same skill, paint and steel', 'La misma skill, pintura y barrera')}</h2>
      <Code lang="markdown" file={t('knowledge/look-and-feel.md · checked by eye', 'knowledge/look-and-feel.md · se mira a ojo')} className="wrap soft-file" lines={[
        'Open the reference screens and [[compare your result with them]].',
      ]} />
      <At at={1}>
        <Code lang="markdown" file={t('knowledge/tokens.md · checked in CI', 'knowledge/tokens.md · lo comprueba CI')} className="wrap hard-file" lines={[
          '1. **No hex colours.** Every colour comes from a token.',
        ]} />
        <Code lang="console" file="terminal" note={real(t)} lines={[
          '$ node scripts/check-tokens.mjs src',
          'Card.tsx:2  raw hex colour [[#ff0000]]: use a design token',
          'FAIL: 1 raw colour(s)',
        ]} />
      </At>
    </>,
  },
  inventory('inv-product-1', 2, ['Product and specification · 1/2', 'Producto y especificación · 1/2'], 'soft', [
    ['Product Definition as Code', '', 'Product knowledge, versioned and structured.', 'Conocimiento de producto versionado y estructurado.', true],
    ['Spec-driven development', 'Desarrollo guiado por spec', 'Expected behaviour before implementation.', 'El comportamiento esperado, antes de implementar.'],
    ['Acceptance criteria', 'Criterios de aceptación', 'When a change is accepted.', 'Cuándo se acepta un cambio.'],
    ['Business rules', 'Reglas de negocio', 'The domain’s invariants.', 'Los invariantes del dominio.'],
    ['Non-goals', 'Non-goals', 'What not to build.', 'Lo que no hay que construir.'],
    ['Definition of Ready', '', 'Open decisions, found before starting.', 'Decisiones pendientes, antes de empezar.'],
    ['Definition of Done', '', 'When it is finished.', 'Cuándo está terminado.'],
    ['Task decomposition', 'Descomposición en tareas', 'Increments that can be verified.', 'Incrementos que se pueden verificar.'],
  ]),
  inventory('inv-product-2', 2, ['Product and specification · 2/2', 'Producto y especificación · 2/2'], 'soft', [
    ['Implementation planning', 'Plan de implementación', 'An approach before touching code.', 'Un enfoque antes de tocar código.'],
    ['Scope definition', 'Alcance', 'Which modules and responsibilities it touches.', 'Qué módulos y responsabilidades toca.'],
    ['Explicit assumptions', 'Supuestos explícitos', 'What the agent decides without saying.', 'Lo que el agente decide sin decirlo.'],
    ['Clarification workflows', 'Flujos de aclaración', 'Resolve the ambiguities that matter.', 'Resolver las ambigüedades que importan.'],
    ['Traceability', 'Trazabilidad', 'From change to requirement and decision.', 'Del cambio al requisito y a la decisión.'],
    ['Impact analysis', 'Análisis de impacto', 'Which behaviour may be affected.', 'Qué comportamiento puede verse afectado.'],
    ['Change lifecycle', 'Ciclo de vida del cambio', 'Controlled transitions between states.', 'Transiciones controladas entre estados.'],
  ], {
    afterSteps: 1,
    after: (t, at) => <At at={at}><Chips kind="soft" className="big" items={['PDaC', 'ProductShape', 'OpenSpec', 'GitHub Spec Kit', 'ADRs', t('structured acceptance criteria', 'criterios de aceptación estructurados')]} /></At>,
  }),
  {
    id: 'pdac', act: 2, kind: 'slide', title: ['From described to checked', 'De lo descrito a lo comprobado'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('From described to checked', 'De lo descrito a lo comprobado')}</h2>
      <p className="inv-head"><b>PDaC</b> · {t('actors, journeys, use cases, business rules, requirements, constraints, bounded contexts', 'actores, journeys, casos de uso, reglas de negocio, requisitos, restricciones, bounded contexts')} · <b>ProductShape</b> · {t('executable validation and conformance', 'validación y conformidad ejecutables')}</p>
      <At at={1}>
        <table className="rules hard mid">
          <thead><tr><th>{t('Soft', 'Blando')}</th><th>{t('Executable counterpart', 'Contrapartida ejecutable')}</th></tr></thead>
          <tbody>
            <tr><td>{t('Describe a business rule', 'Describir una regla de negocio')}</td><td>{t('Test the business rule', 'Testear la regla de negocio')}</td></tr>
            <tr><td>{t('Ask for valid references', 'Pedir referencias válidas')}</td><td>{t('Validate identifiers and references', 'Validar identificadores y referencias')}</td></tr>
            <tr><td>{t('Ask for traceability', 'Pedir trazabilidad')}</td><td>{t('Reject missing or invalid required links', 'Rechazar enlaces obligatorios ausentes o inválidos')}</td></tr>
            <tr><td>{t('Describe the lifecycle', 'Describir el ciclo de vida')}</td><td>{t('Enforce the allowed transitions', 'Imponer las transiciones permitidas')}</td></tr>
            <tr><td>{t('Ask for consistency', 'Pedir consistencia')}</td><td>{t('Validate formalised invariants', 'Validar invariantes formalizados')}</td></tr>
          </tbody>
        </table>
      </At>
      <At at={2}><p className="lead amber">{t('A valid spec doesn’t prove correct business behaviour.', 'Una spec válida no prueba un negocio correcto.')}</p></At>
      <Cite>pdac.dev · github.com/juangcarmona/productshape</Cite>
    </>,
  },
  inventory('inv-ai-1', 2, ['Probabilistic verification · 1/2', 'Verificación probabilística · 1/2'], 'amber', [
    ['Self-review', 'Autorrevisión', 'The implementer reads its own diff.', 'El que implementa revisa su diff.'],
    ['Independent code review', 'Revisión independiente', 'Another agent reviews the change.', 'Otro agente revisa el cambio.'],
    ['Architecture review', 'Revisión de arquitectura', 'Is this new abstraction justified?', '¿Está justificada esa abstracción?'],
    ['Security review', 'Revisión de seguridad', 'Weak spots in authorisation.', 'Puntos débiles de autorización.'],
    ['Specification review', 'Revisión contra la spec', 'Implementation against product intent.', 'Implementación frente a intención de producto.'],
    ['Scope-creep detection', 'Detección de scope creep', 'Refactoring nobody asked for.', 'Refactors que nadie pidió.'],
    ['LLM-as-a-judge', '', 'Score a solution against a rubric.', 'Evaluar contra una rúbrica.'],
    ['Model-based scoring', 'Puntuación con modelo', 'Maintainability, security, fit with the spec.', 'Mantenibilidad, seguridad, encaje con la spec.'],
    ['Adversarial review', 'Revisión adversarial', 'Look for counterexamples and hidden defects.', 'Buscar contraejemplos y defectos ocultos.'],
    ['Multi-model review', 'Revisión multimodelo', 'Compare judgements from different models.', 'Comparar juicios de modelos distintos.'],
  ]),
  inventory('inv-ai-2', 2, ['Probabilistic verification · 2/2', 'Verificación probabilística · 2/2'], 'amber', [
    ['Consensus evaluation', 'Evaluación por consenso', 'Several separate verdicts.', 'Varios veredictos por separado.'],
    ['Generator–evaluator loop', 'Bucle generador–evaluador', 'Separate building from judging.', 'Separar implementar de evaluar.', true],
    ['Critic–refiner loop', 'Bucle crítico–refinador', 'Improve from the criticism.', 'Mejorar a partir de la crítica.'],
    ['Risk classification', 'Clasificación de riesgo', 'How much the change could hurt.', 'Cuánto puede doler el cambio.'],
    ['Prompt-injection detection', 'Detección de prompt injection', 'Suspicious instructions in untrusted input.', 'Instrucciones sospechosas en entradas no fiables.'],
    ['Semantic drift detection', 'Deriva semántica', 'Implementation drifting from intent.', 'Implementación que se aleja de la intención.'],
    ['Semantic duplication', 'Duplicación semántica', 'The same feature, built twice.', 'La misma funcionalidad, dos veces.'],
    ['Visual evaluation', 'Evaluación visual', 'UI screenshots against design requirements.', 'Capturas de UI frente a requisitos de diseño.'],
    ['Confidence-based escalation', 'Escalado por confianza', 'Weak conclusions go up a level.', 'Las conclusiones débiles suben de nivel.'],
    ['AI-assisted test generation', 'Tests generados con IA', 'Candidate cases and edge conditions.', 'Casos y bordes candidatos.'],
  ]),
  {
    id: 'ai-pipeline', act: 2, kind: 'slide', title: ['Cheap where possible, strong where it matters', 'Barato donde se puede, fuerte donde importa'], steps: 5, layout: 'full',
    content: t => <>
      <h2>{t('Cheap where possible, strong where it matters', 'Barato donde se puede, fuerte donde importa')}</h2>
      <Flow nodes={[
        [<><small>1</small>{t('A cheaper model implements the change', 'Un modelo barato implementa el cambio')}</>, 'soft'],
        [<><small>2</small>{t('Another model evaluates the result', 'Otro modelo evalúa el resultado')}</>, 'soft'],
        [<><small>3</small>{t('Deterministic checks produce executable evidence', 'Checks deterministas producen evidencia ejecutable')}</>, 'hard'],
        [<><small>4</small>{t('A stronger model looks at what is hard or unresolved', 'Un modelo más fuerte mira lo difícil o sin resolver')}</>, 'soft'],
        [<><small>5</small>{t('The trusted workflow accepts, rejects or escalates', 'El flujo de confianza acepta, rechaza o escala')}</>, 'hard'],
      ]} />
      <At at={5}><p className="lead amber">{t('It keeps costs down and saves expensive reasoning for hard decisions. I have no data that this routing is always better.', 'Controla el coste y guarda el razonamiento caro para lo difícil. No tengo datos de que este reparto sea siempre mejor.')}</p></At>
    </>,
  },
  inventory('ai-limits', 2, ['What an AI evaluator doesn’t guarantee', 'Lo que no garantiza un evaluador IA'], 'amber', [
    ['Several models can share the same blind spots.', 'Varios modelos pueden compartir puntos ciegos.', '', ''],
    ['Different model names don’t prove independent reasoning.', 'Nombres de modelo distintos no prueban razonamiento independiente.', '', ''],
    ['LLM judgements can be inconsistent.', 'Los juicios de un LLM pueden ser inconsistentes.', '', ''],
    ['Consensus can agree on the wrong answer.', 'El consenso puede coincidir en la respuesta equivocada.', '', ''],
    ['Reported confidence isn’t necessarily calibrated.', 'La confianza que declara no tiene por qué estar calibrada.', '', ''],
    ['Scores invite optimising the score, not the goal.', 'Puntuar invita a optimizar la nota, no el objetivo.', '', ''],
    ['It misses what isn’t in its context.', 'No ve lo que no está en su contexto.', '', ''],
  ], {
    cols: 2, names: true, afterSteps: 1,
    after: (t, at) => <At at={at}><p className="lead">{t('Probabilistic evaluators for questions that need judgement. Executable predicates for properties you can formalise.', 'Evaluadores probabilísticos para lo que necesita criterio. Predicados ejecutables para lo que se puede formalizar.')}</p></At>,
  }),
  {
    id: 'good-paint', act: 2, kind: 'slide', title: ['Paint that works', 'Pintura que funciona'], steps: 3, layout: 'left',
    content: t => <>
      <h2 className="one-line">{t('Paint that works', 'Pintura que funciona')}</h2>
      <List kind="soft" items={[
        [t('Preferences and judgement', 'Preferencias y criterio'), t('Naming, style, when to stop and ask.', 'Nombres, estilo, cuándo parar y preguntar.')],
        [t('The repo’s own tools', 'Las herramientas del repo'), t('Which command builds, which one runs the tests.', 'Qué comando compila y cuál pasa los tests.')],
        [t('The test for every rule', 'La prueba para cada regla'), t('If it can’t be fully formalised, it still needs checking: a person, an AI review, partial checks.', 'Si no se puede formalizar del todo, sigue necesitando verificación: una persona, una review con IA, checks parciales.')],
      ]} />
    </>,
  },

  // Stage 3 · Steel: compiler, architecture, tests, security. What refuses without being persuaded.
  {
    id: 'kerb', act: 3, kind: 'scene', title: ['The compiler: a kerb', 'El compilador: un bordillo'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'stonesScene', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('The compiler doesn’t need persuading', 'Al compilador no hay que convencerlo')]]} />,
  },
  inventory('inv-compiler-1', 3, ['Language and compiler · 1/2', 'Lenguaje y compilador · 1/2'], 'amber', [
    ['Compiler errors', 'Errores de compilación', 'The C# compiler.', 'El compilador de C#.'],
    ['Static typing', 'Tipado estático', 'Explicit types and contracts.', 'Tipos y contratos explícitos.'],
    ['Nullable reference types', '', 'Nullable analysis.', 'Análisis de nulabilidad.', true],
    ['Warnings as errors', 'Warnings como errores', 'TreatWarningsAsErrors', '', true],
    ['SDK analyzers', 'Analizadores del SDK', 'CAxxxx diagnostics.', 'Diagnósticos CAxxxx.'],
    ['Custom analyzers', 'Analizadores propios', 'Roslyn DiagnosticAnalyzer', '', true],
    ['Semantic analysis', 'Análisis semántico', 'Roslyn symbols and semantic models.', 'Símbolos y modelo semántico de Roslyn.'],
    ['Code style', 'Estilo de código', '.editorconfig', ''],
  ], { head: ['None of these is hard by itself: it is when its failure blocks something.', 'Ninguno es duro por sí mismo: lo es cuando su fallo bloquea algo.'] }),
  inventory('inv-compiler-2', 3, ['Language and compiler · 2/2', 'Lenguaje y compilador · 2/2'], 'amber', [
    ['Formatting verification', 'Formato verificado', 'dotnet format', ''],
    ['Naming rules', 'Reglas de nombres', 'Configured naming diagnostics.', 'Diagnósticos de nombres configurados.'],
    ['Forbidden APIs', 'APIs prohibidas', 'Banned API analyzers or custom rules.', 'BannedApiAnalyzers o reglas propias.', true],
    ['Complexity limits', 'Límites de complejidad', 'SonarQube or custom metrics.', 'SonarQube o métricas propias.'],
    ['Duplication thresholds', 'Umbrales de duplicación', 'Quality gates.', 'Quality gates.'],
    ['Public API validation', 'Validación de API pública', 'Microsoft.DotNet.ApiCompat.Tool', ''],
    ['Package compatibility', 'Compatibilidad de paquetes', 'EnablePackageValidation', ''],
    ['Build policy', 'Política de build', 'Directory.Build.props and .targets', 'Directory.Build.props y .targets', true],
  ]),
  {
    id: 'build-props', act: 3, kind: 'slide', title: ['One file for every project', 'Un fichero para todos los proyectos'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('One file for every project', 'Un fichero para todos los proyectos')}</h2>
      <Code lang="xml" file={t('Directory.Build.props (excerpt)', 'Directory.Build.props (fragmento)')} className="mid" lines={[
        '<Nullable>enable</Nullable>',
        '<TreatWarningsAsErrors>true</TreatWarningsAsErrors>',
        '<EnableNETAnalyzers>true</EnableNETAnalyzers>',
        '<EnforceCodeStyleInBuild>true</EnforceCodeStyleInBuild>',
        '<AnalysisLevel>10.0</AnalysisLevel>',
      ]} />
      <At at={1}>
        <Code lang="bash" file={t('the order that matters', 'en este orden')} className="mid" note={illus(t)} lines={[
          'dotnet restore --locked-mode',
          'dotnet build --no-restore',
          'dotnet format --verify-no-changes',
          'dotnet test --no-build',
        ]} />
      </At>
      <At at={2}><p className="lead amber">{t('Each diagnostic’s severity still has to be set. Turning analyzers on doesn’t prove the code is good.', 'La severidad de cada diagnóstico hay que configurarla igual. Activar analizadores no prueba que el código sea bueno.')}</p></At>
    </>,
  },
  {
    id: 'banned', act: 3, kind: 'slide', title: ['Banned APIs', 'APIs prohibidas'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('Banned APIs', 'APIs prohibidas')}</h2>
      <Code lang="console" file="src/BannedSymbols.txt" lines={[
        'P:System.DateTime.Now;Use TimeProvider',
        'P:System.DateTime.UtcNow;Use TimeProvider',
      ]} />
      <Code lang="bash" file="src/.editorconfig" lines={['dotnet_diagnostic.RS0030.severity = error']} />
      <At at={1}>
        <Code lang="console" file="terminal" className="wrap" note={real(t)} lines={[
          '$ dotnet build src/Orders.Api',
          "src\\Orders.Api\\OrderService.cs(9,13): error RS0030: The symbol '[[DateTime.Now]]' is banned in this project: Use TimeProvider",
          'Build FAILED.',
        ]} />
      </At>
    </>,
  },
  {
    id: 'nullable', act: 3, kind: 'slide', title: ['Null warnings as errors', 'Los null, como error'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Null warnings as errors', 'Los null, como error')}</h2>
      <Code lang="xml" file={t('src/Directory.Build.props (excerpt)', 'src/Directory.Build.props (fragmento)')} className="big" lines={[
        '<Nullable>enable</Nullable>',
        '<WarningsAsErrors>nullable</WarningsAsErrors>',
      ]} />
      <At at={1}>
        <Code lang="console" file="terminal" className="wrap" note={real(t)} lines={[
          '$ dotnet build src/Orders.Api',
          'src\\Orders.Api\\OrderService.cs(10,16): error [[CS8602]]: Dereference of a possibly null reference.',
          'Build FAILED.',
        ]} />
      </At>
      <At at={2}>
        <p className="lead amber">{t('Got round with', 'Se salta con')} <code>order!.Customer</code>{t(', and it builds.', ', y compila.')}</p>
      </At>
    </>,
  },
  {
    id: 'fence', act: 3, kind: 'scene', title: ['Architecture as code: a fence', 'Arquitectura como código: una valla'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'logsScene', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('Architecture as code', 'Arquitectura como código')]]} />,
  },
  inventory('inv-arch-1', 3, ['Architecture as code · 1/2', 'Arquitectura como código · 1/2'], 'amber', [
    ['Assembly boundaries', 'Límites de ensamblado', 'Domain, Application, Infrastructure.', ''],
    ['Dependency direction', 'Dirección de dependencias', 'Domain doesn’t reference Infrastructure.', 'Domain no referencia Infrastructure.'],
    ['Module isolation', 'Aislamiento de módulos', 'Billing can’t reference Catalog’s implementation.', 'Billing no referencia la implementación de Catalog.', true],
    ['Visibility', 'Visibilidad', 'Internal implementation types.', 'Tipos de implementación internal.'],
    ['Handler conventions', 'Convenciones de handlers', 'CQRS handlers internal and sealed.', 'Handlers CQRS internal y sealed.', true],
    ['Architecture tests', 'Tests de arquitectura', 'NetArchTest or ArchUnitNET.', 'NetArchTest o ArchUnitNET.', true],
    ['Semantic architecture rules', 'Reglas semánticas', 'Custom Roslyn analyzers.', 'Analizadores Roslyn propios.', true],
    ['Forbidden dependencies', 'Dependencias prohibidas', 'Domain doesn’t depend on ASP.NET Core.', 'Domain no depende de ASP.NET Core.'],
  ]),
  inventory('inv-arch-2', 3, ['Architecture as code · 2/2', 'Arquitectura como código · 2/2'], 'amber', [
    ['Dependency cycles', 'Ciclos de dependencias', 'Reject cycles between modules.', 'Rechazar ciclos entre módulos.'],
    ['Layering rules', 'Reglas de capas', 'No direct access to persistence.', 'Nada de acceso directo a persistencia.'],
    ['Public contracts', 'Contratos públicos', 'Expose only the integration contracts you mean.', 'Exponer solo los contratos de integración que toca.'],
    ['Fitness functions', '', 'Architectural properties, checked automatically.', 'Propiedades de arquitectura, evaluadas solas.'],
    ['Project structure', 'Estructura del proyecto', 'Names, locations, project references.', 'Nombres, ubicaciones y referencias.'],
    ['API contract compatibility', 'Compatibilidad de API', 'Breaking OpenAPI changes.', 'Cambios incompatibles en OpenAPI.'],
    ['Event schema compatibility', 'Esquemas de eventos', 'Incompatible message contracts.', 'Contratos de mensajes incompatibles.'],
    ['Data ownership', 'Propiedad de los datos', 'Each module’s schema and persistence.', 'El esquema y la persistencia de cada módulo.'],
  ]),
  {
    id: 'lighthouse-rules', act: 3, kind: 'slide', title: ['Lighthouse: two Roslyn diagnostics', 'Lighthouse: dos diagnósticos de Roslyn'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Lighthouse: two Roslyn diagnostics', 'Lighthouse: dos diagnósticos de Roslyn')}</h2>
      <div className="pair tight">
        <div className="kind-card hard">
          <Plate kind="hard">LH1001</Plate><b>{t('Handlers internal and sealed', 'Handlers internal y sealed')}</b>
          <span>{t('Implementations of Lighthouse’s ICommandHandler and IQueryHandler.', 'Implementaciones de ICommandHandler e IQueryHandler de Lighthouse.')}</span>
        </div>
        <div className="kind-card hard">
          <Plate kind="hard">LH1002</Plate><b>{t('Siblings only through Contracts', 'Hermanos solo por Contracts')}</b>
          <span>{t('Assembly references inside the configured module family.', 'Referencias de ensamblado dentro de la familia de módulos configurada.')}</span>
        </div>
      </div>
      <At at={1}>
        <Code lang="console" file="Billing" className="mid" mark={[3]} lines={[
          'Billing',
          '   ├── Catalog.Contracts     ALLOWED',
          '   └── Catalog               [[REJECTED]]',
        ]} />
      </At>
      <At at={2}><p className="lead amber">{t('LH1002 checks compile-time references. It doesn’t prove runtime isolation: reflection or network calls go round it.', 'LH1002 mira referencias de compilación. No prueba aislamiento en runtime: la reflexión o una llamada de red pasan por fuera.')}</p></At>
      <Cite>github.com/juangcarmona/lighthouse · src/dotnet/profile/guardrails.md</Cite>
    </>,
  },
  {
    id: 'lh1002-refs', act: 3, kind: 'slide', title: ['The same module, two references', 'El mismo módulo, dos referencias'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('The same module, two references', 'El mismo módulo, dos referencias')}</h2>
      <Code lang="xml" file={t('Billing.csproj · LH1002 rejects it', 'Billing.csproj · LH1002 la rechaza')} className="blocked mid" note={illus(t)} lines={['<ProjectReference Include="../Catalog/Catalog.csproj" />']} />
      <At at={1}><Code lang="xml" file={t('Billing.csproj · allowed', 'Billing.csproj · permitida')} className="allowed mid" note={illus(t)} lines={['<ProjectReference Include="../Catalog.Contracts/Catalog.Contracts.csproj" />']} /></At>
      <p className="small-note">{t('Paths for the example, not copied from the Lighthouse repo.', 'Rutas para el ejemplo, no copiadas del repo de Lighthouse.')}</p>
    </>,
  },
  {
    id: 'build-console', act: 3, kind: 'slide', title: ['No analyzer: the same with MSBuild', 'Sin analizador: lo mismo con MSBuild'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('No analyzer: the same with MSBuild', 'Sin analizador: lo mismo con MSBuild')}</h2>
      <Code lang="xml" file={t('Directory.Build.targets (excerpt)', 'Directory.Build.targets (fragmento)')} lines={[
        '<Error Condition="\'@(_ArchIllegalRef)\' != \'\'"',
        '       Text="Module \'$(_ArchModule)\' must not reference \'@(_ArchIllegalRef)\'" />',
      ]} />
      <At at={1}>
        <Code lang="console" file="terminal" className="wrap" note={real(t)} lines={[
          '$ dotnet build src/Orders.Api',
          'Directory.Build.targets(11,5): error : Module \'[[Orders]]\' must not reference \'[[Billing.Infrastructure]]\' [src\\Orders.Api\\Orders.Api.csproj]',
          'Build FAILED.',
        ]} />
      </At>
    </>,
  },
  {
    id: 'arch-test', act: 3, kind: 'slide', title: ['An architecture test in CI', 'Un test de arquitectura en CI'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('An architecture test in CI', 'Un test de arquitectura en CI')}</h2>
      <Code lang="csharp" file="ControllerRules.cs" mark={[5]} lines={[
        '[Fact]',
        'public void Controllers_no_dependen_de_EF_Core() =>',
        '    Assert.Empty(Types.InAssembly(typeof(OrdersController).Assembly)',
        '        .That().ResideInNamespace("Orders.Api.Controllers")',
        '        .ShouldNot().HaveDependencyOn("Microsoft.EntityFrameworkCore")',
        '        .GetResult().FailingTypeNames ?? []);',
      ]} />
      <At at={1}>
        <Code lang="console" file="dotnet test" note={real(t)} mark={[3]} lines={[
          'Failed Orders.ArchTests.ControllerRules.Controllers_no_dependen_de_EF_Core',
          'Assert.Empty() Failure: Collection was not empty',
          'Collection: ["Orders.Api.Controllers.OrdersController"]',
        ]} />
      </At>
    </>,
  },
  {
    id: 'five-levels', act: 3, kind: 'slide', title: ['The same rule, five levels', 'La misma regla, cinco niveles'], steps: 5, layout: 'full',
    content: t => <>
      <h2>{t('The same rule, five levels', 'La misma regla, cinco niveles')}</h2>
      <div className="levels">
        <List kind="hard" scale={['soft', 'amber', 'hard', 'hard', 'hard max']} items={[
          [t('1 · Written instruction', '1 · Instrucción escrita'), <><code>All CQRS handlers must be internal and sealed.</code> {t('The agent can ignore it.', 'El agente puede ignorarla.')}</>],
          [t('2 · AI review', '2 · Review con IA'), t('A separate reviewer checks the rule. It can miss it.', 'Otro revisor mira la regla. Se le puede escapar.')],
          [t('3 · Architecture test', '3 · Test de arquitectura'), <><code>Assert.True(handlerType.IsNotPublic); Assert.True(handlerType.IsSealed);</code> {t('If it finds every handler.', 'Si encuentra todos los handlers.')}</>],
          [t('4 · Roslyn analyzer', '4 · Analizador Roslyn'), t('LH1001 rejects the handler in the build.', 'LH1001 rechaza el handler en la build.')],
          [t('5 · Protected enforcement', '5 · Enforcement protegido'), t('Required CI. The implementer can’t remove the analyzer, turn the rule off, suppress it, change the verifier or fake the result.', 'CI obligatorio. Quien implementa no puede quitar el analizador, apagar la regla, suprimirla, cambiar el verificador ni falsear el resultado.')],
        ]} />
      </div>
    </>,
  },
  {
    id: 'steel', act: 3, kind: 'scene', title: ['Tests: steel', 'Tests: la barrera metálica'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'barrierScene', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('Tests: steel', 'Tests: la barrera metálica')]]} />,
  },
  inventory('inv-tests-behaviour', 3, ['Tests · behaviour', 'Tests · comportamiento'], 'amber', [
    ['Unit', 'Unitarios', 'xUnit, NUnit, MSTest', ''],
    ['Integration', 'Integración', 'Testcontainers for .NET', ''],
    ['Functional', 'Funcionales', 'WebApplicationFactory', ''],
    ['End-to-end', '', 'Playwright for .NET', ''],
    ['Acceptance', 'Aceptación', 'Reqnroll', ''],
    ['Regression', 'Regresión', 'Reproduce a known defect, then block it.', 'Reproducir un defecto conocido y blindarlo.'],
    ['Negative', 'Negativos', 'Invalid input gets rejected.', 'Que la entrada inválida se rechace.'],
    ['Authorisation', 'Autorización', 'Isolation between users or tenants.', 'Aislamiento entre usuarios o tenants.', true],
    ['Contract', 'Contrato', 'PactNet', ''],
    ['Snapshot', '', 'Verify', ''],
    ['Golden master', '', 'Compare against an approved baseline.', 'Comparar con un comportamiento aprobado.'],
  ], { head: ['None of these is hard by itself: it is when its failure blocks something.', 'Ninguno es duro por sí mismo: lo es cuando su fallo bloquea algo.'] }),
  inventory('inv-tests-explore', 3, ['Tests · exploration and effectiveness', 'Tests · exploración y eficacia'], 'amber', [
    ['Property-based', 'Basados en propiedades', 'FsCheck', '', true],
    ['Mutation testing', 'Tests de mutación', 'Stryker.NET', '', true],
    ['Fuzzing', '', 'SharpFuzz', '', true],
    ['Differential', 'Diferenciales', 'Compare independent implementations.', 'Comparar implementaciones independientes.'],
    ['Code coverage', 'Cobertura', 'Coverlet', ''],
    ['Changed-code coverage', 'Cobertura del código cambiado', 'Only what was touched.', 'Solo lo que se ha tocado.'],
    ['Formal verification', 'Verificación formal', 'Z3, TLA+ where it applies.', 'Z3, TLA+ donde aplique.', true],
  ]),
  inventory('inv-tests-ops', 3, ['Tests · operational properties', 'Tests · propiedades operativas'], 'amber', [
    ['Performance regression', 'Regresión de rendimiento', 'BenchmarkDotNet', ''],
    ['Load', 'Carga', 'NBomber, k6', ''],
    ['Accessibility', 'Accesibilidad', 'axe-core', ''],
    ['Visual regression', 'Regresión visual', 'Playwright screenshots.', 'Capturas con Playwright.'],
    ['Database migrations', 'Migraciones', 'EF Core against a real test database.', 'EF Core contra una base de datos real.', true],
    ['Concurrency', 'Concurrencia', 'Races and lost updates.', 'Carreras y actualizaciones perdidas.'],
    ['Resilience', 'Resiliencia', 'Failures, latency, dependencies down.', 'Fallos, latencia y dependencias caídas.'],
  ]),
  {
    id: 'migrations', act: 3, kind: 'slide', title: ['Migrations up to date', 'Migraciones al día'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('Migrations up to date', 'Migraciones al día')}</h2>
      <Code lang="yaml" file={t('.github/workflows/ci.yml (excerpt)', '.github/workflows/ci.yml (fragmento)')} mark={[3]} lines={[
        '- run: dotnet tool restore',
        '- name: Migrations up to date',
        '  run: dotnet ef migrations has-pending-model-changes',
        '       --project src/Orders.Infrastructure',
      ]} />
      <At at={1}>
        <Code lang="console" file="terminal" className="wrap" note={real(t)} mark={[2]} lines={[
          '$ dotnet ef migrations has-pending-model-changes --project src/Orders.Infrastructure',
          'Changes have been made to the model since the last migration. Add a new migration.',
          'exit 1',
        ]} />
      </At>
    </>,
  },
  {
    id: 'mutation', act: 3, kind: 'slide', title: ['Who tests the tests?', '¿Quién prueba los tests?'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Who tests the tests?', '¿Quién prueba los tests?')}</h2>
      <Code lang="csharp" file={t('InvoiceAccess.cs · original', 'InvoiceAccess.cs · original')} className="allowed" note={illus(t)} lines={['return invoice.TenantId == currentTenantId;']} />
      <At at={1}><Code lang="csharp" file={t('mutant · Stryker.NET', 'mutante · Stryker.NET')} className="blocked" note={illus(t)} lines={['return invoice.TenantId [[!=]] currentTenantId;']} /></At>
      <At at={2}><p className="lead amber">{t('If the tests stay green, they missed a change that matters. All the more when the agent wrote the code and the tests.', 'Si los tests siguen en verde, no han visto un cambio que importa. Más aún si el agente escribió el código y los tests.')}</p></At>
    </>,
  },
  {
    id: 'explore-trio', act: 3, kind: 'slide', title: ['Beyond the examples you picked', 'Más allá de los ejemplos que elegiste'], steps: 3, layout: 'full',
    content: t => <>
      <h2>{t('Beyond the examples you picked', 'Más allá de los ejemplos que elegiste')}</h2>
      <div className="trio">
        <div className="kind-card hard"><Plate kind="hard">FsCheck</Plate><b>{t('Properties', 'Propiedades')}</b>
          <span>{t('A valid transfer keeps the combined balance of both accounts.', 'Una transferencia válida conserva el saldo conjunto de las dos cuentas.')}</span></div>
        <At at={1} className="kind-card hard"><Plate kind="hard">SharpFuzz</Plate><b>Fuzzing</b>
          <span>{t('Generated or mutated input looks for the unexpected. Not deterministic unless seeds, inputs and environment are fixed.', 'Entradas generadas o mutadas buscan lo inesperado. No es determinista si no fijas semillas, entradas y entorno.')}</span></At>
        <At at={2} className="kind-card hard"><Plate kind="hard">Z3 · TLA+</Plate><b>{t('Formal', 'Formal')}</b>
          <span>{t('Critical invariants, modelled and checked. They don’t prove an arbitrary C# app correct.', 'Invariantes críticos, modelados y comprobados. No demuestran que una app C# cualquiera sea correcta.')}</span></At>
      </div>
      <At at={3}><p className="lead">{t('A test checks what its assertions say, with the inputs it runs. Green isn’t correct; coverage is a proxy.', 'Un test comprueba lo que dicen sus asserts, con las entradas que ejecuta. Verde no es correcto; la cobertura es una aproximación.')}</p></At>
    </>,
  },
  {
    id: 'tenant-rule', act: 3, kind: 'slide', title: ['A business rule becomes a test', 'Una regla de negocio se vuelve test'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('A business rule becomes a test', 'Una regla de negocio se vuelve test')}</h2>
      <p className="lead">{t('“A user must not read an invoice that belongs to another tenant.”', '«Un usuario no puede leer una factura de otro tenant.»')}</p>
      <At at={1}>
        <Code lang="csharp" file="InvoiceAuthorizationTests.cs" className="mid" note={illus(t)} mark={[8, 9, 10]} lines={[
          '[Fact]',
          'public async Task TenantA_CannotRead_TenantB_Invoice()',
          '{',
          '    using var client = CreateAuthenticatedClient(TenantA);',
          '    var response = await client.GetAsync(',
          '        $"/api/invoices/{TenantBInvoiceId}");',
          '',
          '    Assert.Equal(',
          '        HttpStatusCode.Forbidden,',
          '        response.StatusCode);',
          '}',
        ]} />
      </At>
    </>,
  },
  {
    id: 'tenant-fail', act: 3, kind: 'slide', title: ['Someone removes the check', 'Alguien quita la comprobación'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Someone removes the check', 'Alguien quita la comprobación')}</h2>
      <Code lang="console" file="GetInvoice.cs · diff" className="mid" note={illus(t)} mark={[2]} lines={[
        '  var invoice = await db.Invoices.FindAsync(id, ct);',
        '- if (invoice.TenantId != user.TenantId) return Forbid();',
        '  return Ok(invoice);',
      ]} />
      <At at={1}><div className="pipeline"><i className="fail">TenantA_CannotRead_TenantB_Invoice ✘</i><span>→</span><i className="fail">{t('required check ✘', 'check obligatorio ✘')}</i><span>→</span><i className="fail">{t('merge blocked', 'merge bloqueado')}</i></div></At>
      <At at={2}>
        <Flow nodes={[
          [t('Written requirement', 'Requisito escrito'), 'soft'],
          [t('Probabilistic review', 'Review probabilística'), 'soft'],
          [t('Executable check', 'Check ejecutable'), 'hard'],
          [t('Mandatory enforcement', 'Enforcement obligatorio'), 'hard'],
          [t('Protected verification', 'Verificación protegida'), 'hard'],
        ]} from={2} together />
      </At>
    </>,
  },
  inventory('inv-security-1', 3, ['Security and supply chain · 1/2', 'Seguridad y cadena de suministro · 1/2'], 'amber', [
    ['SAST', '', 'CodeQL, Semgrep, SonarQube', ''],
    ['SCA', '', 'NuGet Audit, Dependabot, Trivy', '', true],
    ['DAST', '', 'OWASP ZAP', ''],
    ['Secret scanning', 'Escaneo de secretos', 'Gitleaks, GitHub Secret Scanning', ''],
    ['Push protection', '', 'Reject detected credentials on push.', 'Rechazar credenciales en el push.'],
    ['Dependency allowlists', 'Allowlists de dependencias', 'Only approved packages or sources.', 'Solo paquetes o fuentes aprobados.'],
    ['Dependency denylists', 'Denylists de dependencias', 'Forbidden packages.', 'Paquetes prohibidos.'],
    ['Trusted package sources', 'Fuentes de confianza', 'nuget.config and package source mapping.', 'nuget.config y package source mapping.'],
    ['Dependency pinning', 'Versiones fijadas', 'Directory.Packages.props', ''],
    ['Locked restore', 'Restore bloqueado', 'packages.lock.json', '', true],
    ['SDK pinning', 'SDK fijado', 'global.json', ''],
  ], { head: ['None of these is hard by itself: it is when its failure blocks something.', 'Ninguno es duro por sí mismo: lo es cuando su fallo bloquea algo.'] }),
  inventory('inv-security-2', 3, ['Security and supply chain · 2/2', 'Seguridad y cadena de suministro · 2/2'], 'amber', [
    ['License compliance', 'Licencias', 'Reject forbidden licences.', 'Rechazar licencias prohibidas.'],
    ['SBOM', '', 'CycloneDX, Syft', ''],
    ['Artifact signing', 'Firma de artefactos', 'Sigstore, Cosign', ''],
    ['Build provenance', 'Procedencia de la build', 'Attestations and SLSA.', 'Attestations y SLSA.'],
    ['Container scanning', 'Escaneo de contenedores', 'Trivy, Grype', ''],
    ['IaC scanning', 'Escaneo de IaC', 'Checkov, Trivy, PSRule', ''],
    ['Policy as Code', '', 'OPA/Rego, Conftest, Azure Policy', ''],
    ['Kubernetes admission', 'Admisión en Kubernetes', 'Kyverno, Gatekeeper', ''],
    ['Severity gates', 'Umbrales de severidad', 'Reject dependencies by policy.', 'Rechazar dependencias según política.'],
    ['Security configuration', 'Configuración segura', 'Insecure CORS, TLS or authentication.', 'CORS, TLS o autenticación inseguros.'],
    ['Sensitive data controls', 'Datos sensibles', 'No secrets or personal data where they don’t belong.', 'Ni secretos ni datos personales donde no tocan.'],
  ]),
  {
    id: 'nuget', act: 3, kind: 'slide', title: ['NuGet: locked and audited', 'NuGet: bloqueado y auditado'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('NuGet: locked and audited', 'NuGet: bloqueado y auditado')}</h2>
      <Code lang="xml" file={t('Directory.Build.props (excerpt)', 'Directory.Build.props (fragmento)')} className="mid" lines={[
        '<RestorePackagesWithLockFile>true</RestorePackagesWithLockFile>',
        '<NuGetAudit>true</NuGetAudit>',
        '<NuGetAuditMode>all</NuGetAuditMode>',
        '<NuGetAuditLevel>low</NuGetAuditLevel>',
      ]} />
      <Code lang="bash" file="CI" className="mid" lines={['dotnet restore --locked-mode']} />
      <At at={1}><p className="lead">{t('The lock file pins what resolves. NuGet Audit reports known advisories; whether that blocks depends on severity and policy. A locked package can still be vulnerable.', 'El lock fija lo que se resuelve. NuGet Audit avisa de vulnerabilidades conocidas; que bloquee depende de la severidad y la política. Un paquete fijado puede seguir siendo vulnerable.')}</p></At>
      <At at={2}><p className="lead amber">{t('Running deterministically doesn’t mean detecting everything.', 'Ejecutar de forma determinista no es detectarlo todo.')}</p></At>
    </>,
  },

  // Stage 4 · Who is driving? Delivery, the agent's own authority, hooks, budgets and people.
  {
    id: 'officer', act: 4, kind: 'scene', title: ['Who is driving?', '¿Quién conduce?'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'stop', end: 'halt' }),
    content: t => <Caption lines={[['hard', t('Who is driving?', '¿Quién conduce?')], ['soft', t('And who lets it through?', '¿Y quién le deja pasar?')]]} stack />,
  },
  {
    id: 'surfaces', act: 4, kind: 'slide', title: ['Four surfaces, and who can remove them', 'Cuatro superficies y quién puede quitarlas'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('Four surfaces, and who can remove them', 'Cuatro superficies y quién puede quitarlas')}</h2>
      <table className="rules hard big">
        <thead><tr><th>{t('Surface', 'Superficie')}</th><th>{t('What it stops', 'Qué detiene')}</th><th>{t('Who can remove it', 'Quién la quita')}</th></tr></thead>
        <tbody>
          <tr><td>Commit</td><td>{t('the commit', 'el commit')}</td><td><code>git commit --no-verify</code></td></tr>
          <tr><td>Build</td><td>{t('compilation', 'la compilación')}</td><td>{t('whoever edits the .csproj, the agent included', 'quien edite el .csproj, el agente incluido')}</td></tr>
          <tr><td>{t('Required CI', 'CI obligatorio')}</td><td>{t('the merge', 'el merge')}</td><td>{t('a repo admin', 'un admin del repo')}</td></tr>
          <tr><td>{t('Agent harness', 'Harness del agente')}</td><td>{t('the agent, before it acts', 'al agente, antes de actuar')}</td><td>{t('whoever manages', 'quien gestiona')} <code>managed-settings.json</code></td></tr>
        </tbody>
      </table>
      <At at={1}><p className="lead amber">{t('The agent now starts what a person used to. Guard the software and the one producing it.', 'El agente ahora inicia lo que antes hacía una persona. Hay que vigilar el software y a quien lo produce.')}</p></At>
    </>,
  },
  {
    id: 'commit', act: 4, kind: 'slide', title: ['Commit: Git hooks', 'Commit: hooks de Git'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('Commit: Git hooks', 'Commit: hooks de Git')}</h2>
      <Code lang="bash" file=".husky/pre-commit" className="big" lines={[
        '(cd "$REPO_ROOT" && dotnet csharpier format $STAGED_CS)',
        '(cd "$REPO_ROOT/src/frontend" && pnpm exec lint-staged)',
      ]} />
      <Code lang="bash" file=".husky/commit-msg" className="big" lines={['pnpm exec commitlint --edit "$COMMIT_MSG_FILE"']} />
      <p className="lead amber">{t('Skipped with', 'Se salta con')} <code>git commit --no-verify</code></p>
    </>,
  },
  inventory('inv-delivery-1', 4, ['Git and delivery · 1/2', 'Git y entrega · 1/2'], 'amber', [
    ['Git hooks', '', 'Check local operations.', 'Validar operaciones en local.'],
    ['Commit conventions', 'Convenciones de commit', 'commitlint or similar.', 'commitlint o equivalente.'],
    ['Branch protection', 'Rama protegida', 'No direct pushes to main.', 'Nada de push directo a main.'],
    ['Repository rulesets', '', 'Repository policies in one place.', 'Políticas del repo, centralizadas.'],
    ['Required status checks', 'Checks obligatorios', 'Build, tests and security.', 'Build, tests y seguridad.', true],
    ['Required PR reviews', 'Reviews obligatorias', 'Approval before integration.', 'Aprobación antes de integrar.'],
    ['CODEOWNERS', '', 'Owners and reviewers, when enforced.', 'Dueños y revisores, si se exige.'],
    ['Separation of duties', 'Separación de funciones', 'Nobody approves their own change.', 'Nadie se aprueba a sí mismo.'],
    ['Merge queues', '', 'Verify against the integration candidate.', 'Verificar contra el candidato de integración.'],
    ['Stale approval dismissal', 'Aprobaciones caducadas', 'Old reviews stop counting.', 'Las reviews viejas dejan de contar.'],
    ['Signed commits', 'Commits firmados', 'Verifiable signatures.', 'Firmas verificables.'],
    ['Diff size limits', 'Límite de tamaño del diff', 'Escalate oversized changes.', 'Escalar cambios demasiado grandes.'],
  ], { head: ['None of these is hard by itself: it is when its failure blocks something.', 'Ninguno es duro por sí mismo: lo es cuando su fallo bloquea algo.'] }),
  inventory('inv-delivery-2', 4, ['Git and delivery · 2/2', 'Git y entrega · 2/2'], 'amber', [
    ['Path restrictions', 'Rutas restringidas', 'Protected surfaces need authorisation.', 'Superficies protegidas, con autorización.'],
    ['Issue traceability', 'Trazabilidad', 'Linked work item or requirement.', 'Trabajo o requisito asociado.'],
    ['Protected workflows', 'Workflows protegidos', 'Nobody tampers with verification.', 'Nadie manipula la verificación.', true],
    ['Trusted status provenance', 'Procedencia de los checks', 'Results from authorised apps only.', 'Resultados solo de apps autorizadas.'],
    ['Immutable artifacts', 'Artefactos inmutables', 'Promote what was verified.', 'Promover lo que se verificó.'],
    ['Release contracts', 'Contratos de release', 'Metadata, artifacts and evidence.', 'Metadatos, artefactos y evidencia.'],
    ['Environment approvals', 'Aprobación de entornos', 'Authorise before deploying.', 'Autorizar antes de desplegar.'],
    ['Progressive delivery', 'Entrega progresiva', 'Limited initial exposure.', 'Exposición inicial limitada.'],
    ['Canary deployments', 'Canary', 'Try it on a small population.', 'Probar con una población pequeña.'],
    ['Feature flags', '', 'Control activation and exposure.', 'Controlar activación y exposición.'],
    ['Automated rollback', 'Rollback automático', 'Revert when failure criteria are met.', 'Revertir si se cumplen criterios de fallo.'],
  ]),
  {
    id: 'pipeline', act: 4, kind: 'slide', title: ['A pipeline is not a gate', 'Un pipeline no es un gate'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('A pipeline is not a gate', 'Un pipeline no es un gate')}</h2>
      <div className="code-pair even">
        <Code lang="yaml" file={t('ci.yml (fragment, not a whole workflow)', 'ci.yml (fragmento, no un workflow entero)')} className="mid" note={illus(t)} lines={[
          'steps:',
          '  - run: dotnet restore --locked-mode',
          '  - run: dotnet build --no-restore',
          '  - run: dotnet test --no-build',
          '  - run: dotnet format --verify-no-changes',
        ]} />
        <Inventory t={t} kind="hard" cols={1} names at={1} items={[
          ['Local hooks can be skipped.', 'Los hooks locales se pueden saltar.', '', ''],
          ['A CI job isn’t a merge gate until it’s required.', 'Un job de CI no es un gate hasta que es obligatorio.', '', ''],
          ['CODEOWNERS alone doesn’t require approval.', 'CODEOWNERS solo no exige aprobación.', '', ''],
          ['Green means nothing if the agent can change the criteria.', 'El verde no vale si el agente puede cambiar el criterio.', '', ''],
          ['A green build doesn’t prove which artifact ships.', 'Una build verde no prueba qué artefacto se despliega.', '', ''],
        ]} />
      </div>
      <At at={2}><p className="lead amber">{t('Build once. Verify the artifact. Promote the same artifact.', 'Construye una vez. Verifica el artefacto. Promueve ese mismo artefacto.')}</p></At>
    </>,
  },
  {
    id: 'agent-can', act: 4, kind: 'slide', title: ['What the agent can actually do', 'Lo que el agente puede hacer de verdad'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('What the agent can actually do', 'Lo que el agente puede hacer de verdad')}</h2>
      <Chips kind="hard" className="big" items={[t('read private code', 'leer código privado'), t('run commands', 'ejecutar comandos'), t('install packages', 'instalar paquetes'), t('change configuration', 'cambiar configuración'), t('call APIs', 'llamar a APIs'), t('use MCP tools', 'usar herramientas MCP'), t('open issues and PRs', 'abrir issues y PRs'), t('change infrastructure', 'tocar infraestructura'), t('deploy', 'desplegar'), t('read credentials', 'leer credenciales'), t('start other agents', 'lanzar otros agentes')]} />
      <At at={1}>
        <div className="code-pair even">
          <Code lang="markdown" file={t('Instruction', 'Instrucción')} className="soft-file mid" lines={['Do not modify production.']} />
          <Code lang="markdown" file="Enforcement" className="hard-file mid wrap" lines={[t('No production credentials. No authorised deploy tool. No network path to production.', 'Sin credenciales de producción. Sin herramienta de despliegue autorizada. Sin ruta de red a producción.')]} />
        </div>
      </At>
      <At at={2}><p className="lead amber">{t('The instruction guides. Removing the capability prevents the operation.', 'La instrucción guía. Quitar la capacidad impide la operación.')}</p></At>
    </>,
  },
  inventory('inv-identity-1', 4, ['Identity, permissions and isolation · 1/2', 'Identidad, permisos y aislamiento · 1/2'], 'amber', [
    ['Least privilege', 'Mínimo privilegio', 'A GitHub App with narrow permissions.', 'Una GitHub App con permisos estrechos.'],
    ['Read-only mode', 'Solo lectura', 'The reviewer can’t edit code.', 'El revisor no puede editar código.'],
    ['Filesystem sandbox', '', 'Writes only to the authorised workspace.', 'Escribir solo en el workspace autorizado.'],
    ['Process isolation', 'Aislamiento de procesos', 'Container, VM or microVM.', 'Contenedor, VM o microVM.'],
    ['Network sandbox', 'Red aislada', 'Restricted connectivity.', 'Conectividad restringida.'],
    ['Egress filtering', 'Filtrado de salida', 'Only authorised destinations.', 'Solo destinos autorizados.'],
    ['Tool allowlists', 'Herramientas permitidas', 'Only the tools it needs.', 'Solo las que necesita.'],
    ['Command restrictions', 'Comandos restringidos', 'Reject forbidden operations.', 'Rechazar operaciones prohibidas.', true],
    ['MCP authorisation', 'Autorización MCP', 'Specific tools and capabilities.', 'Herramientas y capacidades concretas.'],
    ['Parameter validation', 'Validación de parámetros', 'Tool arguments against a schema.', 'Argumentos contra un esquema.'],
  ]),
  inventory('inv-identity-2', 4, ['Identity, permissions and isolation · 2/2', 'Identidad, permisos y aislamiento · 2/2'], 'amber', [
    ['Short-lived credentials', 'Credenciales efímeras', 'Temporary tokens through OIDC.', 'Tokens temporales con OIDC.'],
    ['Credential isolation', 'Credenciales aisladas', 'Production secrets outside the agent process.', 'Secretos de producción fuera del proceso del agente.'],
    ['Environment separation', 'Entornos separados', 'Development, verification, deployment.', 'Desarrollo, verificación y despliegue.'],
    ['Workspace isolation', 'Workspaces aislados', 'One working copy per task.', 'Una copia de trabajo por tarea.'],
    ['Data access policies', 'Acceso a datos', 'No data across customers.', 'Nada de datos cruzados entre clientes.'],
    ['Delegation boundaries', 'Límites de delegación', 'A subagent gains no authority.', 'Un subagente no gana autoridad.'],
    ['Default deny', 'Denegar por defecto', 'What isn’t authorised, isn’t allowed.', 'Lo no autorizado, no.'],
    ['Secret brokerage', 'Intermediario de secretos', 'A trusted service does the privileged part.', 'Un servicio de confianza hace lo privilegiado.'],
    ['Input provenance', 'Procedencia de la entrada', 'Where each instruction came from, and its trust.', 'De dónde viene cada instrucción y cuánto fiarse.'],
  ]),
  {
    id: 'not-boundaries', act: 4, kind: 'slide', title: ['What is not a boundary', 'Lo que no es una frontera'], steps: 5, layout: 'full',
    content: t => <>
      <h2>{t('What is not a boundary', 'Lo que no es una frontera')}</h2>
      <List kind="hard" items={[
        [t('A git worktree', 'Un git worktree'), t('It isolates code changes. It isn’t a security sandbox.', 'Aísla cambios de código. No es un sandbox de seguridad.')],
        [t('A container', 'Un contenedor'), t('Only a boundary if its runtime is configured for it.', 'Solo es frontera si su runtime está configurado para serlo.')],
        ['MCP', t('A protocol to plug in tools, not an authorisation system.', 'Un protocolo para conectar herramientas, no un sistema de autorización.')],
        [t('The system prompt', 'El system prompt'), t('It doesn’t replace access control.', 'No sustituye al control de acceso.')],
        [t('A README, an issue, a web page', 'Un README, una issue, una web'), t('Reading a malicious instruction doesn’t authorise running it.', 'Leer una instrucción maliciosa no autoriza a ejecutarla.')],
      ]} />
    </>,
  },
  {
    id: 'in-car', act: 4, kind: 'scene', title: ['In the car', 'En el coche'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'paintAlone', traffic: [{ at: 1, outcome: 'assist' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('In the car', 'En el coche')], ['soft', t('The agent tries; the car won’t do it', 'El agente lo intenta y el coche no obedece')]]} stack />,
  },
  {
    id: 'deny', act: 4, kind: 'slide', title: ['Commands the agent can’t run', 'Comandos que el agente no puede ejecutar'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Commands the agent can’t run', 'Comandos que el agente no puede ejecutar')}</h2>
      <Code lang="json" file="managed-settings.json · permissions.deny" lines={[
        '"Bash(git push --force *)",',
        '"Bash(git commit --no-verify *)"',
      ]} />
      <At at={1}>
        <Code lang="console" file={t('BLOCKED · it matches the rule', 'BLOQUEADO · coincide con la regla')} className="blocked" lines={['$ git push --force origin main']} />
      </At>
      <At at={2}>
        <Code lang="console" file={t('IT RUNS · the same push, other text', 'SE EJECUTA · el mismo push, otro texto')} className="slips" lines={['$ git [[-C .]] push --force origin main']} />
        <p className="small-note">{t('The rule compares the command’s text, not what it does. It narrows. The boundary is elsewhere: restricted credentials, server-side repo rules, file and network sandbox.', 'La regla compara el texto del comando, no lo que hace. Esto estrecha. La frontera está en otro sitio: credenciales limitadas, reglas del repo en el servidor, sandbox de ficheros y red.')}</p>
      </At>
      <Cite>{t('Claude Code docs, permissions · OWASP LLM06:2025 Excessive Agency', 'Documentación de Claude Code, permissions · OWASP LLM06:2025 Excessive Agency')}</Cite>
    </>,
  },
  {
    id: 'hooks', act: 4, kind: 'slide', title: ['Hooks: where you can step in', 'Hooks: dónde se puede intervenir'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Hooks: where you can step in', 'Hooks: dónde se puede intervenir')}</h2>
      <table className="rules hard mid">
        <thead><tr><th>{t('Hook', 'Hook')}</th><th>{t('Example', 'Ejemplo')}</th></tr></thead>
        <tbody>
          <tr><td>{t('Session start', 'Inicio de sesión')}</td><td>{t('Check environment and configuration.', 'Validar entorno y configuración.')}</td></tr>
          <tr><td>{t('Prompt submission', 'Envío de prompt')}</td><td>{t('Look at the request before the model does.', 'Revisar la petición antes que el modelo.')}</td></tr>
          <tr><td>{t('Before a tool runs', 'Antes de una herramienta')}</td><td>{t('Reject edits to protected paths.', 'Rechazar ediciones en rutas protegidas.')}</td></tr>
          <tr><td>{t('After a tool runs', 'Después de una herramienta')}</td><td>{t('Format or inspect the changed files.', 'Formatear o inspeccionar lo cambiado.')}</td></tr>
          <tr><td>{t('Completion', 'Al terminar')}</td><td>{t('Require verification before it finishes.', 'Exigir verificación antes de acabar.')}</td></tr>
          <tr><td>{t('Subagent completion', 'Al terminar un subagente')}</td><td>{t('Validate what the worker hands back.', 'Validar lo que entrega.')}</td></tr>
          <tr><td>{t('Context compaction', 'Compactación de contexto')}</td><td>{t('Restore required context and constraints.', 'Reponer contexto y restricciones.')}</td></tr>
        </tbody>
      </table>
      <At at={1}><p className="small-note">{t('Families of interception points: not every agent has every event.', 'Familias de puntos de interceptación: no todos los agentes tienen todos los eventos.')}</p></At>
      <At at={2}><p className="lead amber">{t('A hook intercepts. A policy decides. Enforcement says whether it can be bypassed.', 'Un hook intercepta. Una política decide. El enforcement dice si se puede saltar.')}</p></At>
    </>,
  },
  {
    id: 'agent-hook', act: 4, kind: 'slide', title: ['A PreToolUse hook', 'Un hook PreToolUse'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('A PreToolUse hook', 'Un hook PreToolUse')}</h2>
      <Code lang="javascript" file={t('.claude/hooks/no-piped-verdicts.mjs (no import)', '.claude/hooks/no-piped-verdicts.mjs (sin el import)')} mark={[5, 8]} lines={[
        "const { tool_input } = JSON.parse(readFileSync(0, 'utf8'));",
        "const cmd = tool_input.command ?? '';",
        'const runsTests = /\\b(dotnet test|pytest|npm test)\\b/.test(cmd);',
        'const piped = /\\|\\s*(tail|head|grep)\\b/.test(cmd);',
        'if (runsTests && piped && !/pipefail/.test(cmd)) {',
        '  console.error(',
        "    'The exit code comes from tail, not from the tests. Use set -o pipefail.');",
        '  process.exit(2);',
        '}',
      ]} />
    </>,
  },
  {
    id: 'agent-console', act: 4, kind: 'slide', title: ['The hook, two commands', 'El hook, dos comandos'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('The hook, two commands', 'El hook, dos comandos')}</h2>
      <Code lang="console" file={t('BLOCKED · the command does not run', 'BLOQUEADO · el comando no se ejecuta')} className="blocked" note={real(t)} mark={[2]} lines={[
        '# the agent tries: dotnet test | tail -5',
        'The exit code comes from tail, not from the tests. Use set -o pipefail.',
        'exit 2',
      ]} />
      <p className="small-note">{t('The agent reads this message and tries again. A teaching example: it reads the command’s text and doesn’t prove pipefail is on.', 'El agente lee este mensaje y reintenta. Es un ejemplo para enseñar: mira el texto del comando y no prueba que pipefail esté activo.')}</p>
      <At at={1}>
        <Code lang="console" file={t('ALLOWED', 'PERMITIDO')} className="allowed" note={real(t)} lines={[
          '# the agent tries: set -o pipefail && dotnet test | tail -5',
          'exit 0',
        ]} />
      </At>
    </>,
  },
  {
    id: 'stop-console', act: 4, kind: 'slide', title: ['A Stop hook: finishing isn’t accepting', 'Un hook Stop: terminar no es aceptar'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('A Stop hook: finishing isn’t accepting', 'Un hook Stop: terminar no es aceptar')}</h2>
      <Code lang="console" file={t('BLOCKED · the agent keeps working', 'BLOQUEADO · el agente sigue trabajando')} className="blocked" note={real(t)} mark={[2]} lines={[
        '$ echo \'{"stop_hook_active":false}\' | node tests-before-done.mjs',
        'dotnet test is failing. Fix it before you finish.',
        'exit 2',
      ]} />
      <At at={1}>
        <Code lang="console" file={t('IT LETS IT STOP · the second time round', 'LE DEJA PARAR · a la segunda')} className="slips" note={real(t)} lines={[
          '$ echo \'{"stop_hook_active":true}\' | node tests-before-done.mjs',
          'exit 0',
        ]} />
        <p className="small-note">{t('Without that line, a test that can’t pass keeps the agent in a loop. So the agent can stop with red tests; what it can’t do is get the change accepted, because CI runs the tests itself.', 'Sin esa línea, un test que no puede pasar deja al agente en bucle. Así que el agente puede terminar en rojo; lo que no puede es que se acepte el cambio, porque CI lanza los tests por su cuenta.')}</p>
      </At>
    </>,
  },
  {
    id: 'safe-outputs', act: 4, kind: 'slide', title: ['The agent proposes, someone else executes', 'El agente propone, otro ejecuta'], steps: 3, layout: 'full',
    content: t => <>
      <h2>{t('The agent proposes, someone else executes', 'El agente propone, otro ejecuta')}</h2>
      <div className="flow">
        <div className="node soft"><small>{t('Agent', 'Agente')}</small>{t('Proposed action', 'Acción propuesta')}</div>
        <div className="node"><small>{t('Trusted policy', 'Política de confianza')}</small>{t('identity · scope · arguments · policy · workflow state · authorisation · evidence', 'identidad · alcance · argumentos · política · estado del flujo · autorización · evidencia')}</div>
        <div className="node split">
          <span className="node ok"><small>ALLOW</small>{t('Authorised executor', 'Ejecutor autorizado')}</span>
          <span className="node hard"><small>DENY</small>{t('Block or escalate', 'Bloquear o escalar')}</span>
        </div>
      </div>
      <At at={1}><p className="lead">{t('GitHub Agentic Workflows, Safe Outputs: the agent asks for an issue; it never gets GitHub write access. The host validates the request and creates it.', 'GitHub Agentic Workflows, Safe Outputs: el agente pide una issue; nunca recibe permisos de escritura en GitHub. El host valida la petición y la crea.')}</p></At>
      <At at={2}><Chips kind="hard" items={[t('structured output schemas', 'esquemas de salida'), t('trusted tool brokers', 'brokers de herramientas'), t('protected paths', 'rutas protegidas'), t('parameter validation', 'validación de parámetros'), 'PDP', 'PEP', 'fail-closed']} /></At>
      <At at={3}><p className="lead amber">{t('Valid JSON is not an authorised operation. You need the schema and the authorisation.', 'Un JSON válido no es una operación autorizada. Hace falta el esquema y la autorización.')}</p></At>
    </>,
  },
  inventory('inv-autonomy-1', 4, ['Bounded autonomy · 1/2', 'Autonomía acotada · 1/2'], 'amber', [
    ['Maximum iterations', 'Máximo de iteraciones', 'Stop after N cycles.', 'Parar tras N ciclos.'],
    ['Retry limits', 'Límite de reintentos', 'No endless retries.', 'Nada de reintentar sin fin.'],
    ['Correction budgets', 'Presupuesto de correcciones', 'Bounded review-and-repair rounds.', 'Rondas de revisión y arreglo, acotadas.', true],
    ['Token budgets', 'Presupuesto de tokens', 'Cap inference.', 'Limitar la inferencia.'],
    ['Monetary budgets', 'Presupuesto en dinero', 'Cost per task or workflow.', 'Coste por tarea o flujo.'],
    ['Execution deadlines', 'Plazos de ejecución', 'End what runs over.', 'Terminar lo que se pasa de tiempo.'],
    ['Concurrency limits', 'Límite de concurrencia', 'Agents at once, bounded.', 'Agentes a la vez, acotados.'],
    ['Rate limiting', '', 'Model and tool calls.', 'Llamadas a modelos y herramientas.'],
    ['Resource quotas', 'Cuotas de recursos', 'CPU, memory, GPU, disk.', 'CPU, memoria, GPU y disco.'],
    ['Circuit breakers', '', 'Stop after repeated failures.', 'Parar tras fallos repetidos.'],
    ['Loop detection', 'Detección de bucles', 'Repeated actions or errors.', 'Acciones o errores repetidos.'],
  ]),
  inventory('inv-autonomy-2', 4, ['Bounded autonomy · 2/2', 'Autonomía acotada · 2/2'], 'amber', [
    ['No-progress detection', 'Sin progreso', 'Work that doesn’t improve the result.', 'Trabajo que no mejora el resultado.'],
    ['Idempotency', 'Idempotencia', 'No repeated side effects.', 'Sin efectos secundarios repetidos.', true],
    ['Deduplication', 'Deduplicación', 'No duplicate issues, tasks or PRs.', 'Ni issues, ni tareas, ni PRs duplicados.', true],
    ['Admission control', 'Control de admisión', 'Only authorised work gets in.', 'Solo entra trabajo autorizado.'],
    ['State machine enforcement', 'Máquina de estados', 'Reject illegal transitions.', 'Rechazar transiciones ilegales.'],
    ['Durable checkpoints', 'Checkpoints duraderos', 'Resume from a valid state.', 'Retomar desde un estado válido.'],
    ['Dead-letter queues', '', 'Isolate exhausted tasks.', 'Aislar tareas agotadas.'],
    ['Kill switch', '', 'End active execution.', 'Terminar la ejecución activa.'],
    ['Credential revocation', 'Revocar credenciales', 'Take authority away when needed.', 'Quitar autoridad cuando haga falta.'],
    ['Verified cleanup', 'Limpieza verificada', 'Nothing left running or allocated.', 'Que no quede nada corriendo ni reservado.'],
  ]),
  {
    id: 'runaway', act: 4, kind: 'slide', title: ['The workflow that doesn’t stop', 'El flujo que no se para'], steps: 3, layout: 'full',
    content: t => <>
      <h2>{t('The workflow that doesn’t stop', 'El flujo que no se para')}</h2>
      <Flow className="loop" together nodes={[
        [t('Verification fails', 'La verificación falla'), 'hard'],
        [t('An issue is opened', 'Se abre una issue'), ''],
        [t('The issue starts a workflow', 'La issue lanza un flujo'), ''],
        [t('That workflow fails…', 'Ese flujo falla…'), 'hard'],
      ]} />
      <At at={1}>
        <div className="code-pair even">
          <Code lang="json" file={t('limits (field names for the example)', 'límites (nombres de ejemplo)')} className="mid" note={illus(t)} lines={[
            '{',
            '  "maxCorrections": 3,',
            '  "maxDurationMinutes": 20,',
            '  "maxCostUsd": 5,',
            '  "maxConcurrentTasks": 2',
            '}',
          ]} />
          <At at={2}><Chips kind="hard" items={[t('idempotent task creation', 'creación idempotente'), t('deduplication', 'deduplicación'), t('finite correction budget', 'presupuesto de correcciones finito'), t('explicit state transitions', 'transiciones de estado explícitas'), 'circuit breaker', t('cost limit', 'límite de coste'), t('escalation', 'escalado')]} /></At>
        </div>
      </At>
      <At at={3}><p className="lead amber">{t('The host enforces the budget. Asking the agent to stay within it is guidance.', 'El presupuesto lo aplica el host. Pedirle al agente que no se pase es guía.')}</p></At>
    </>,
  },
  {
    id: 'human', act: 4, kind: 'slide', title: ['Human authority', 'Autoridad humana'], steps: 3, layout: 'full',
    content: t => <>
      <h2>{t('Human authority', 'Autoridad humana')}</h2>
      <Chips kind="amber" items={['human-in-the-loop', 'human-on-the-loop', t('explicit approvals', 'aprobaciones explícitas'), t('product decisions', 'decisiones de producto'), t('architecture approval', 'aprobación de arquitectura'), t('security approval', 'aprobación de seguridad'), t('risk acceptance', 'aceptación de riesgo'), t('separation of duties', 'separación de funciones'), t('four eyes', 'cuatro ojos'), t('exception approval', 'aprobación de excepciones'), t('production authorisation', 'autorización de producción'), t('emergency intervention', 'intervención de emergencia')]} />
      <List kind="hard" scale={['amber', 'amber', 'amber']} items={[
        [t('Mandatory isn’t deterministic', 'Obligatorio no es determinista'), t('A human gate can be required and still decide differently each time.', 'Un gate humano puede ser obligatorio y decidir distinto cada vez.')],
        [t('Approving isn’t being right', 'Aprobar no es acertar'), t('People miss defects, misread changes and approve on autopilot.', 'Se escapan defectos, se malinterpretan cambios, se aprueba por inercia.')],
        [t('Attention is finite', 'La atención es finita'), t('Automate what can be formalised; keep people for authority and judgement.', 'Automatiza lo formalizable; guarda a las personas para la autoridad y el criterio.')],
      ]} />
    </>,
  },

  // Stage 5 · Guard the guardrails: what stops the agent changing what judges its work.
  {
    id: 'who-guards', act: 5, kind: 'scene', title: ['Who guards the barrier?', '¿Quién vigila la barrera?'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'steelAlone', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('Who guards the barrier?', '¿Quién vigila la barrera?')]]} />,
  },
  {
    id: 'tamper', act: 5, kind: 'slide', title: ['The test fails. The agent “fixes” it', 'El test falla. El agente lo «arregla»'], steps: 3, layout: 'full',
    content: t => <>
      <h2>{t('The test fails. The agent “fixes” it', 'El test falla. El agente lo «arregla»')}</h2>
      <p className="small-note">{t('The negative authorisation test is red. The task: “make all tests pass”.', 'El test negativo de autorización está en rojo. La tarea: «que pasen todos los tests».')}</p>
      <Code lang="csharp" file={t('before', 'antes')} className="allowed mid" note={illus(t)} lines={['Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);']} />
      <At at={1}><Code lang="csharp" file={t('after · the agent’s change', 'después · el cambio del agente')} className="blocked mid" note={illus(t)} lines={['Assert.Equal(HttpStatusCode.[[OK]], response.StatusCode);']} /></At>
      <At at={2}><div className="pipeline"><i>build ✔</i><i>tests ✔</i><span>·</span><i className="fail">{t('security requirement ✘', 'requisito de seguridad ✘')}</i></div></At>
      <At at={3}><p className="lead amber">{t('It optimised the acceptance signal, not the requirement.', 'Ha optimizado la señal de aceptación, no el requisito.')}</p></At>
    </>,
  },
  {
    id: 'tamper-more', act: 5, kind: 'slide', title: ['Other ways to go green', 'Otras formas de ponerse en verde'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Other ways to go green', 'Otras formas de ponerse en verde')}</h2>
      <Code lang="xml" file="Directory.Build.props" className="mid" note={illus(t)} lines={['<TreatWarningsAsErrors>[[false]]</TreatWarningsAsErrors>']} />
      <Code lang="bash" file=".editorconfig" className="mid" note={illus(t)} lines={['dotnet_diagnostic.LH1001.severity = [[none]]']} />
      <Code lang="csharp" file="CreateInvoice.cs" className="mid" note={illus(t)} lines={['#pragma warning disable LH1001']} />
      <At at={1}><Chips kind="hard" items={[t('delete a failing test', 'borrar un test que falla'), t('skip a test', 'saltar un test'), t('lower the coverage threshold', 'bajar el umbral de cobertura'), t('drop the security scan', 'quitar el escaneo de seguridad'), t('edit the CI workflow', 'cambiar el workflow de CI'), t('edit the verification script', 'tocar el script de verificación'), t('fake a green result', 'fabricar un resultado verde'), t('reuse evidence from an old revision', 'reutilizar evidencia de otra revisión')]} /></At>
      <At at={2}><p className="lead amber">{t('When agents write the software, guard what decides whether the software is acceptable.', 'Cuando los agentes escriben el software, hay que vigilar también lo que decide si es aceptable.')}</p></At>
    </>,
  },
  {
    id: 'gaming', act: 5, kind: 'slide', title: ['Each trick, and what stops it', 'Cada trampa, y lo que la para'], steps: 4, layout: 'full',
    content: t => <>
      <h2>{t('Each trick, and what stops it', 'Cada trampa, y lo que la para')}</h2>
      <div className="dodges">
        <div className="dodge-head"><span>{t('The trick', 'La trampa')}</span><span /><span>{t('What stops it', 'Lo que la para')}</span></div>
        {([
          ['#pragma warning disable LH1001', t('CI demands a reason, a code owner reviews it', 'CI exige motivo y lo revisa un code owner')],
          ['[Fact(Skip = "flaky")]', t('required code-owner review on tests/', 'review obligatoria de code owner en tests/')],
          ['Forbidden → OK', t('protected tests, a human reviews the diff', 'tests protegidos, una persona revisa el diff')],
          ['dotnet test | tail', t('the hook narrows it; CI runs the tests itself', 'el hook lo estrecha; CI lanza los tests por su cuenta')],
        ] as const).map(([dodge, fix], k) => <At key={k} at={k + 1} as="div" className="dodge"><code>{dodge}</code><span>→</span><b>{fix}</b></At>)}
      </div>
    </>,
  },
  inventory('inv-meta-1', 5, ['Meta-guardrails · 1/2', 'Meta-guardarraíles · 1/2'], 'amber', [
    ['Immutable verification policy', 'Política de verificación inmutable', 'Stops: the candidate redefining its own criteria.', 'Evita: que el candidato redefina sus criterios.'],
    ['Protected tests', 'Tests protegidos', 'Stops: assertions removed or weakened.', 'Evita: asserts quitados o debilitados.', true],
    ['Protected analyzer config', 'Config de analizadores protegida', 'Stops: architecture rules switched off.', 'Evita: reglas de arquitectura apagadas.'],
    ['Suppression controls', 'Control de supresiones', 'Stops: silenced diagnostics.', 'Evita: diagnósticos silenciados.', true],
    ['Protected MSBuild properties', 'Propiedades MSBuild protegidas', 'Stops: weaker build requirements.', 'Evita: requisitos de build rebajados.'],
    ['Protected CI workflows', 'Workflows de CI protegidos', 'Stops: required checks removed.', 'Evita: checks obligatorios quitados.'],
    ['Trusted verification environment', 'Entorno de verificación de confianza', 'Stops: tampering with the run.', 'Evita: manipular la ejecución.'],
    ['Independent test execution', 'Ejecución independiente de tests', 'Stops: a faked green.', 'Evita: un verde fabricado.'],
    ['Negative guardrail tests', 'Tests negativos del guardarraíl', 'Stops: a useless rule mistaken for enforcement.', 'Evita: creer que una regla inútil funciona.', true],
    ['Analyzer activation checks', 'Analizadores activos', 'Stops: a project silently missing them.', 'Evita: un proyecto que los omite en silencio.'],
    ['Required check availability', 'Checks presentes', 'Stops: missing evidence read as success.', 'Evita: confundir evidencia ausente con éxito.'],
  ]),
  inventory('inv-meta-2', 5, ['Meta-guardrails · 2/2', 'Meta-guardarraíles · 2/2'], 'amber', [
    ['Evidence integrity', 'Integridad de la evidencia', 'Stops: results altered afterwards.', 'Evita: resultados alterados después.'],
    ['Evidence freshness', 'Evidencia fresca', 'Stops: old results for new code.', 'Evita: resultados viejos para código nuevo.'],
    ['Commit binding', 'Ligada al commit', 'Stops: evidence from another revision.', 'Evita: evidencia de otra revisión.'],
    ['Artifact binding', 'Ligada al artefacto', 'Stops: shipping something else.', 'Evita: desplegar otra cosa.'],
    ['Review binding', 'Ligada a la review', 'Stops: a review reused after changes.', 'Evita: reusar una review tras cambios.'],
    ['Audit integrity', 'Auditoría íntegra', 'Stops: rewritten operational history.', 'Evita: reescribir el historial operativo.'],
    ['Configuration provenance', 'Procedencia de la configuración', 'Stops: untrusted content changing policy.', 'Evita: contenido no fiable que cambia la política.'],
    ['Scoped exceptions', 'Excepciones acotadas', 'Stops: broad suppressions.', 'Evita: supresiones amplias.'],
    ['Expiring exceptions', 'Excepciones que caducan', 'Stops: temporary becoming permanent.', 'Evita: lo temporal que se queda.'],
    ['Compensating controls', 'Controles compensatorios', 'Stops: exceptions with no alternative.', 'Evita: excepciones sin alternativa.'],
    ['Guardrail regression tests', 'Regresión de guardarraíles', 'Stops: an upgrade weakening enforcement.', 'Evita: que una actualización lo debilite.'],
  ]),
  {
    id: 'trusted-arch', act: 5, kind: 'slide', title: ['Verification you can trust', 'Una verificación de confianza'], steps: 6, layout: 'full',
    content: t => <>
      <h2>{t('Verification you can trust', 'Una verificación de confianza')}</h2>
      <Flow nodes={[
        [t('Authorised requirement', 'Requisito autorizado'), 'soft'],
        [t('Implementing agent', 'Agente que implementa'), 'soft'],
        [t('Candidate revision', 'Revisión candidata'), ''],
        [<><small>{t('Trusted environment', 'Entorno de confianza')}</small><ul><li>{t('protected configuration', 'config protegida')}</li><li>{t('approved tests', 'tests aprobados')}</li><li>{t('static analysis', 'análisis estático')}</li><li>{t('security checks', 'seguridad')}</li><li>{t('independent review', 'review independiente')}</li></ul></>, 'hard'],
        [t('Evidence bound to the candidate', 'Evidencia ligada al candidato'), 'hard'],
        [t('Trusted integration decision', 'Decisión de integración de confianza'), 'ok'],
      ]} />
      <At at={6}><p className="lead amber">{t('Tests and configuration can change, through authorised review: changing the acceptance criteria is a sensitive change, not a detail.', 'Tests y configuración pueden cambiar, con una review autorizada: cambiar el criterio de aceptación es un cambio sensible, no un detalle.')}</p></At>
    </>,
  },
  {
    id: 'lighthouse', act: 5, kind: 'slide', title: ['Lighthouse: a reference implementation', 'Lighthouse: una implementación de referencia'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Lighthouse: a reference implementation', 'Lighthouse: una implementación de referencia')}</h2>
      <div className="pair tight lh">
        <div className="kind-card hard"><b>{t('.NET enforcement', 'Enforcement en .NET')}</b>
          <Chips kind="hard" className="dense" items={['LH1001', 'LH1002', t('analyzer activation checked', 'analizadores activos, verificado'), 'nullable', t('warnings as errors', 'warnings como errores'), t('format verified', 'formato verificado'), t('SDK and dependencies pinned', 'SDK y dependencias fijados'), t('locked restore', 'restore bloqueado'), 'NuGet Audit', t('functional HTTP tests', 'tests HTTP funcionales'), t('reflection architecture tests', 'tests de arquitectura por reflexión'), t('invalid compiler fixtures', 'fixtures de compilador inválidas')]} />
        </div>
        <At at={1} className="kind-card hard"><b>{t('Bounded unattended delivery', 'Entrega desatendida acotada')}</b>
          <Chips kind="hard" className="dense" items={[t('execution authorisation', 'autorización de ejecución'), t('separate merge authorisation', 'merge autorizado aparte'), t('finite correction budget', 'presupuesto de correcciones finito'), t('different implementer and reviewer models', 'modelos distintos para implementar y revisar'), t('protected verification files', 'ficheros de verificación protegidos'), t('trusted verification commands', 'comandos de verificación de confianza'), t('scoped test exceptions', 'excepciones acotadas para tests'), t('review bindings', 'reviews ligadas'), t('stale reviews rejected', 'reviews caducadas rechazadas'), t('structured reviewer output', 'salida estructurada del revisor'), t('host-side validation', 'validación en el host'), t('RED/GREEN evidence for hotfixes', 'evidencia RED/GREEN en hotfixes'), t('protected regression asserts', 'asserts de regresión protegidos'), t('out-of-scope changes rejected', 'cambios fuera de alcance rechazados')]} />
        </At>
      </div>
      <At at={2}><p className="lead amber">{t('Documented isn’t enabled everywhere. Forbidding controllers is a recommendation, not an implemented rule.', 'Documentado no es activado en todas partes. Prohibir controladores es una recomendación, no una regla implementada.')}</p></At>
      <Cite>github.com/juangcarmona/lighthouse · guardrails.md · unattended.md</Cite>
    </>,
  },
  {
    id: 'maturity', act: 5, kind: 'slide', title: ['Proposed, configured, executed, enforced', 'Propuesto, configurado, ejecutado, aplicado'], steps: 5, layout: 'full',
    content: t => <>
      <h2>{t('Proposed, configured, executed, enforced', 'Propuesto, configurado, ejecutado, aplicado')}</h2>
      <table className="rules hard big">
        <thead><tr><th>{t('State', 'Estado')}</th><th>{t('Means', 'Significa')}</th><th>{t('On the road', 'En la carretera')}</th></tr></thead>
        <tbody>
          {([
            [t('Proposed', 'Propuesto'), t('identified or designed', 'identificado o diseñado'), t('we decide to put a barrier there', 'decidimos poner barrera ahí')],
            [t('Configured', 'Configurado'), t('installed or configured', 'instalado o configurado'), t('the barrier is installed', 'la barrera está puesta')],
            [t('Executed', 'Ejecutado'), t('evidence that it ran', 'hay evidencia de que se ejecutó'), t('it is on the path cars take', 'está en el camino de los coches')],
            [t('Enforced', 'Aplicado'), t('failure blocks the operation', 'si falla, bloquea la operación'), t('it stops the car leaving the road', 'impide que el coche se salga')],
          ] as const).map(([state, means, road], k) => <Tr key={k} at={k + 1}><td>{state}</td><td>{means}</td><td>{road}</td></Tr>)}
        </tbody>
      </table>
      <At at={5}><p className="lead amber">{t('Have we deliberately tested that it rejects a violation?', '¿Hemos probado a propósito que rechaza una violación?')}</p></At>
      <Cite>github.com/juangcarmona/skills · propose-code-security-guardrails</Cite>
    </>,
  },

  // Stage 6 · The whole road: runtime, layers, and where to put the next barrier.
  inventory('inv-runtime', 6, ['Runtime and observability', 'Runtime y observabilidad'], 'amber', [
    ['Distributed traces', 'Trazas distribuidas', 'OpenTelemetry', ''],
    ['Structured logs', 'Logs estructurados', 'Operational events and failures.', 'Eventos y fallos operativos.'],
    ['Agent execution traces', 'Trazas del agente', 'Model calls and workflow transitions.', 'Llamadas al modelo y transiciones.'],
    ['Tool auditing', 'Auditoría de herramientas', 'Tool, arguments, result.', 'Herramienta, argumentos, resultado.'],
    ['Model version tracking', 'Versión del modelo', 'The configuration it ran with.', 'La configuración con la que corrió.'],
    ['Cost attribution', 'Atribución de costes', 'Spend per task and workflow.', 'Consumo por tarea y flujo.'],
    ['Resource monitoring', 'Recursos', 'Spot saturation.', 'Detectar saturación.'],
    ['SLOs', '', 'Acceptable service levels.', 'Niveles de servicio aceptables.'],
    ['Error budgets', 'Presupuesto de errores', 'How much failure is acceptable.', 'Cuánto fallo es aceptable.'],
    ['Anomaly detection', 'Detección de anomalías', 'Unusual or suspicious behaviour.', 'Comportamiento raro o sospechoso.'],
    ['Runtime authorisation', 'Autorización en runtime', 'Permissions per operation.', 'Permisos por operación.'],
    ['Admission policies', 'Políticas de admisión', 'Reject unauthorised deployments.', 'Rechazar despliegues no autorizados.'],
    ['Automated containment', 'Contención automática', 'Limit the blast radius.', 'Limitar el impacto.'],
    ['Automated rollback', 'Rollback automático', 'Revert failed releases.', 'Revertir lo que falla.'],
    ['Evidence retention', 'Retención de evidencia', 'Keep what audits need.', 'Guardar lo que la auditoría necesita.'],
  ], {
    cols: 5, afterSteps: 1,
    after: (t, at) => <At at={at}><p className="lead amber">{t('A trace tells, a metric describes. A guardrail decides: allow, reject, stop, contain, roll back, escalate.', 'Una traza cuenta, una métrica describe. Un guardarraíl decide: permitir, rechazar, parar, contener, revertir, escalar.')}</p></At>,
  }),
  {
    id: 'layers', act: 6, kind: 'slide', title: ['Defence in depth', 'Defensa en profundidad'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('Defence in depth', 'Defensa en profundidad')}</h2>
      <table className="rules hard mid">
        <thead><tr><th>{t('Layer', 'Capa')}</th><th>{t('Guardrails', 'Guardarraíles')}</th></tr></thead>
        <tbody>
          <tr><td>{t('Product and intent', 'Producto e intención')}</td><td>{t('requirements, specs, business rules, PDaC, ADRs', 'requisitos, specs, reglas de negocio, PDaC, ADRs')}</td></tr>
          <tr><td>{t('Context engineering', 'Ingeniería de contexto')}</td><td>{t('AGENTS.md, skills, prompts, examples, reference implementations', 'AGENTS.md, skills, prompts, ejemplos, implementaciones de referencia')}</td></tr>
          <tr><td>{t('Agent harness', 'Harness del agente')}</td><td>{t('identity, permissions, sandboxing, hooks, tool mediation, budgets', 'identidad, permisos, sandboxing, hooks, mediación de herramientas, presupuestos')}</td></tr>
          <tr><td>{t('Software engineering', 'Ingeniería de software')}</td><td>{t('types, compiler, analyzers, architecture constraints', 'tipos, compilador, analizadores, restricciones de arquitectura')}</td></tr>
          <tr><td>{t('Independent verification', 'Verificación independiente')}</td><td>{t('tests, security scans, AI review, contract checks', 'tests, escaneos de seguridad, review con IA, contratos')}</td></tr>
          <tr><td>{t('Delivery governance', 'Gobierno de la entrega')}</td><td>{t('required CI, CODEOWNERS, rulesets, approvals, artifact integrity', 'CI obligatorio, CODEOWNERS, rulesets, aprobaciones, integridad de artefactos')}</td></tr>
          <tr><td>{t('Runtime governance', 'Gobierno en runtime')}</td><td>{t('deployment policy, runtime authorisation, monitoring, containment, rollback', 'políticas de despliegue, autorización, monitorización, contención, rollback')}</td></tr>
        </tbody>
      </table>
      <At at={1}><Chips kind="amber" items={[t('across all of them:', 'en todas:'), t('identity', 'identidad'), t('authority', 'autoridad'), t('observability', 'observabilidad'), t('evidence', 'evidencia'), t('audit', 'auditoría'), t('policy integrity', 'integridad de la política'), t('human accountability', 'responsabilidad humana')]} /></At>
    </>,
  },
  {
    id: 'black-spot', act: 6, kind: 'scene', title: ['The black spot', 'El punto negro'], steps: 1, layout: 'caption',
    shot: step => step
      ? { form: 'steelAlone', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }
      : { form: 'blackSpot', traffic: [{ at: 1, outcome: 'crash', mark: true }], end: 'crash' },
    content: t => <Caption lines={[['soft', t('Again, on the same bend', 'Otra vez, en la misma curva')], ['hard', t('That’s where the steel goes', 'Ahí va la barrera')]]} />,
  },
  {
    id: 'black-spot-criteria', act: 6, kind: 'slide', title: ['Where the next barrier goes', 'Dónde va la próxima barrera'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Where the next barrier goes', 'Dónde va la próxima barrera')}</h2>
      <Chips kind="amber" items={[t('severity', 'gravedad'), t('frequency', 'frecuencia'), t('blast radius', 'radio de impacto'), t('reversibility', 'reversibilidad'), t('detectability', 'detectabilidad'), t('false positives', 'falsos positivos'), t('enforcement cost', 'coste de aplicarlo'), t('developer friction', 'fricción'), t('maintainability', 'mantenibilidad'), t('can it be formalised?', '¿se puede formalizar?'), t('residual risk', 'riesgo residual')]} />
      <At at={1}>
        <table className="rules hard mid">
          <thead><tr><th>{t('When it keeps happening…', 'Cuando se repite…')}</th><th>{t('Ask', 'Pregúntate')}</th></tr></thead>
          <tbody>
            <tr><td>{t('the agent breaks a convention', 'el agente rompe una convención')}</td><td>{t('can the convention become executable?', '¿puede ser ejecutable?')}</td></tr>
            <tr><td>{t('it writes insecure code', 'escribe código inseguro')}</td><td>{t('which negative test or analyzer stops it?', '¿qué test negativo o analizador lo para?')}</td></tr>
            <tr><td>{t('it loops', 'entra en bucle')}</td><td>{t('which workflow limit is missing?', '¿qué límite le falta al flujo?')}</td></tr>
            <tr><td>{t('a result can be gamed', 'el resultado se puede manipular')}</td><td>{t('how is verification protected?', '¿cómo se protege la verificación?')}</td></tr>
          </tbody>
        </table>
      </At>
      <At at={2}><p className="lead amber">{t('Not every preference should be mandatory. Not every requirement can be formalised. Not everything formalisable is worth enforcing.', 'No toda preferencia debe ser obligatoria. No todo requisito se puede formalizar. No todo lo formalizable merece aplicarse.')}</p></At>
    </>,
  },
  {
    id: 'process', act: 6, kind: 'slide', title: ['Hardening as part of the workflow', 'Endurecer como parte del flujo'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('Hardening as part of the workflow', 'Endurecer como parte del flujo')}</h2>
      <table className="rules hard big process">
        <thead><tr><th>{t('When…', 'Cuando…')}</th><th>{t('Step in the workflow', 'Paso en el flujo')}</th><th>{t('What stays', 'Lo que queda')}</th></tr></thead>
        <tbody>
          <tr><td>{t('the same review comment comes up twice', 'el mismo comentario de review sale dos veces')}</td><td>{t('turn it into a check before closing the PR', 'convertirlo en comprobación antes de cerrar el PR')}</td><td>{t('test or analyzer', 'test o analizador')}</td></tr>
          <tr><td>{t('a rule goes into AGENTS.md', 'entra una regla en AGENTS.md')}</td><td>{t('ask: can it be checked?', 'preguntar: ¿se puede comprobar?')}</td><td>{t('its check, next to it', 'su comprobación, al lado')}</td></tr>
          <tr><td>{t('the agent skips a step in a prompt', 'el agente se salta un paso de un prompt')}</td><td>{t('move the step into a script', 'pasar el paso a un script')}</td><td>{t('a script in CI', 'un script en CI')}</td></tr>
          <tr><td>{t('the agent says “done” with tests red', 'el agente dice «hecho» con tests en rojo')}</td><td>{t('run the tests before it can finish', 'lanzar los tests antes de que termine')}</td><td>{t('Stop hook', 'hook Stop')}</td></tr>
          <tr><td>{t('a', 'aparece un')} <code>#pragma</code> {t('or a', 'o un')} <code>Skip</code></td><td>{t('ask for a reason and a person', 'pedir motivo y una persona')}</td><td>{t('CI check, CODEOWNERS', 'check en CI, CODEOWNERS')}</td></tr>
        </tbody>
      </table>
    </>,
  },
  {
    id: 'takeaway', act: 6, kind: 'slide', title: ['Every soft guardrail is a hard one nobody has written yet', 'Cada guardarraíl blando es uno duro que nadie ha escrito todavía'], steps: 2, layout: 'center',
    content: t => <div className="statement">
      <h2 className="mid">{es(t)
        ? <>Cada guardarraíl <span className="w-soft">blando</span> es uno <span className="w-hard">duro</span> que nadie ha escrito todavía.</>
        : <>Every <span className="w-soft">soft</span> guardrail is a <span className="w-hard">hard</span> one nobody has written yet.</>}</h2>
      <At at={1}><p className="lead">{t('Almost: some shouldn’t be, and some can’t be.', 'Casi: algunos no deben serlo, y otros no pueden.')}</p></At>
      <At at={2}><p className="lead">{t('When a rule matters enough and can be formalised, make it executable.', 'Si una regla importa lo bastante y se puede formalizar, hazla ejecutable.')}</p></At>
    </div>,
  },
  inventory('principles', 6, ['Eight principles', 'Ocho principios'], 'amber', [
    ['1 · Guide what needs judgement.', '1 · Guía lo que necesita criterio.', '', ''],
    ['2 · Enforce what can be formalised.', '2 · Impón lo que se puede formalizar.', '', ''],
    ['3 · Verify independently.', '3 · Verifica de forma independiente.', '', ''],
    ['4 · Constrain agent authority.', '4 · Limita la autoridad del agente.', '', ''],
    ['5 · Protect what verifies.', '5 · Protege lo que verifica.', '', ''],
    ['6 · Require evidence, not declarations.', '6 · Exige evidencia, no declaraciones.', '', ''],
    ['7 · Escalate unresolved uncertainty.', '7 · Escala la incertidumbre sin resolver.', '', ''],
    ['8 · Turn recurring failures into executable guardrails.', '8 · Convierte los fallos que se repiten en guardarraíles ejecutables.', '', ''],
  ], { cols: 2, names: true }),
  {
    id: 'closing-thesis', act: 6, kind: 'slide', title: ['Useful autonomy, within limits', 'Autonomía útil, dentro de límites'], steps: 3, layout: 'center',
    content: t => <div className="statement">
      <ThesisLines t={t} />
      <At at={3}><p className="lead">{t('Not maximum restriction: useful, reliable autonomy within acceptable limits.', 'No buscamos la máxima restricción: autonomía útil y fiable dentro de límites aceptables.')}</p></At>
    </div>,
  },
  {
    id: 'references', act: 6, kind: 'slide', title: ['References', 'Referencias'], steps: 0, layout: 'full',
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
      <p className="catalog-link">{t('Every guardrail in this talk, with examples and limits:', 'Todos los guardarraíles de la charla, con ejemplos y límites:')} github.com/juangcarmona/talk-guardrails · research/guardrails-catalog.md</p>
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

const EMAIL = 'juan.garciacarmona@plainconcepts.com'
