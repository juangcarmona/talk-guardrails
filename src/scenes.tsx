import type { ReactNode } from 'react'
import { At, Code, Plate } from './components'
import { QrCode } from './QrCode'
import type { T } from './i18n'
import type { Cue, End, FormName } from './road/forms'

// The sheet list mirrors content/outline.md. NetCoreConf Barcelona 2026, 45 minutes:
// short scenes on the road (they play once and hold their last frame) and slides read
// over the road held still. Every piece of code and console output on screen comes from
// research/snippets, run for real.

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

export const acts: [string, string][] = [['', ''], ['Stage 1 · The road', 'Stage 1 · La carretera'], ['Stage 2 · Paint', 'Stage 2 · Pintura'], ['Stage 3 · Barrier', 'Stage 3 · Barrera'], ['Stage 4 · Black spot', 'Stage 4 · Punto negro']]

type Row = [head: ReactNode, body: ReactNode, code?: string]

/** Rows that reveal one per step (or all at once with `all`), with a coloured edge: blue for soft, red for hard. */
function List({ items, kind, all = false, scale }: { items: Row[]; kind: 'soft' | 'hard'; all?: boolean; scale?: string[] }) {
  return <ul className={`signs ${kind}`}>
    {items.map(([head, body, code], k) => <At key={k} at={all ? 0 : k + 1} as="div" className={`sign-row ${scale?.[k] ?? ''}`}><b>{head}</b><span>{body}{code && <code className="tag">{code}</code>}</span></At>)}
  </ul>
}

function Chips({ items, kind }: { items: string[]; kind: 'soft' | 'hard' }) {
  return <div className={`chips ${kind}`}>{items.map(item => <i key={item}>{item}</i>)}</div>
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

const es = (t: T) => t('en', 'es') === 'es'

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
    id: 'soft-code', act: 0, kind: 'slide', title: ['The rule was written down', 'La regla estaba escrita'], steps: 2, layout: 'left',
    content: t => <>
      <h2 className="one-line">{t('The rule was written down', 'La regla estaba escrita')}</h2>
      <div className="stack-code">
        <Code lang="markdown" file="AGENTS.md" lines={es(t)
          ? ['## Reglas', '- Los controladores no tocan el `DbContext`.']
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
      <At at={2}><div className="pipeline"><i>build ✔</i><i>tests ✔</i><i>review ✔</i><i>merge ✔</i></div></At>
    </>,
  },
  {
    id: 'all-green', act: 0, kind: 'scene', title: ['Perfect paint, all green', 'Pintura perfecta, todo en verde'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'paint', traffic: [{ at: 1, outcome: 'crash' }], end: 'crash' }),
    content: t => <Caption lines={[['soft', t('Perfect paint. All green.', 'Pintura perfecta. Todo en verde.')]]} />,
  },

  // Stage 1 · The road: the two kinds, and why they behave differently with agents.
  {
    id: 'definition', act: 1, kind: 'slide', title: ['Guardrail', 'Guardarraíl'], steps: 0, layout: 'center',
    content: t => <div className="statement">
      <p className="eyebrow">{t('Guardrail', 'Guardarraíl')}</p>
      <h2 className="mid">{t('Whatever keeps a change within acceptable limits', 'Lo que mantiene un cambio dentro de los límites aceptables')}</h2>
      <p className="lead"><span className="w-soft">{t('Some guide.', 'Unos guían.')}</span> <span className="w-hard">{t('Others block.', 'Otros bloquean.')}</span></p>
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
    id: 'two-kinds', act: 1, kind: 'slide', title: ['Two kinds of guardrail', 'Dos tipos de guardarraíl'], steps: 2, layout: 'left',
    content: t => <>
      <h2 className="one-line">{t('Two kinds of guardrail', 'Dos tipos de guardarraíl')}</h2>
      <div className="stack">
        <At at={1} className="kind-card soft">
          <Plate kind="soft">{t('Soft', 'Blando')}</Plate><b>{t('Guides', 'Guía')}</b>
          <span>{t('It is written down. Following it depends on whoever reads it.', 'Está escrita. Cumplirla depende de quien la lee.')}</span>
          <Chips kind="soft" items={['AGENTS.md', 'ADR', 'warnings', 'checklists', 'skills']} />
        </At>
        <At at={2} className="kind-card hard">
          <Plate kind="hard">{t('Hard', 'Duro')}</Plate><b>{t('Blocks', 'Bloquea')}</b>
          <span>{t('It is in the execution path. If it isn’t met, the process stops.', 'Está en el camino de ejecución. Si no se cumple, el proceso para.')}</span>
          <Chips kind="hard" items={[t('compiler', 'compilador'), t('analyzers', 'analizadores'), 'tests', 'hooks', t('required checks', 'checks obligatorios')]} />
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
          <header><Plate kind="hard">{t('Hard', 'Duro')}</Plate><b>{t('An architecture test', 'Un test de arquitectura')}</b></header>
          <Runs stops={[6]} label={t('stopped in CI', 'parado en CI')} />
          <p className="score">{t('0 reach production', '0 llegan a producción')}</p>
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
          <p>{t('odds of following the rule, for every function the agent writes. After 12 functions, half.', 'de posibilidades de cumplir la regla por cada función que escribe el agente. Con 12 funciones, la mitad.')}</p>
          <Cite>McMillan, 2026</Cite>
        </div>
        <At at={1} className="figure">
          <i className="tag">{t('What they did', 'Qué hicieron')}</i>
          <p className="exp">{t('The same prompt, 1,000 times, to Qwen3-235B at temperature 0.', 'El mismo prompt, 1.000 veces, a Qwen3-235B con temperatura 0.')}</p>
          <i className="tag">{t('What came out', 'Qué salió')}</i>
          <b>80</b>
          <p>{t('different answers. All 1,000 match up to token 102.', 'respuestas distintas. Las 1.000 coinciden hasta el token 102.')}</p>
          <Cite>Thinking Machines, 2025</Cite>
        </At>
      </div>
    </>,
  },
  {
    id: 'two-axes', act: 1, kind: 'slide', title: ['Blocking is not the same as being deterministic', 'Bloquear no es lo mismo que ser determinista'], steps: 4, layout: 'full',
    content: t => <>
      <h2>{t('Blocking is not the same as being deterministic', 'Bloquear no es lo mismo que ser determinista')}</h2>
      <div className="axes">
        <i />
        <i className="axis">{t('guides', 'guía')}</i>
        <i className="axis">{t('blocks', 'bloquea')}</i>
        <i className="axis row">{t('deterministic', 'determinista')}</i>
        <At at={1} className="cell soft"><b>{t('Analyzer warning', 'Warning del analizador')}</b><code>CA1848 = warning</code></At>
        <At at={2} className="cell hard"><b>{t('Compiler, architecture test, hook with exit 2', 'Compilador, test de arquitectura, hook con exit 2')}</b></At>
        <i className="axis row">{t('depends on a model', 'depende de un modelo')}</i>
        <At at={3} className="cell soft"><b>AGENTS.md, skills</b></At>
        <At at={4} className="cell odd"><b>{t('AI reviewer as a required check', 'Revisor IA como check obligatorio')}</b></At>
      </div>
      <Cite>{t('Computational and inferential controls · Böckeler, 2026', 'Controles computacionales e inferenciales · Böckeler, 2026')}</Cite>
    </>,
  },
  {
    id: 'thesis', act: 1, kind: 'slide', title: ['If the rule matters, make it executable', 'Si la regla importa, hazla ejecutable'], steps: 0, layout: 'center',
    content: t => <div className="statement">
      <h2>{t('If the rule matters, make it executable.', 'Si la regla importa, hazla ejecutable.')}</h2>
    </div>,
  },

  // Stage 2 · Paint.
  {
    id: 'soft-practice', act: 2, kind: 'slide', title: ['Who checks each rule', 'Quién comprueba cada regla'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('Who checks each rule', 'Quién comprueba cada regla')}</h2>
      <table className="rules soft wide big huge">
        <thead><tr><th>{t('Where', 'Dónde')}</th><th>{t('Rule', 'Regla')}</th><th>{t('Who checks it', 'Quién la comprueba')}</th></tr></thead>
        <tbody>
          <tr><td><code>AGENTS.md</code></td><td>{t('“Controllers never touch the DbContext”', '«Los controladores no tocan el DbContext»')}</td><td className="who none">{t('Nobody', 'Nadie')}</td></tr>
          <tr><td>ADR</td><td>{t('“Modules talk through contracts”', '«Los módulos se hablan por contratos»')}</td><td className="who">{t('The reviewer, if they remember', 'Quien revisa, si se acuerda')}</td></tr>
          <tr><td><code>.editorconfig</code></td><td><code>CA1848</code> {t('as warning', 'en warning')}</td><td className="who none">{t('Nobody', 'Nadie')}</td></tr>
          <tr><td>{t('PR checklist', 'Checklist de PR')}</td><td>{t('“Add tests for what you change”', '«Añade tests de lo que cambies»')}</td><td className="who">{t('The reviewer, if there’s time', 'Quien revisa, si hay tiempo')}</td></tr>
        </tbody>
      </table>
    </>,
  },
  {
    id: 'paint-claude-md', act: 2, kind: 'slide', title: ['Paint · CLAUDE.md', 'Pintura · CLAUDE.md'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('Paint · CLAUDE.md', 'Pintura · CLAUDE.md')}</h2>
      <Code lang="markdown" file="ds-connect/CLAUDE.md" className="wrap" mark={[3]} lines={[
        '# CLAUDE.md',
        'This repository’s AI agent instructions are tool-neutral and live in AGENTS.md — read that. Claude Code looks for CLAUDE.md specifically, so this file exists only to point there.',
        '[[Do not add instructions here; edit AGENTS.md.]]',
      ]} />
      <At at={1}><p className="lead">{t('Nothing stops the agent writing instructions here. No test looks at this file.', 'Nada impide que el agente escriba instrucciones aquí. Ningún test mira este fichero.')}</p></At>
    </>,
  },
  {
    id: 'paint-adr', act: 2, kind: 'slide', title: ['Paint · an ADR that says so', 'Pintura · un ADR que lo reconoce'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('Paint · an ADR that says so', 'Pintura · un ADR que lo reconoce')}</h2>
      <Code lang="markdown" file={t('docs/adr/0009-gate-ci-green-before-skip-ci-close-out.md (excerpt)', 'docs/adr/0009-gate-ci-green-before-skip-ci-close-out.md (fragmento)')} className="wrap" lines={[
        '## Consequences',
        '- **Negative:** The guarantee [[lives in a prompt]] (.claude/commands/ds/sync.md), not a script-enforced check, so it [[depends on the agent following the documented step order]]; there is no automated test asserting it.',
      ]} />
      <At at={1}><p className="lead">{t('The decision is written down. Whether it holds depends on the agent reading the prompt in order.', 'La decisión está escrita. Que se cumpla depende de que el agente lea el prompt en orden.')}</p></At>
    </>,
  },
  {
    id: 'paint-skill', act: 2, kind: 'slide', title: ['The same skill, paint and steel', 'La misma skill, pintura y barrera'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('The same skill, paint and steel', 'La misma skill, pintura y barrera')}</h2>
      <Code lang="markdown" file={t('knowledge/visual-consistency.md · checked by eye', 'knowledge/visual-consistency.md · se mira a ojo')} className="wrap soft-file" lines={[
        'Open the relevant specimens in docs/design-system/guidelines/ and [[compare your output against them]].',
      ]} />
      <At at={1}>
        <Code lang="markdown" file={t('knowledge/token-rules.md · checked in CI', 'knowledge/token-rules.md · lo comprueba CI')} className="wrap hard-file" lines={[
          '1. **No raw hex colors.** Every color comes from a token.',
        ]} />
        <Code lang="console" file="terminal" lines={[
          '$ bash validate-design-system.sh',
          'Card.tsx:2  Raw hex color — use a design-system token.',
          '    "[[#ff0000]]"',
          'FAIL: 1 design-system adherence violation(s) found.',
        ]} />
      </At>
    </>,
  },
  {
    id: 'paint-pragma', act: 2, kind: 'slide', title: ['Paint · a rule about the rules', 'Pintura · una regla sobre las reglas'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('Paint · a rule about the rules', 'Pintura · una regla sobre las reglas')}</h2>
      <Code lang="bash" file="src/.editorconfig (67-71)" mark={[2, 3]} lines={[
        '# Style violations are warnings; correctness/architecture invariants are errors.',
        '# Any suppression of the rules above must carry an explicit inline rationale,',
        '# e.g. `#pragma warning disable IDE0130 // <reason>`.',
        'dotnet_diagnostic.MOD001.severity = error',
        'dotnet_diagnostic.MOD002.severity = error',
      ]} />
      <At at={1}><p className="lead amber">{t('The MOD rules are steel. The rationale is paint: a bare', 'Las MOD son barrera. El motivo es pintura: un')} <code>#pragma</code> {t('builds just the same.', 'sin motivo compila igual.')}</p></At>
    </>,
  },
  {
    id: 'good-paint', act: 2, kind: 'slide', title: ['Paint that works', 'Pintura que funciona'], steps: 3, layout: 'left',
    content: t => <>
      <h2 className="one-line">{t('Paint that works', 'Pintura que funciona')}</h2>
      <List kind="soft" items={[
        [t('Preferences and judgement', 'Preferencias y criterio'), t('Naming, style, when to stop and ask.', 'Nombres, estilo, cuándo parar y preguntar.')],
        [t('The repo’s own tools', 'Las herramientas del repo'), t('Which command builds, which one runs the tests.', 'Qué comando compila y cuál pasa los tests.')],
        [t('Rules you can check', 'Reglas que se pueden comprobar'), t('If you can’t write the test, it’s a preference.', 'Si no sabes escribir el test, es una preferencia.')],
      ]} />
    </>,
  },

  // Stage 3 · Barrier: four barriers, ordered by who can take the barrier away.
  {
    id: 'surfaces', act: 3, kind: 'slide', title: ['Four barriers, and who can remove them', 'Cuatro barreras y quién puede quitarlas'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('Four barriers, and who can remove them', 'Cuatro barreras y quién puede quitarlas')}</h2>
      <table className="rules hard big huge">
        <thead><tr><th>{t('Stage', 'Etapa')}</th><th>{t('What it stops', 'Qué detiene')}</th><th>{t('Who can remove it', 'Quién la quita')}</th></tr></thead>
        <tbody>
          <tr><td>3-1 · Commit</td><td>{t('the commit', 'el commit')}</td><td><code>git commit --no-verify</code></td></tr>
          <tr><td>3-2 · Build</td><td>{t('compilation', 'la compilación')}</td><td>{t('whoever edits the .csproj, the agent included', 'quien edite el .csproj, el agente incluido')}</td></tr>
          <tr><td>3-3 · CI</td><td>{t('the merge', 'el merge')}</td><td>{t('a repo admin', 'un admin del repo')}</td></tr>
          <tr><td>{t('3-4 · In the car', '3-4 · En el coche')}</td><td>{t('the agent, before it acts', 'al agente, antes de actuar')}</td><td>{t('whoever manages', 'quien gestiona')} <code>managed-settings.json</code></td></tr>
        </tbody>
      </table>
    </>,
  },
  {
    id: 'kerb', act: 3, kind: 'scene', title: ['3-1 · Commit: a kerb', '3-1 · Commit: un bordillo'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'stonesScene', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('3-1 · Commit: a kerb', '3-1 · Commit: un bordillo')]]} />,
  },
  {
    id: 'commit', act: 3, kind: 'slide', title: ['3-1 · Commit', '3-1 · Commit'], steps: 0, layout: 'full',
    content: t => <>
      <h2>3-1 · Commit</h2>
      <Code lang="bash" file=".husky/pre-commit" className="big" lines={[
        '(cd "$REPO_ROOT" && dotnet csharpier format $STAGED_CS)',
        '(cd "$REPO_ROOT/src/frontend" && pnpm exec lint-staged)',
      ]} />
      <Code lang="bash" file=".husky/commit-msg" className="big" lines={['pnpm exec commitlint --edit "$COMMIT_MSG_FILE"']} />
      <p className="lead amber">{t('Skipped with', 'Se salta con')} <code>git commit --no-verify</code></p>
    </>,
  },
  {
    id: 'fence', act: 3, kind: 'scene', title: ['3-2 · Build: a fence', '3-2 · Build: una valla'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'logsScene', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('3-2 · Build: a fence', '3-2 · Build: una valla')]]} />,
  },
  {
    id: 'build', act: 3, kind: 'slide', title: ['3-2 · Build', '3-2 · Build'], steps: 0, layout: 'full',
    content: t => <>
      <h2>3-2 · Build</h2>
      <Code lang="bash" file="src/.editorconfig" className="big" mark={[1]} lines={[
        'dotnet_diagnostic.MOD002.severity = error',
        'dotnet_diagnostic.CA1848.severity = warning',
      ]} />
      <p className="lead">{es(t)
        ? <><code>MOD002</code>: analizador de Roslyn propio que prohíbe referencias entre módulos.</>
        : <><code>MOD002</code>: our own Roslyn analyzer that forbids references between modules.</>}</p>
    </>,
  },
  {
    id: 'build-console', act: 3, kind: 'slide', title: ['3-2 · References between modules', '3-2 · Referencias entre módulos'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('3-2 · References between modules', '3-2 · Referencias entre módulos')}</h2>
      <Code lang="xml" file={t('Directory.Build.targets (excerpt)', 'Directory.Build.targets (fragmento)')} lines={[
        '<Error Condition="\'@(_ArchIllegalRef)\' != \'\'"',
        '       Text="Module \'$(_ArchModule)\' must not reference \'@(_ArchIllegalRef)\'" />',
      ]} />
      <At at={1}>
        <Code lang="console" file="terminal" className="wrap" lines={[
          '$ dotnet build src/Orders.Api',
          'Directory.Build.targets(11,5): error : Module \'[[Orders]]\' must not reference \'[[Billing.Infrastructure]]\' [src\\Orders.Api\\Orders.Api.csproj]',
          'Build FAILED.',
        ]} />
      </At>
    </>,
  },
  {
    id: 'banned', act: 3, kind: 'slide', title: ['3-2 · Banned APIs', '3-2 · APIs prohibidas'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('3-2 · Banned APIs', '3-2 · APIs prohibidas')}</h2>
      <Code lang="console" file="src/BannedSymbols.txt" lines={[
        'P:System.DateTime.Now;Use TimeProvider',
        'P:System.DateTime.UtcNow;Use TimeProvider',
      ]} />
      <Code lang="bash" file="src/.editorconfig" lines={['dotnet_diagnostic.RS0030.severity = error']} />
      <At at={1}>
        <Code lang="console" file="terminal" className="wrap" lines={[
          '$ dotnet build src/Orders.Api',
          "src\\Orders.Api\\OrderService.cs(9,16): error RS0030: The symbol '[[DateTime.Now]]' is banned in this project: Use TimeProvider",
          'Build FAILED.',
        ]} />
      </At>
    </>,
  },
  {
    id: 'nullable', act: 3, kind: 'slide', title: ['3-2 · Null warnings as errors', '3-2 · Los null, como error'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('3-2 · Null warnings as errors', '3-2 · Los null, como error')}</h2>
      <Code lang="xml" file={t('src/Directory.Build.props (excerpt)', 'src/Directory.Build.props (fragmento)')} className="big" lines={[
        '<Nullable>enable</Nullable>',
        '<WarningsAsErrors>nullable</WarningsAsErrors>',
      ]} />
      <At at={1}>
        <Code lang="console" file="terminal" className="wrap" lines={[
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
    id: 'warnings-errors', act: 3, kind: 'slide', title: ['3-2 · Every warning, an error', '3-2 · Todos los warnings, errores'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('3-2 · Every warning, an error', '3-2 · Todos los warnings, errores')}</h2>
      <Code lang="xml" file={t('ds-connect/src/Directory.Build.props (line 7)', 'ds-connect/src/Directory.Build.props (línea 7)')} className="big" mark={[1]} lines={[
        '<TreatWarningsAsErrors>true</TreatWarningsAsErrors>',
        '<EnforceCodeStyleInBuild>true</EnforceCodeStyleInBuild>',
      ]} />
      <At at={1}>
        <Code lang="console" file="terminal" className="wrap" lines={[
          '$ dotnet build src/Orders.Api',
          "src\\Orders.Api\\Pinger.cs(5,32): error [[CA1848]]: For improved performance, use the LoggerMessage delegates instead of calling 'LoggerExtensions.LogInformation(…)'",
          'Build FAILED.',
        ]} />
      </At>
      <At at={2}><p className="lead amber">{t('With that line, CA1848 “as warning” breaks the build too.', 'Con esa línea, el CA1848 «en warning» también rompe la build.')}</p></At>
    </>,
  },
  {
    id: 'eslint', act: 3, kind: 'slide', title: ['3-2 · The frontend too', '3-2 · El frontend también'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('3-2 · The frontend too', '3-2 · El frontend también')}</h2>
      <Code lang="javascript" file={t('src/frontend/eslint.config.js (excerpt)', 'src/frontend/eslint.config.js (fragmento)')} className="big" lines={[
        '"@typescript-eslint/no-deprecated": "error",',
        '"import/no-namespace": "error",',
      ]} />
      <p className="lead">{t('A deprecated API isn’t a hint: it’s an error.', 'Una API deprecada no es un aviso: es un error.')}</p>
    </>,
  },
  {
    id: 'steel', act: 3, kind: 'scene', title: ['3-3 · CI: steel', '3-3 · CI: la barrera metálica'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'barrierScene', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('3-3 · CI: steel', '3-3 · CI: la barrera metálica')]]} />,
  },
  {
    id: 'arch-test', act: 3, kind: 'slide', title: ['3-3 · An architecture test in CI', '3-3 · Test de arquitectura en CI'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('3-3 · An architecture test in CI', '3-3 · Test de arquitectura en CI')}</h2>
      <Code lang="csharp" file="ControllerRules.cs" mark={[5]} lines={[
        '[Fact]',
        'public void Controllers_no_dependen_de_EF_Core() =>',
        '    Assert.Empty(Types.InAssembly(typeof(OrdersController).Assembly)',
        '        .That().ResideInNamespace("Orders.Api.Controllers")',
        '        .ShouldNot().HaveDependencyOn("Microsoft.EntityFrameworkCore")',
        '        .GetResult().FailingTypeNames ?? []);',
      ]} />
      <At at={1}>
        <Code lang="console" file="dotnet test" mark={[3]} lines={[
          'Failed Orders.ArchTests.ControllerRules.Controllers_no_dependen_de_EF_Core',
          'Assert.Empty() Failure: Collection was not empty',
          'Collection: ["Orders.Api.Controllers.OrdersController"]',
        ]} />
      </At>
    </>,
  },
  {
    id: 'migrations', act: 3, kind: 'slide', title: ['3-3 · Migrations up to date', '3-3 · Migraciones al día'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('3-3 · Migrations up to date', '3-3 · Migraciones al día')}</h2>
      <Code lang="yaml" file={t('.github/workflows/ci.yml (excerpt)', '.github/workflows/ci.yml (fragmento)')} mark={[3]} lines={[
        '- run: dotnet tool restore',
        '- name: Migrations up to date',
        '  run: dotnet ef migrations has-pending-model-changes',
        '       --project src/Orders.Infrastructure',
      ]} />
      <At at={1}>
        <Code lang="console" file="terminal" className="wrap" mark={[2]} lines={[
          '$ dotnet ef migrations has-pending-model-changes --project src/Orders.Infrastructure',
          'Changes have been made to the model since the last migration. Add a new migration.',
          'exit 1',
        ]} />
      </At>
    </>,
  },
  {
    id: 'lint-ci', act: 3, kind: 'slide', title: ['3-3 · Lint, again, in CI', '3-3 · El lint, otra vez, en CI'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('3-3 · Lint, again, in CI', '3-3 · El lint, otra vez, en CI')}</h2>
      <Code lang="yaml" file={t('.github/workflows/lint.yml (excerpt)', '.github/workflows/lint.yml (fragmento)')} mark={[2, 4]} lines={[
        '- name: ESLint check',
        '  run: npx eslint . --max-warnings=0',
        '- name: Design-system adherence and token-drift check',
        '  run: bash .claude/skills/ds-connect-design/scripts/validate-design-system.sh',
      ]} />
      <At at={1}><p className="lead">{t('The hooks again, on the PR: --no-verify doesn’t skip this.', 'Los hooks, otra vez en el PR: --no-verify no se salta esto.')}</p></At>
      <At at={2}><p className="lead amber">{t('In ds-connect, main has no required checks: red warns, but doesn’t stop the merge.', 'En ds-connect, main no tiene checks obligatorios: el rojo avisa, pero no para el merge.')}</p></At>
    </>,
  },
  {
    id: 'openspec', act: 3, kind: 'slide', title: ['3-3 · The spec, in CI', '3-3 · La spec, en CI'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('3-3 · The spec, in CI', '3-3 · La spec, en CI')}</h2>
      <Code lang="yaml" file=".github/workflows/openspec-validate.yml" className="big" lines={[
        '- name: Validate OpenSpec changes',
        '  run: openspec validate --changes --no-interactive',
      ]} />
      <p className="lead">{t('The spec isn’t a wiki page: if a change doesn’t validate, the check goes red.', 'La spec no es una página de wiki: si un cambio no valida, el check se pone en rojo.')}</p>
    </>,
  },
  {
    id: 'in-car', act: 3, kind: 'scene', title: ['3-4 · In the car', '3-4 · En el coche'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'paintAlone', traffic: [{ at: 1, outcome: 'assist' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('3-4 · In the car', '3-4 · En el coche')], ['soft', t('The agent tries; the car won’t do it', 'El agente lo intenta y el coche no obedece')]]} stack />,
  },
  {
    id: 'deny', act: 3, kind: 'slide', title: ['3-4 · Commands the agent can’t run', '3-4 · Comandos que el agente no puede ejecutar'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('3-4 · Commands the agent can’t run', '3-4 · Comandos que el agente no puede ejecutar')}</h2>
      <Code lang="json" file=".claude/settings.json · permissions.deny" lines={[
        '"Bash(git push --force *)",',
        '"Bash(git commit --no-verify *)"',
      ]} />
      <At at={1}>
        <Code lang="console" file={t('BLOCKED · it matches the rule', 'BLOQUEADO · coincide con la regla')} className="blocked" lines={['$ git push --force origin main']} />
      </At>
      <At at={2}>
        <Code lang="console" file={t('IT RUNS · the same push, other text', 'SE EJECUTA · el mismo push, otro texto')} className="slips" lines={['$ git [[-C .]] push --force origin main']} />
        <p className="small-note">{t('The rule compares the command’s text, not what it does.', 'La regla compara el texto del comando, no lo que hace.')}</p>
      </At>
      <Cite>{t('Claude Code docs, permissions · OWASP LLM06:2025 Excessive Agency', 'Documentación de Claude Code, permissions · OWASP LLM06:2025 Excessive Agency')}</Cite>
    </>,
  },
  {
    id: 'agent-hook', act: 3, kind: 'slide', title: ['3-4 · A PreToolUse hook', '3-4 · Un hook PreToolUse'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('3-4 · A PreToolUse hook', '3-4 · Un hook PreToolUse')}</h2>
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
    id: 'agent-console', act: 3, kind: 'slide', title: ['3-4 · The hook, two commands', '3-4 · El hook, dos comandos'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('3-4 · The hook, two commands', '3-4 · El hook, dos comandos')}</h2>
      <Code lang="console" file={t('BLOCKED · the command does not run', 'BLOQUEADO · el comando no se ejecuta')} className="blocked" mark={[2]} lines={[
        '$ dotnet test | tail -5',
        'The exit code comes from tail, not from the tests. Use set -o pipefail.',
        'exit 2',
      ]} />
      <p className="small-note">{t('The agent reads this message and tries again.', 'El agente lee este mensaje y reintenta.')}</p>
      <At at={1}>
        <Code lang="console" file={t('ALLOWED', 'PERMITIDO')} className="allowed" lines={[
          '$ set -o pipefail && dotnet test | tail -5',
          'exit 0',
        ]} />
      </At>
    </>,
  },
  {
    id: 'stop-hook', act: 3, kind: 'slide', title: ['3-4 · A Stop hook', '3-4 · Un hook Stop'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('3-4 · A Stop hook', '3-4 · Un hook Stop')}</h2>
      <Code lang="javascript" file={t('.claude/hooks/tests-before-done.mjs (no imports)', '.claude/hooks/tests-before-done.mjs (sin los import)')} mark={[4, 6]} lines={[
        "const { stop_hook_active } = JSON.parse(readFileSync(0, 'utf8'));",
        'if (stop_hook_active) process.exit(0);',
        "const tests = spawnSync('dotnet', ['test'], { encoding: 'utf8' });",
        'if (tests.status !== 0) {',
        "  console.error('dotnet test is failing. Fix it before you finish.');",
        '  process.exit(2);',
        '}',
      ]} />
    </>,
  },
  {
    id: 'stop-console', act: 3, kind: 'slide', title: ['3-4 · It can’t finish with failing tests', '3-4 · Con tests en rojo no termina'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('3-4 · It can’t finish with failing tests', '3-4 · Con tests en rojo no termina')}</h2>
      <Code lang="console" file={t('BLOCKED · the agent keeps working', 'BLOQUEADO · el agente sigue trabajando')} className="blocked" mark={[2]} lines={[
        '$ echo \'{"stop_hook_active":false}\' | node tests-before-done.mjs',
        'dotnet test is failing. Fix it before you finish.',
        'exit 2',
      ]} />
      <At at={1}>
        <Code lang="console" file={t('IT LETS IT STOP · the second time round', 'LE DEJA PARAR · a la segunda')} className="slips" lines={[
          '$ echo \'{"stop_hook_active":true}\' | node tests-before-done.mjs',
          'exit 0',
        ]} />
        <p className="small-note">{t('Without that line, a test that can’t pass keeps the agent in a loop.', 'Sin esa línea, un test que no puede pasar deja al agente en bucle.')}</p>
      </At>
    </>,
  },
  {
    id: 'gaming', act: 3, kind: 'slide', title: ['How the AI gets round a rule', 'Cómo se salta la IA una regla'], steps: 4, layout: 'full',
    content: t => <>
      <h2>{t('How the AI gets round a rule', 'Cómo se salta la IA una regla')}</h2>
      <div className="dodges">
        <div className="dodge-head"><span>{t('The trick', 'La trampa')}</span><span /><span>{t('What stops it', 'Lo que la para')}</span></div>
        {([
          ['#pragma warning disable MOD002', t('CI rejects suppressions without a reason', 'CI rechaza supresiones sin justificación')],
          ['[Fact(Skip = "flaky")]', t('CODEOWNERS on tests/', 'CODEOWNERS en tests/')],
          [t('edit ControllerRules.cs', 'editar ControllerRules.cs'), t('a human reviews the test diff', 'una persona revisa el diff de los tests')],
          ['dotnet test | tail', t('the PreToolUse hook', 'el hook PreToolUse')],
        ] as const).map(([dodge, fix], k) => <At key={k} at={k + 1} as="div" className="dodge"><code>{dodge}</code><span>→</span><b>{fix}</b></At>)}
      </div>
    </>,
  },

  // Stage 4 · Black spot: how much to harden, and where to start.
  {
    id: 'black-spot', act: 4, kind: 'scene', title: ['The black spot', 'El punto negro'], steps: 1, layout: 'caption',
    shot: step => step
      ? { form: 'steelAlone', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }
      : { form: 'blackSpot', traffic: [{ at: 1, outcome: 'crash', mark: true }], end: 'crash' },
    content: t => <Caption lines={[['soft', t('Again, on the same bend', 'Otra vez, en la misma curva')], ['hard', t('That’s where the steel goes', 'Ahí va la barrera')]]} />,
  },
  {
    id: 'ladder', act: 4, kind: 'slide', title: ['How hard', 'Cuánto endurecer'], steps: 4, layout: 'full',
    content: t => <>
      <h2>{t('How hard', 'Cuánto endurecer')}</h2>
      <List kind="hard" scale={['soft', 'amber', 'hard', 'hard max']} items={[
        [t('Remembered', 'Recordada'), <><code>AGENTS.md</code>: {t('“Controllers never touch the DbContext”', '«Los controladores no tocan el DbContext»')}</>],
        [t('Warned', 'Avisada'), t('an analyzer set to warning', 'un analizador en warning')],
        [t('Detected', 'Detectada'), t('the architecture test, in CI', 'el test de arquitectura, en CI')],
        [t('Impossible', 'Imposible'), <><code>PrivateAssets="compile"</code> {t('on EF Core: Orders.Api doesn’t compile against it', 'en EF Core: Orders.Api no compila contra él')}</>],
      ]} />
    </>,
  },
  {
    id: 'process', act: 4, kind: 'slide', title: ['Hardening as part of the workflow', 'Endurecer como parte del flujo'], steps: 0, layout: 'full',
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
    id: 'takeaway', act: 4, kind: 'slide', title: ['Every soft guardrail is a hard one nobody has written yet', 'Cada guardarraíl blando es uno duro que nadie ha escrito todavía'], steps: 1, layout: 'center',
    content: t => <div className="statement">
      <h2 className="mid">{es(t)
        ? <>Cada guardarraíl <span className="w-soft">blando</span> es uno <span className="w-hard">duro</span> que nadie ha escrito todavía.</>
        : <>Every <span className="w-soft">soft</span> guardrail is a <span className="w-hard">hard</span> one nobody has written yet.</>}</h2>
      <At at={1}><p className="lead">{t('Where to start? With the one that always breaks on the same bend.', '¿Por cuál empezar? Por el que se rompe siempre en la misma curva.')}</p></At>
    </div>,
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
