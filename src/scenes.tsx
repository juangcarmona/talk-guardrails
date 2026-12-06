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
function List({ items, kind, all = false }: { items: Row[]; kind: 'soft' | 'hard'; all?: boolean }) {
  return <ul className={`signs ${kind}`}>
    {items.map(([head, body, code], k) => <At key={k} at={all ? 0 : k + 1} as="div" className="sign-row"><b>{head}</b><span>{body}{code && <code className="tag">{code}</code>}</span></At>)}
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

/** The one arcade line a scene puts over the road; one per step when it has steps. */
function Caption({ lines }: { lines: [kind: 'none' | 'soft' | 'hard', text: string][] }) {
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
    content: t => <Caption lines={[['none', t('Stage 1 · Nothing at the edge', 'Stage 1 · Sin nada en el borde')]]} />,
  },
  {
    id: 'paint-scene', act: 1, kind: 'scene', title: ['Paint warns', 'La pintura avisa'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'paint', traffic: [{ at: 1, outcome: 'hold' }], end: 'pass' }),
    content: t => <Caption lines={[['soft', t('Paint: it warns', 'Pintura: avisa')]]} />,
  },
  {
    id: 'barrier-scene', act: 1, kind: 'scene', title: ['Steel won’t let you through', 'La barrera no te deja pasar'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'barrier', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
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
          <Runs kind="soft" misses={[6]} />
          <p className="score">{t('9 of 10', '9 de 10')} <small>{t('example', 'ejemplo')}</small></p>
        </At>
        <At at={2} className="runs-card hard">
          <header><Plate kind="hard">{t('Hard', 'Duro')}</Plate><b>{t('An architecture test', 'Un test de arquitectura')}</b></header>
          <Runs kind="hard" />
          <p className="score">{t('10 of 10', '10 de 10')}</p>
        </At>
      </div>
    </>,
  },
  {
    id: 'evidence', act: 1, kind: 'slide', title: ['Two measurements', 'Dos mediciones'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('Two measurements', 'Dos mediciones')}</h2>
      <div className="figures">
        <div className="figure">
          <b>{t('−5.6%', '−5,6 %')}</b>
          <p>{es(t) ? <>en las <i>odds</i> de cumplir una instrucción de <code>CLAUDE.md</code>, por cada función más en la sesión</> : <>in the odds of following a <code>CLAUDE.md</code> instruction, for each extra function in the session</>}</p>
          <Cite>{t('1,650 Claude Code sessions · McMillan, 2026', '1.650 sesiones de Claude Code · McMillan, 2026')}</Cite>
        </div>
        <At at={1} className="figure">
          <b>{t('80 / 1,000', '80 / 1.000')}</b>
          <p>{t('different answers to the same prompt at temperature 0', 'respuestas distintas al mismo prompt con temperatura 0')}</p>
          <Cite>Qwen3-235B · Thinking Machines, 2025</Cite>
        </At>
      </div>
    </>,
  },
  {
    id: 'two-axes', act: 1, kind: 'slide', title: ['Blocking and deciding the same way', 'Bloquear y decidir siempre igual'], steps: 4, layout: 'full',
    content: t => <>
      <h2>{t('Blocking and deciding the same way', 'Bloquear y decidir siempre igual')}</h2>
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
    id: 'soft-examples', act: 2, kind: 'slide', title: ['Paint in a .NET repo', 'Pintura en un repo .NET'], steps: 4, layout: 'left',
    content: t => <>
      <h2 className="one-line">{t('Paint in a .NET repo', 'Pintura en un repo .NET')}</h2>
      <List kind="soft" items={[
        [t('Repository instructions', 'Instrucciones del repositorio'), <><code>AGENTS.md</code> · <code>CLAUDE.md</code> · <code>copilot-instructions.md</code></>],
        [t('ADRs and specs', 'ADR y specs'), t('What was decided, and why.', 'Qué se decidió y por qué.')],
        [t('Rules set to warning', 'Reglas en warning'), <code>dotnet_diagnostic.CA1848.severity = warning</code>],
        [t('Prompts and skills', 'Prompts y skills'), t('What the agent loads when it needs them.', 'Lo que el agente carga cuando las necesita.')],
      ]} />
    </>,
  },
  {
    id: 'soft-practice', act: 2, kind: 'slide', title: ['Who checks each rule', 'Quién comprueba cada regla'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('Who checks each rule', 'Quién comprueba cada regla')}</h2>
      <table className="rules soft wide big">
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

  // Stage 3 · Barrier: four places to say no, ordered by who can take the barrier away.
  {
    id: 'surfaces', act: 3, kind: 'slide', title: ['Four places to say no', 'Cuatro sitios para decir que no'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('Four places to say no', 'Cuatro sitios para decir que no')}</h2>
      <table className="rules hard big">
        <thead><tr><th>{t('Stage', 'Etapa')}</th><th>{t('Stops', 'Para')}</th><th>{t('Who can remove it', 'Quién la quita')}</th></tr></thead>
        <tbody>
          <tr><td>3-1 · Commit</td><td>{t('the commit', 'el commit')}</td><td><code>git commit --no-verify</code></td></tr>
          <tr><td>3-2 · Build</td><td>{t('compilation', 'la compilación')}</td><td>{t('whoever edits the .csproj, the agent included', 'quien edite el .csproj, el agente incluido')}</td></tr>
          <tr><td>3-3 · CI</td><td>{t('the merge', 'el merge')}</td><td>{t('a repo admin', 'un admin del repo')}</td></tr>
          <tr><td>3-4 · Harness</td><td>{t('the agent, before it acts', 'al agente, antes de actuar')}</td><td>{t('whoever manages', 'quien gestiona')} <code>managed-settings.json</code></td></tr>
        </tbody>
      </table>
    </>,
  },
  {
    id: 'kerb', act: 3, kind: 'scene', title: ['3-1 · Commit: a kerb', '3-1 · Commit: un bordillo'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'stones', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('Stage 3-1 · Commit: a kerb', 'Stage 3-1 · Commit: un bordillo')]]} />,
  },
  {
    id: 'commit', act: 3, kind: 'slide', title: ['3-1 · Commit', '3-1 · Commit'], steps: 0, layout: 'full',
    content: t => <>
      <h2>3-1 · Commit</h2>
      <Code lang="bash" file=".husky/pre-commit" lines={[
        '(cd "$REPO_ROOT" && dotnet csharpier format $STAGED_CS)',
        '(cd "$REPO_ROOT/src/frontend" && pnpm exec lint-staged)',
      ]} />
      <Code lang="bash" file=".husky/commit-msg" lines={['pnpm exec commitlint --edit "$COMMIT_MSG_FILE"']} />
      <p className="lead">{t('Skipped with', 'Se salta con')} <code>git commit --no-verify</code></p>
    </>,
  },
  {
    id: 'fence', act: 3, kind: 'scene', title: ['3-2 · Build: a fence', '3-2 · Build: una valla'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'logs', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('Stage 3-2 · Build: a fence', 'Stage 3-2 · Build: una valla')]]} />,
  },
  {
    id: 'build', act: 3, kind: 'slide', title: ['3-2 · Build', '3-2 · Build'], steps: 0, layout: 'full',
    content: t => <>
      <h2>3-2 · Build</h2>
      <Code lang="xml" file="src/Directory.Build.props" mark={[1]} lines={['<TreatWarningsAsErrors>true</TreatWarningsAsErrors>']} />
      <Code lang="bash" file="src/.editorconfig" mark={[1]} lines={[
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
      <Code lang="xml" file={t('Directory.Build.targets (excerpt)', 'Directory.Build.targets (fragmento)')} mark={[5, 6]} lines={[
        '<ItemGroup>',
        '  <_ArchIllegalRef Include="@(ProjectReference->\'%(Filename)\')"',
        '      Condition="!$([System.String]::Copy(\'%(Filename)\').StartsWith(\'$(_ArchModule).\'))" />',
        '</ItemGroup>',
        '<Error Condition="\'@(_ArchIllegalRef)\' != \'\'"',
        '       Text="Module \'$(_ArchModule)\' must not reference \'@(_ArchIllegalRef)\'" />',
      ]} />
      <At at={1}>
        <Code lang="console" file="terminal" className="wrap" lines={[
          '$ dotnet build src/Orders.Api',
          'Directory.Build.targets(11,5): error : Module \'Orders\' must not reference \'Billing.Infrastructure\' [src\\Orders.Api\\Orders.Api.csproj]',
          'Build FAILED.',
        ]} />
      </At>
    </>,
  },
  {
    id: 'steel', act: 3, kind: 'scene', title: ['3-3 · CI: steel', '3-3 · CI: la barrera metálica'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'barrier', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('Stage 3-3 · CI: steel', 'Stage 3-3 · CI: la barrera metálica')]]} />,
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
    id: 'police', act: 3, kind: 'scene', title: ['3-4 · Harness: the agent is stopped', '3-4 · Harness: paran al agente'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'stop', end: 'halt' }),
    content: t => <Caption lines={[['hard', t('Stage 3-4 · Harness: the agent is stopped', 'Stage 3-4 · Harness: paran al agente')]]} />,
  },
  {
    id: 'deny', act: 3, kind: 'slide', title: ['3-4 · No permission', '3-4 · Sin permiso'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('3-4 · No permission', '3-4 · Sin permiso')}</h2>
      <Code lang="json" file=".claude/settings.json" mark={[4, 5]} lines={[
        '{',
        '  "permissions": {',
        '    "deny": [',
        '      "Bash(git push --force *)",',
        '      "Bash(git commit --no-verify *)"',
        '    ]',
        '  }',
        '}',
      ]} />
      <p className="lead">{es(t)
        ? <>La documentación avisa: <code>git -C . push</code> se salta una regla <code>deny</code>.</>
        : <>The docs warn that <code>git -C . push</code> gets past a <code>deny</code> rule.</>}</p>
      <Cite>{t('Claude Code docs, permissions · OWASP LLM06:2025 Excessive Agency', 'Documentación de Claude Code, permissions · OWASP LLM06:2025 Excessive Agency')}</Cite>
    </>,
  },
  {
    id: 'agent-hook', act: 3, kind: 'slide', title: ['3-4 · A PreToolUse hook', '3-4 · Un hook PreToolUse'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('3-4 · A PreToolUse hook', '3-4 · Un hook PreToolUse')}</h2>
      <Code lang="javascript" file={t('.claude/hooks/no-piped-verdicts.mjs (no import)', '.claude/hooks/no-piped-verdicts.mjs (sin el import)')} mark={[5, 7]} lines={[
        "const { tool_input } = JSON.parse(readFileSync(0, 'utf8'));",
        "const cmd = tool_input.command ?? '';",
        'const runsTests = /\\b(dotnet test|pytest|npm test)\\b/.test(cmd);',
        'const piped = /\\|\\s*(tail|head|grep)\\b/.test(cmd);',
        'if (runsTests && piped && !/pipefail/.test(cmd)) {',
        "  console.error('The exit code comes from tail, not from the tests. Use set -o pipefail.');",
        '  process.exit(2);',
        '}',
      ]} />
    </>,
  },
  {
    id: 'agent-console', act: 3, kind: 'slide', title: ['3-4 · The hook, two commands', '3-4 · El hook, dos comandos'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('3-4 · The hook, two commands', '3-4 · El hook, dos comandos')}</h2>
      <Code lang="console" file={t('the hook, fed what Claude Code sends', 'el hook, con la entrada que envía Claude Code')} mark={[2]} lines={[
        '$ dotnet test | tail -5',
        'The exit code comes from tail, not from the tests. Use set -o pipefail.',
        'exit 2',
      ]} />
      <At at={1}>
        <Code lang="console" file={t('the hook, fed what Claude Code sends', 'el hook, con la entrada que envía Claude Code')} lines={[
          '$ set -o pipefail && dotnet test | tail -5',
          'exit 0',
        ]} />
      </At>
    </>,
  },
  {
    id: 'gaming', act: 3, kind: 'slide', title: ['How an agent gets round hard rules', 'Cómo se salta un agente lo duro'], steps: 4, layout: 'full',
    content: t => <>
      <h2>{t('How an agent gets round hard rules', 'Cómo se salta un agente lo duro')}</h2>
      <div className="dodges">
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
      ? { form: 'steel', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }
      : { form: 'paint', traffic: [{ at: 1, outcome: 'crash' }], end: 'crash' },
    content: t => <Caption lines={[['soft', t('Again, on the same bend', 'Otra vez, en la misma curva')], ['hard', t('That’s where the steel goes', 'Ahí va la barrera')]]} />,
  },
  {
    id: 'ladder', act: 4, kind: 'slide', title: ['How hard', 'Cuánto endurecer'], steps: 4, layout: 'full',
    content: t => <>
      <h2>{t('How hard', 'Cuánto endurecer')}</h2>
      <List kind="hard" items={[
        [t('Remembered', 'Recordada'), <><code>AGENTS.md</code>: {t('“Controllers never touch the DbContext”', '«Los controladores no tocan el DbContext»')}</>],
        [t('Warned', 'Avisada'), t('an analyzer set to warning', 'un analizador en warning')],
        [t('Detected', 'Detectada'), t('the architecture test, in CI', 'el test de arquitectura, en CI')],
        [t('Impossible', 'Imposible'), <><code>PrivateAssets="compile"</code> {t('on EF Core: Orders.Api doesn’t compile against it', 'en EF Core: Orders.Api no compila contra él')}</>],
      ]} />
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
    content: () => <div className="closing">
      <p className="eyebrow continue">CONTINUE?</p>
      <QrCode value={`mailto:${EMAIL}`} />
      <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <p className="links">Juan G. Carmona · Andoni Santamaria</p>
    </div>,
  },
]

const EMAIL = 'juan.garciacarmona@plainconcepts.com'
