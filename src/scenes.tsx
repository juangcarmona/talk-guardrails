import type { ReactNode } from 'react'
import { At, Code, Plate } from './components'
import { QrCode } from './QrCode'
import type { T } from './i18n'
import type { Cue, End, FormName } from './road/forms'

// The sheet list mirrors content/outline.md. It started from the first Soft & Hard
// Guardrails deck in juangcarmona/presentations (commit 56b7388, the DevEx Chapter
// Roundtable) and was rewritten for clarity: determinism, worked examples, real code.
// For NetCoreConf Barcelona 2026 it splits into two kinds of sheet: short animated
// scenes, which play once and hold their last frame, and slides, read over the road
// held still and blurred behind them.

/** What a scene shows on the road at one step: the form, the lorries it sends and when it stops. */
export type Shot = {
  form: FormName
  /** The lorries this step sends down the road, timed from when it opens. None if absent. */
  traffic?: Cue[]
  /** When the scene stops and holds its last frame. Absent: it keeps playing. */
  end?: End
}

export type Scene = {
  id: string
  act: 0 | 1 | 2 | 3 | 4
  title: [en: string, es: string]
  steps: number
  layout: 'left' | 'center' | 'full' | 'cover' | 'caption'
  /** A scene plays on the road; a slide holds the road still behind its text. */
  kind: 'scene' | 'slide'
  /** Scenes only: what the road does at each step. */
  shot?: (step: number) => Shot
  content: (t: T) => ReactNode
}

export const acts: [string, string][] = [['', ''], ['I · The road', 'I · La carretera'], ['II · Paint', 'II · Pintura'], ['III · Barrier', 'III · Barrera'], ['IV · Black spot', 'IV · Punto negro']]

type Row = [head: string, body: ReactNode, code?: string]

/** Rows that reveal one per step, each with a coloured edge: blue for soft, red for hard. */
function List({ items, kind }: { items: Row[]; kind: 'soft' | 'hard' }) {
  return <ul className={`signs ${kind}`}>
    {items.map(([head, body, code], k) => <At key={head} at={k + 1} as="div" className="sign-row"><b>{head}</b><span>{body}{code && <code className="tag">{code}</code>}</span></At>)}
  </ul>
}

function Chips({ items, kind }: { items: string[]; kind: 'soft' | 'hard' }) {
  return <div className={`chips ${kind}`}>{items.map(item => <i key={item}>{item}</i>)}</div>
}

/** Ten attempts at the same rule-breaking change: `miss` marks where it got through. */
function Runs({ kind, misses = [] }: { kind: 'soft' | 'hard'; misses?: number[] }) {
  return <div className="runs">{Array.from({ length: 10 }, (_, k) => kind === 'hard'
    ? <i key={k} className="stop">✕</i>
    : misses.includes(k) ? <i key={k} className="miss">!</i> : <i key={k} className="ok">✓</i>)}</div>
}

/** The one line a scene puts over the road; one per step when it has steps. */
function Caption({ lines }: { lines: [kind: 'none' | 'soft' | 'hard', text: string][] }) {
  return <>{lines.map(([kind, text], k) => <At key={k} at={k} until={lines.length > 1 ? k + 1 : undefined} className={`caption ${kind}`}><p>{text}</p></At>)}</>
}

const es = (t: T) => t('en', 'es') === 'es'

export const scenes: Scene[] = [
  // Opening: the game shows soft and hard before any slide names them.
  {
    id: 'title', act: 0, kind: 'scene', title: ['OutRun: guardrails for coding agents', 'OutRun: guardarraíles para agentes de código'], steps: 0, layout: 'cover',
    shot: () => ({ form: 'start', end: 10 }),
    content: t => <>
      <div className="title">
        <p className="eyebrow">NetCoreConf Barcelona 2026</p>
        <h1>OutRun</h1>
        <p className="h1-sub">{t('Guardrails for coding agents', 'Guardarraíles para agentes de código')}</p>
        <p className="subtitle">{t('Asking is not enough.', 'Pedírselo no basta.')} <span className="w-hard">{t('Make it.', 'Hay que obligarle.')}</span></p>
      </div>
      <dl className="title-block">
        <div><dt>{t('Speakers', 'Ponentes')}</dt><dd>Juan G. Carmona · Andoni Santamaria</dd></div>
        <div><dt>{t('Event', 'Evento')}</dt><dd>NetCoreConf Barcelona 2026</dd></div>
        <div><dt>{t('Slot', 'Hora')}</dt><dd>10:15 – 11:00</dd></div>
      </dl>
    </>,
  },
  {
    id: 'no-rails', act: 1, kind: 'scene', title: ['Nothing at the edge', 'Nada en el borde'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'gravel', traffic: [{ at: 1, outcome: 'crash' }], end: 'crash' }),
    content: t => <Caption lines={[['none', t('Nothing at the edge', 'Nada en el borde')]]} />,
  },
  {
    id: 'definition', act: 1, kind: 'slide', title: ['What is a guardrail?', '¿Qué es un guardarraíl?'], steps: 0, layout: 'center',
    content: t => <div className="statement">
      <p className="eyebrow">{t('What is a guardrail?', '¿Qué es un guardarraíl?')}</p>
      <h2 className="mid">{t('Anything that keeps a change from leaving the road', 'Todo lo que evita que un cambio se salga de la carretera')}</h2>
      <p className="lead muted">{t('Some point the way. Others close it when you get it wrong.', 'Unos te indican el camino. Otros te lo cierran si te equivocas.')}</p>
    </div>,
  },
  {
    id: 'paint-scene', act: 1, kind: 'scene', title: ['Paint warns you', 'La pintura te avisa'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'paint', traffic: [{ at: 1, outcome: 'hold' }], end: 'pass' }),
    content: t => <Caption lines={[['soft', t('Paint: it warns you', 'Pintura: te avisa')]]} />,
  },
  {
    id: 'barrier-scene', act: 1, kind: 'scene', title: ['Steel won’t let you through', 'La bionda no te deja pasar'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'barrier', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('Steel: it won’t let you through', 'Bionda: no te deja pasar')]]} />,
  },
  {
    id: 'two-kinds', act: 1, kind: 'slide', title: ['Two kinds of guardrails', 'Dos tipos de guardarraíles'], steps: 2, layout: 'left',
    content: t => <>
      <h2 className="one-line">{t('Two kinds of guardrails', 'Dos tipos de guardarraíles')}</h2>
      <div className="stack">
        <At at={1} className="kind-card soft">
          <Plate kind="soft">{t('Soft', 'Blando')}</Plate><b>{t('Shows you the way', 'Te dice por dónde ir')}</b>
          <span>{es(t)
            ? <>La regla está escrita, pero <strong>nada te impide saltártela</strong>. Alguien tiene que <strong>decidir cumplirla</strong>.</>
            : <>The rule is written down, but <strong>nothing stops you ignoring it</strong>. Someone has to <strong>choose to follow it</strong>.</>}</span>
          <Chips kind="soft" items={['Warnings', t('Docs', 'Documentación'), 'ADRs', 'AGENTS.md', t('Checklists', 'Checklists')]} />
        </At>
        <At at={2} className="kind-card hard">
          <Plate kind="hard">{t('Hard', 'Duro')}</Plate><b>{t('Won’t let you through', 'No te deja pasar')}</b>
          <span>{es(t)
            ? <>Si rompes la regla, <strong>la herramienta se para</strong>. No hace falta que <strong>nadie se dé cuenta</strong> ni que nadie esté de acuerdo.</>
            : <>Break the rule and <strong>the tool stops</strong>. <strong>Nobody has to notice</strong>, and nobody has to agree.</>}</span>
          <Chips kind="hard" items={[t('Compiler', 'Compilador'), t('Analyzers', 'Analizadores'), 'Hooks', t('CI checks', 'Checks de CI'), t('Harness policies', 'Políticas del harness')]} />
        </At>
      </div>
    </>,
  },
  {
    id: 'determinism', act: 1, kind: 'slide', title: ['Deterministic or not', 'Determinista o no'], steps: 2, layout: 'left',
    content: t => <>
      <h2 className="one-line">{t('Same change, ten times', 'El mismo cambio, diez veces')}</h2>
      <div className="stack">
        <At at={1} className="runs-card soft">
          <header><Plate kind="soft">{t('Asked', 'Pedido')}</Plate><b>{t('An instruction the agent reads', 'Una instrucción que el agente lee')}</b></header>
          <p>{es(t)
            ? <>«Nunca accedas a la base de datos desde un controlador», en <code>AGENTS.md</code>. Pongamos que el agente lo respeta <strong>nueve de cada diez veces</strong>.</>
            : <>“Never touch the database from a controller”, in <code>AGENTS.md</code>. Say the agent respects it <strong>nine times out of ten</strong>.</>}</p>
          <Runs kind="soft" misses={[6]} />
          <p className="score">{es(t) ? <>9 de 10. <em>La décima llega a producción</em></> : <>9 of 10. <em>The tenth one reaches production</em></>}</p>
        </At>
        <At at={2} className="runs-card hard">
          <header><Plate kind="hard">{t('Enforced', 'Obligado')}</Plate><b>{t('A test the build runs', 'Un test que ejecuta la build')}</b></header>
          <p>{es(t)
            ? <>Un test de arquitectura prohíbe esa dependencia. <strong>Falla cada vez</strong> que alguien la mete: una persona, un agente o tú un viernes a las siete.</>
            : <>An architecture test forbids that dependency. It <strong>fails every time</strong> someone adds it: a person, an agent, or you at seven on a Friday.</>}</p>
          <Runs kind="hard" />
          <p className="score">{t('10 of 10. Same input, same answer', '10 de 10. Misma entrada, misma respuesta')}</p>
        </At>
      </div>
    </>,
  },
  {
    id: 'thesis', act: 1, kind: 'slide', title: ['Asking is not enough', 'Pedírselo no basta'], steps: 1, layout: 'center',
    content: t => <div className="statement">
      <p className="eyebrow">{t('Working with agents', 'Trabajando con agentes')}</p>
      <h2>{t('Asking is not enough.', 'Pedírselo no basta.')}<br /><span className="w-hard">{t('Make it.', 'Oblígale.')}</span></h2>
      <At at={1}><p className="lead">{t('A prompt can only ask. A gate can refuse.', 'Un prompt solo puede pedir. Una puerta puede negarse.')}</p></At>
    </div>,
  },

  // II · Paint: what we ask for.
  {
    id: 'soft-examples', act: 2, kind: 'slide', title: ['What we ask for', 'Lo que pedimos'], steps: 4, layout: 'left',
    content: t => <>
      <h2 className="one-line">{t('What we ask for', 'Lo que pedimos')}</h2>
      <List kind="soft" items={[
        [t('Repository instructions', 'Instrucciones del repositorio'), <><code>AGENTS.md</code> · <code>CLAUDE.md</code> · <code>copilot-instructions.md</code>. {t('How work is done here.', 'Cómo se trabaja aquí.')}</>],
        [t('Architecture docs', 'Docs de arquitectura'), t('ADRs, specs. What was decided. Nothing checks it still holds.', 'ADR, specs. Qué se decidió. Nada comprueba que se siga cumpliendo.')],
        [t('Rules set to warning', 'Reglas en modo warning'), t('In yellow, and the build carries on.', 'En amarillo, y la build sigue.')],
        [t('Prompts & skills', 'Prompts y skills'), t('If the agent reads them, and remembers them when it matters.', 'Si el agente las lee, y se acuerda cuando toca.')],
      ]} />
    </>,
  },
  {
    id: 'soft-practice', act: 2, kind: 'slide', title: ['Who checks the rule?', '¿Quién comprueba la regla?'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('Who checks the rule?', '¿Quién comprueba la regla?')}</h2>
      <table className="rules soft wide big">
        <thead><tr><th>{t('Where', 'Dónde')}</th><th>{t('Rule', 'Regla')}</th><th>{t('Who checks it', 'Quién lo comprueba')}</th></tr></thead>
        <tbody>
          <tr><td><code>AGENTS.md</code></td><td>{t('“Never touch the database directly”', '«Nunca toques la base de datos directamente»')}</td><td className="who">{t('Nobody', 'Nadie')}</td></tr>
          <tr><td>ADR</td><td>{t('“Modules talk through contracts”', '«Los módulos se hablan por contratos»')}</td><td className="who">{t('The reviewer, if they remember', 'Quien revisa, si se acuerda')}</td></tr>
          <tr><td>{t('Linter', 'Linter')}</td><td>{t('Rule set to', 'Regla en')} <code>warn</code></td><td className="who">{t('Nobody: it’s a warning', 'Nadie: es un aviso')}</td></tr>
          <tr><td>{t('PR checklist', 'Checklist de PR')}</td><td>{t('“Add tests for what you change”', '«Añade tests de lo que cambies»')}</td><td className="who">{t('The reviewer, if there’s time', 'Quien revisa, si hay tiempo')}</td></tr>
        </tbody>
      </table>
      <At at={1}><p className="punch">{t('All of it documented.', 'Todo documentado.')} <span className="w-hard">{t('None of it guaranteed.', 'Nada garantizado.')}</span></p></At>
    </>,
  },
  {
    id: 'soft-code', act: 2, kind: 'slide', title: ['The rule was written down', 'La regla estaba escrita'], steps: 2, layout: 'left',
    content: t => <>
      <h2 className="one-line">{t('The rule was written down', 'La regla estaba escrita')}</h2>
      <div className="stack-code">
        <Code lang="markdown" file="AGENTS.md" lines={es(t)
          ? ['## Reglas', '- Los controladores nunca tocan el `DbContext`.']
          : ['## Rules', '- Controllers never touch the `DbContext`.']} mark={[2]} />
        <At at={1}>
          <Code lang="csharp" file="OrdersController.cs" mark={[3, 4]} lines={[
            'public async Task<IActionResult> Get(Guid id)',
            '{',
            '    var order = await _db.Orders',
            '        .FirstOrDefaultAsync(o => o.Id == id);',
            '    return order is null ? NotFound() : Ok(order);',
            '}',
          ]} />
        </At>
      </div>
      <At at={2}>
        <div className="pipeline"><i>build ✔</i><i>tests ✔</i><i>review ✔</i><i>merge ✔</i></div>
        <p className="punch verdict panel">{t('The rule lived in a file that nothing runs.', 'La regla vivía en un fichero que nada ejecuta.')}</p>
      </At>
    </>,
  },
  {
    id: 'all-green', act: 2, kind: 'scene', title: ['All green, and over the edge', 'Todo en verde, y al barranco'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'paint', traffic: [{ at: 1, outcome: 'crash' }], end: 'crash' }),
    content: t => <Caption lines={[['soft', t('Perfect paint. All green.', 'Pintura perfecta. Todo en verde.')]]} />,
  },

  // III · Barrier: what we enforce.
  {
    id: 'refuses', act: 3, kind: 'slide', title: ['When the tool says no', 'Cuando la herramienta dice que no'], steps: 1, layout: 'center',
    content: t => <div className="statement">
      <p className="eyebrow"><Plate kind="soft">{t('Soft', 'Blando')}</Plate> → <Plate kind="hard">{t('Hard', 'Duro')}</Plate></p>
      <h2>{t('When the tool says no', 'Cuando la herramienta dice que no')}</h2>
      <p className="lead">{t('The rule becomes part of the process: if it isn’t met, the process stops.', 'La regla pasa a formar parte del proceso: si no se cumple, el proceso se para.')}</p>
      <At at={1}><p className="lead muted">{t('It doesn’t depend on someone remembering, or on the model paying attention.', 'No depende de que alguien se acuerde ni de que el modelo esté atento.')}</p></At>
    </div>,
  },
  {
    id: 'surfaces', act: 3, kind: 'slide', title: ['Four places to say no', 'Cuatro sitios donde decir que no'], steps: 5, layout: 'full',
    content: t => <>
      <h2>{t('Four places to say no', 'Cuatro sitios donde decir que no')}</h2>
      <ol className="surfaces">
        {([
          ['1 · Commit', t('The commit is never created', 'El commit no llega a crearse'), t('Pre-commit hooks, commitlint, secret scanning.', 'Hooks de pre-commit, commitlint, detección de secretos.')],
          ['2 · CI / Merge', t('The change doesn’t get in', 'El cambio no entra'), t('Required checks, adoption gates, coverage floors.', 'Checks obligatorios, puertas de adopción, cobertura mínima.')],
          ['3 · Build', t('It doesn’t compile', 'No compila'), t('Analyzers as errors, reference guards, architecture tests.', 'Analizadores como error, guardas de referencias, tests de arquitectura.')],
          [t('4 · Agent harness', '4 · Harness del agente'), t('The agent is stopped', 'Al agente se le para'), t('Hooks that block commands, verdict checks, push gates.', 'Hooks que bloquean comandos, comprobación de veredictos, bloqueo de push.')],
        ] as const).map(([pk, head, body], k) => <At key={k} at={k + 1} as="div" className={`surface ${k === 3 ? 'agent' : ''}`}><small>{pk}</small><b>{head}</b><span>{body}</span></At>)}
      </ol>
      <At at={5} className="callout bottom">
        {es(t)
          ? <p>Las etapas 1 a 3 paran el <b>código</b>. La 4 le para los pies al <b className="w-hard">agente</b>.</p>
          : <p>Stages 1 to 3 stop bad <b>code</b>. Stage 4 stops the <b className="w-hard">agent</b>.</p>}
      </At>
    </>,
  },
  {
    id: 'kerb', act: 3, kind: 'scene', title: ['1 · Commit and 2 · CI on the road', '1 · Commit y 2 · CI en la carretera'], steps: 1, layout: 'caption',
    shot: step => ({ form: step ? 'logs' : 'stones', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('1 · Commit: a kerb', '1 · Commit: un bordillo')], ['hard', t('2 · CI: a fence', '2 · CI: una valla')]]} />,
  },
  {
    id: 'commit-ci', act: 3, kind: 'slide', title: ['1 · Commit & 2 · CI', '1 · Commit y 2 · CI'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('1 · Commit & 2 · CI', '1 · Commit y 2 · CI')}</h2>
      <div className="pair">
        <At at={1}>
          <table className="rules hard list big">
            <thead><tr><th>{t('Commit · before it exists', 'Commit · antes de que exista')}</th></tr></thead>
            <tbody>
              <tr><td>{t('Formatting', 'Formato')} · <code>csharpier</code></td></tr>
              <tr><td>{t('Zero-warning lint', 'Lint sin warnings')} · <code>--max-warnings=0</code></td></tr>
              <tr><td>{t('Commit messages', 'Mensajes de commit')} · <code>commitlint</code></td></tr>
              <tr><td>{t('Secret detection', 'Detección de secretos')}</td></tr>
            </tbody>
          </table>
        </At>
        <At at={2}>
          <table className="rules hard list big">
            <thead><tr><th>{t('CI · before it gets in', 'CI · antes de que entre')}</th></tr></thead>
            <tbody>
              <tr><td>{t('Tests and architecture checks', 'Tests y validación de arquitectura')}</td></tr>
              <tr><td>{t('Spec conformance', 'Conformidad con la spec')} · <code>openspec validate</code></td></tr>
              <tr><td>{t('Security scanning', 'Análisis de seguridad')}</td></tr>
              <tr><td>{t('Required checks, branch protection', 'Checks obligatorios, protección de rama')}</td></tr>
            </tbody>
          </table>
        </At>
      </div>
    </>,
  },
  {
    id: 'adoption-console', act: 3, kind: 'slide', title: ['A <button> the design system never saw', 'Un <button> que el design system nunca vio'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('A ', 'Un ')}<code>&lt;button&gt;</code>{t(' the design system never saw', ' que el design system nunca vio')}</h2>
      <Code lang="javascript" file="scripts/check-adoption.mjs" mark={[4, 8]} lines={[
        "const RAW_NATIVE = ['button', 'select', 'input[type=date]'];",
        '',
        'for (const node of templateNodes) {',
        "  if (RAW_NATIVE.includes(node.tag) && !node.line.includes('adoption-allow'))",
        '    violations.push(`${node.file}:${node.line}  <${node.tag}> instead of ds-*`);',
        '}',
        '',
        t('if (violations.length) process.exit(1); // CI goes red', 'if (violations.length) process.exit(1); // CI en rojo'),
      ]} />
      <p className="lead">{t('A bare <button> is forbidden: you use the design-system one.', 'Un <button> a pelo está prohibido: se usa el del design system.')}<br /><span className="muted">{t('CI rejects it unless you mark the exception on purpose.', 'CI lo rechaza salvo que marques la excepción a propósito.')}</span></p>
    </>,
  },
  {
    id: 'steel', act: 3, kind: 'scene', title: ['3 · Build on the road', '3 · Build en la carretera'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'barrier', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('3 · Build: steel', '3 · Build: la bionda')]]} />,
  },
  {
    id: 'build', act: 3, kind: 'slide', title: ['3 · Build: it doesn’t compile', '3 · Build: no compila'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('3 · Build: it doesn’t compile', '3 · Build: no compila')}</h2>
      <table className="rules hard big">
        <thead><tr><th>{t('Rule', 'Regla')}</th><th>{t('What happens', 'Qué pasa')}</th></tr></thead>
        <tbody>
          <tr><td><code>&lt;TreatWarningsAsErrors&gt;</code></td><td>{t('The soft warning now stops the build', 'El warning blando ahora para la build')}</td></tr>
          <tr><td><code>MOD002.severity = error</code></td><td>{t('A Roslyn analyzer fails the build when code crosses a module boundary', 'Un analizador de Roslyn rompe la build si el código cruza la frontera de un módulo')}</td></tr>
          <tr><td>NetArchTest</td><td>{t('Breaking the architecture fails the build; it doesn’t wait for review', 'Romper la arquitectura rompe la build; no espera a la revisión')}</td></tr>
        </tbody>
      </table>
    </>,
  },
  {
    id: 'build-console', act: 3, kind: 'slide', title: ['A reference rejected before it compiles', 'Una referencia rechazada antes de compilar'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('A reference rejected before it compiles', 'Una referencia rechazada antes de compilar')}</h2>
      <Code lang="xml" file="Directory.Build.props" mark={[3]} lines={[
        '<Target Name="ArchVerifyModuleReferences"',
        '        BeforeTargets="ResolveProjectReferences">',
        '  <Error Condition="\'@(_ArchIllegalRef)\' != \'\'"',
        '         Text="Module \'$(MSBuildProjectName)\' must not reference \'@(_ArchIllegalRef)\'" />',
        '</Target>',
      ]} />
      <At at={1}>
        <Code lang="console" file="terminal" lines={[
          '$ dotnet build',
          'error : Module \'Orders\' must not reference \'Billing.Infrastructure\'',
          'Build FAILED.',
        ]} />
      </At>
    </>,
  },
  {
    id: 'police', act: 3, kind: 'scene', title: ['4 · The agent is stopped', '4 · Al agente se le para'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'stop', end: 'halt' }),
    content: t => <Caption lines={[['hard', t('4 · Harness: the agent is stopped too', '4 · Harness: al agente también se le para')]]} />,
  },
  {
    id: 'agent', act: 3, kind: 'slide', title: ['4 · What the harness enforces', '4 · Lo que impone el harness'], steps: 4, layout: 'left',
    content: t => <>
      <h2 className="one-line">{t('4 · What the harness enforces', '4 · Lo que impone el harness')}</h2>
      <List kind="hard" items={[
        [t('Freshness', 'Frescura'), t('A verification only counts for the exact tree it verified.', 'Una verificación solo vale para el árbol exacto que verificó.'), 'verify-freshness'],
        [t('Honest verdicts', 'Veredictos honestos'), t('A failing command can’t be made to look like it passed.', 'Un comando que falla no puede parecer que pasa.'), 'no-piped-verdicts'],
        [t('Work-in-progress limit', 'Límite de trabajo en curso'), t('At the limit, the agent can’t start anything new.', 'En el límite, el agente no puede empezar nada nuevo.'), 'wip-cap'],
        [t('Integration gate', 'Puerta de integración'), t('Work that isn’t done can’t be integrated.', 'El trabajo sin terminar no se puede integrar.'), 'sync-refusal'],
      ]} />
    </>,
  },
  {
    id: 'agent-hook', act: 3, kind: 'slide', title: ['A hook that says no', 'Un hook que dice que no'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('A hook that says no', 'Un hook que dice que no')}</h2>
      <Code lang="javascript" file=".claude/hooks/no-piped-verdicts.mjs" mark={[7]} lines={[
        "const { tool_input } = JSON.parse(readFileSync(0, 'utf8'));",
        'const runsTests = /\\b(dotnet test|pnpm test|pytest)\\b/.test(tool_input.command);',
        'const hidesExit = /\\|\\s*(tail|head|grep)\\b/.test(tool_input.command);',
        '',
        'if (runsTests && hidesExit) {',
        t("  console.error('A pipe hides the exit code. Use set -o pipefail.');", "  console.error('La tubería esconde el exit code. Usa set -o pipefail.');"),
        t('  process.exit(2); // 2 = block: the command never runs', '  process.exit(2); // 2 = bloquear: el comando no se ejecuta'),
        '}',
      ]} />
      <At at={1}><p className="lead">{es(t)
        ? <>Un hook <code>PreToolUse</code> corre antes de cada comando del agente. <strong>Código 2: el comando no se ejecuta</strong> y el agente lee el motivo.</>
        : <>A <code>PreToolUse</code> hook runs before every agent command. <strong>Exit 2: the command never runs</strong> and the agent reads why.</>}</p></At>
    </>,
  },
  {
    id: 'agent-console', act: 3, kind: 'slide', title: ['A red test that looks green', 'Un test en rojo que parece verde'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('A red test that looks green', 'Un test en rojo que parece verde')}</h2>
      <Code lang="console" file="terminal" mark={[2]} lines={[
        '$ dotnet test | tail -5',
        '✘ blocked by hooks/no-piped-verdicts.mjs · command not executed',
      ]} />
      <At at={1}>
        <Code lang="console" file="terminal" lines={[
          '$ set -o pipefail && dotnet test | tail -5',
          t('✔ the verdict comes from the test runner itself', '✔ el veredicto lo da el propio test'),
        ]} />
      </At>
      <p className="lead">{t('A pipeline returns the exit code of tail, not of the tests. The agent can’t hide a red test behind it.', 'Una tubería devuelve el código de salida de tail, no el de los tests. El agente no puede esconder un rojo detrás.')}</p>
    </>,
  },
  {
    id: 'philosophy', act: 3, kind: 'slide', title: ['The thinking behind stage 4', 'La idea detrás de la etapa 4'], steps: 3, layout: 'left',
    content: t => <>
      <h2>{t('The thinking behind stage 4', 'La idea detrás de la etapa 4')}</h2>
      <At at={1}><blockquote>{t('“A rule an agent cannot fail is not a guard.”', '«Una regla que el agente no puede suspender no protege nada.»')}</blockquote></At>
      <At at={2}><blockquote>{t('“Agent cooperation is not evidence.”', '«Que el agente colabore no demuestra nada.»')}</blockquote></At>
      <At at={3}><p className="lead">{t('Enforce boundaries and evidence.', 'Impón los límites y las pruebas.')}<br /><span className="muted">{t('Leave preferences as guidance.', 'Las preferencias, déjalas como guía.')}</span></p></At>
    </>,
  },

  // IV · Black spot: which soft rule becomes hard.
  {
    id: 'black-spot', act: 4, kind: 'scene', title: ['The black spot', 'El punto negro'], steps: 1, layout: 'caption',
    shot: step => step
      ? { form: 'steel', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }
      : { form: 'paint', traffic: [{ at: 1, outcome: 'crash' }], end: 'crash' },
    content: t => <Caption lines={[['soft', t('Over the edge again, on the same bend', 'Otra vez al barranco, en la misma curva')], ['hard', t('That’s where the steel goes', 'Ahí es donde se pone la bionda')]]} />,
  },
  {
    id: 'takeaway', act: 4, kind: 'slide', title: ['Every soft guardrail is a hard one nobody has written yet', 'Cada guardarraíl blando es uno duro que nadie ha escrito todavía'], steps: 2, layout: 'center',
    content: t => <div className="statement">
      <h2 className="mid">{es(t)
        ? <>Cada guardarraíl <span className="w-soft">blando</span> es uno <span className="w-hard">duro</span> que nadie ha escrito todavía</>
        : <>Every <span className="w-soft">soft</span> guardrail is a <span className="w-hard">hard</span> one nobody has written yet</>}</h2>
      <At at={1}><p className="lead">{t('Which one first? The one that keeps breaking in the same place: the black spot.', '¿Cuál primero? La que se rompe una y otra vez en el mismo sitio: el punto negro.')}</p></At>
      <At at={2}><p className="lead">{t('With agents, asking is not enough. Make them, and check what they say they did.', 'Con agentes, pedírselo no basta. Oblígales, y comprueba lo que dicen que han hecho.')}</p></At>
    </div>,
  },
  {
    id: 'contact', act: 0, kind: 'scene', title: ['Write to us', 'Escríbenos'], steps: 0, layout: 'left',
    shot: () => ({ form: 'mirador' }),
    content: t => <div className="closing">
      <p className="eyebrow">{t('Questions, war stories, your next soft → hard candidate', 'Dudas, batallitas, tu próximo candidato blando → duro')}</p>
      <QrCode value={`mailto:${EMAIL}`} />
      <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <p className="links">Juan G. Carmona · Andoni Santamaria</p>
    </div>,
  },
]

const EMAIL = 'juan.garciacarmona@plainconcepts.com'
