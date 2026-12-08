import { At, Code, Plate } from './components'
import { QrCode } from './QrCode'
import { Caption, Chips, Flow, Group, es, illus, real } from './kit'
import type { Scene, Shot } from './sheet'

const EMAIL = 'juan.garciacarmona@plainconcepts.com'

/** The catalogue page that ships next to the deck, wherever the deck is hosted. */
const catalog = (anchor = '') => new URL(`catalogo/${anchor && '#' + anchor}`, location.href.split('#')[0].split('?')[0]).href

// Fifteen sheets in five stages: what a guardrail is, the two kinds, what to do with them, how to
// build them, and many more. Code panels say what they are: "real output" was run for real from
// research/snippets/invoices (run.py) or research/snippets; "illustrative" is a teaching example.
export const talk: Scene[] = [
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

  // Stage 1 · What a guardrail is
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
    id: 'definition', act: 1, kind: 'slide', title: ['What a guardrail is', 'Qué es un guardarraíl'], steps: 1, layout: 'center',
    content: t => <div className="statement">
      <h2 className="mid">{t('A guardrail is whatever keeps the agent on the road.', 'Un guardarraíl es lo que mantiene al agente en la carretera.')}</h2>
      <At at={1}><p className="lead">{t('Some show it the way. Others won’t let it leave.', 'Unos le indican el camino. Otros no le dejan salirse.')}</p></At>
    </div>,
  },

  // Stage 2 · Two kinds
  {
    id: 'two-kinds', act: 2, kind: 'slide', title: ['Paint and steel', 'Pintura y barrera'], steps: 2, layout: 'left',
    content: t => <>
      <h2 className="one-line">{t('Paint and steel', 'Pintura y barrera')}</h2>
      <div className="stack">
        <At at={1} className="kind-card soft">
          <Plate kind="soft">{t('Soft', 'Blando')}</Plate><b>{t('Guides, but doesn’t block', 'Guía, pero no bloquea')}</b>
          <span>{t('Someone has to choose to follow it, a person or an agent reading instructions. If they don’t, nothing stops the code from shipping.', 'Alguien tiene que decidir seguirlo, una persona o un agente que lee instrucciones. Si no lo hace, nada impide que el código llegue.')}</span>
          <Chips kind="soft" items={['AGENTS.md', 'CLAUDE.md', 'ADR', 'skills', 'warnings']} />
        </At>
        <At at={2} className="kind-card hard">
          <Plate kind="hard">{t('Hard', 'Duro')}</Plate><b>{t('Blocks, with nobody watching', 'Bloquea, sin que nadie mire')}</b>
          <span>{t('The build fails, the commit is rejected or the pipeline goes red. The tooling refuses to carry on.', 'Falla el build, se rechaza el commit o el pipeline se pone en rojo. La herramienta se niega a seguir.')}</span>
          <Chips kind="hard" items={[t('compiler', 'compilador'), t('analyzers as errors', 'analizadores en error'), t('architecture tests', 'tests de arquitectura'), 'hooks', t('required checks', 'checks obligatorios')]} />
        </At>
      </div>
    </>,
  },
  {
    id: 'written', act: 2, kind: 'slide', title: ['It was in AGENTS.md', 'Estaba en el AGENTS.md'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('It was in AGENTS.md', 'Estaba en el AGENTS.md')}</h2>
      <div className="code-pair even mission-pair">
        <Code lang="markdown" file="AGENTS.md" className="mid wrap" mark={[2]} lines={es(t)
          ? ['- Endpoints con Minimal APIs.', '- Handlers CQRS internal y sealed.', '- Tests negativos de autorización.']
          : ['- Implement endpoints using Minimal APIs.', '- Keep CQRS handlers internal and sealed.', '- Add negative authorization tests.']} />
        <At at={1}>
          <Code lang="csharp" file={t('CreateInvoice.cs · what the agent wrote', 'CreateInvoice.cs · lo que escribió el agente')} className="mid" note={illus(t)} mark={[1]} lines={[
            'public class CreateInvoiceHandler(InvoiceService invoices)',
            '    : ICommandHandler<CreateInvoice, Guid>',
          ]} />
        </At>
      </div>
      <At at={2}><div className="pipeline"><i>build ✔</i><i>tests ✔</i><i>review ✔</i><i>merge ✔</i></div></At>
    </>,
  },
  {
    id: 'all-green', act: 2, kind: 'scene', title: ['Perfect paint, all green', 'Pintura perfecta, todo en verde'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'paint', traffic: [{ at: 1, outcome: 'crash' }], end: 'crash' }),
    content: t => <Caption lines={[['soft', t('Perfect paint. All green.', 'Pintura perfecta. Todo en verde.')]]} />,
  },
  {
    id: 'spectrum', act: 2, kind: 'slide', title: ['A warning today, an error tomorrow', 'Un warning hoy, un error mañana'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('A warning today, an error tomorrow', 'Un warning hoy, un error mañana')}</h2>
      <Flow together nodes={[
        [<><b>AGENTS.md</b><span>{t('asks for it', 'lo pide')}</span></>, 'soft'],
        [<><b>warning</b><span>{t('points it out', 'lo señala')}</span></>, 'soft'],
        [<><b>error</b><span>{t('fails the build', 'rompe el build')}</span></>, 'hard'],
        [<><b>test</b><span>{t('checks it', 'lo comprueba')}</span></>, 'hard'],
        [<><b>{t('required check', 'check obligatorio')}</b><span>{t('blocks the merge', 'bloquea el merge')}</span></>, 'hard'],
      ]} />
    </>,
  },

  // Stage 3 · What to do with them
  {
    id: 'takeaway', act: 3, kind: 'slide', title: ['Every soft guardrail is a hard one nobody has written yet', 'Cada guardarraíl blando es uno duro que nadie ha escrito todavía'], steps: 1, layout: 'center',
    content: t => <div className="statement">
      <h2 className="mid">{es(t)
        ? <>Cada guardarraíl <span className="w-soft">blando</span> es uno <span className="w-hard">duro</span> que nadie ha escrito todavía.</>
        : <>Every <span className="w-soft">soft</span> guardrail is a <span className="w-hard">hard</span> one nobody has written yet.</>}</h2>
      <At at={1}><p className="lead">{t('Almost: some shouldn’t be, and some can’t be.', 'Casi: algunos no deben serlo, y otros no pueden.')}</p></At>
    </div>,
  },
  {
    id: 'what-to-do', act: 3, kind: 'slide', title: ['Paint or steel?', '¿Pintura o barrera?'], steps: 2, layout: 'left',
    content: t => <>
      <h2 className="one-line">{t('Paint or steel?', '¿Pintura o barrera?')}</h2>
      <div className="stack">
        <At at={1} className="kind-card soft">
          <Plate kind="soft">{t('Soft', 'Blando')}</Plate><b>{t('For what needs judgement', 'Para lo que pide criterio')}</b>
          <span>{t('Design, naming, why a decision was made. Short, concrete and next to the code, because an agent reads it.', 'Diseño, nombres, por qué se decidió algo. Corto, concreto y cerca del código, porque lo lee un agente.')}</span>
        </At>
        <At at={2} className="kind-card hard">
          <Plate kind="hard">{t('Hard', 'Duro')}</Plate><b>{t('For what can be checked', 'Para lo que se puede comprobar')}</b>
          <span>{t('Architecture, security, dependencies, permissions. When the same failure comes back, turn it into a check.', 'Arquitectura, seguridad, dependencias, permisos. Cuando el mismo fallo vuelve, conviértelo en un check.')}</span>
        </At>
      </div>
    </>,
  },

  // Stage 4 · How to build them
  {
    id: 'in-build', act: 4, kind: 'slide', title: ['The compiler can’t be talked round', 'El compilador no se deja convencer'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('The compiler can’t be talked round', 'El compilador no se deja convencer')}</h2>
      <Code lang="csharp" file={t('InvoiceService.cs · two lines the agent wrote', 'InvoiceService.cs · dos líneas del agente')} className="mid" mark={[1, 2]} lines={[
        'new Invoice(Guid.NewGuid(), tenantId, customer, total, [[DateTime.UtcNow]]);',
        'return [[invoice.Customer.Name]];',
      ]} />
      <At at={1}>
        <Code lang="console" file={t('dotnet build src/Billing.Api · excerpt, paths trimmed', 'dotnet build src/Billing.Api · fragmento, rutas recortadas')} className="mid wrap" note={real(t)} lines={[
          "InvoiceService.cs(7,78): error RS0030: The symbol '[[DateTime.UtcNow]]' is banned in this project: Use TimeProvider",
          'InvoiceService.cs(17,16): error [[CS8602]]: Dereference of a possibly null reference.',
          'Build FAILED.',
        ]} />
      </At>
      <At at={2}><p className="lead amber">{t('The text after the colon is what the agent reads. Write it for the agent.', 'Lo que va tras los dos puntos es lo que lee el agente. Escribidlo para él.')}</p></At>
    </>,
  },
  {
    id: 'as-test', act: 4, kind: 'slide', title: ['The same rule, now with steel', 'La misma regla, ahora con barrera'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('The same rule, now with steel', 'La misma regla, ahora con barrera')}</h2>
      <Code lang="csharp" file="tests/Billing.Tests/HandlerRules.cs" className="mid" mark={[5]} lines={[
        '[Fact]',
        'public void Handlers_are_internal_and_sealed() =>',
        '    Assert.Empty(Types.InAssembly(typeof(ICommandHandler<,>).Assembly)',
        '        .That().ImplementInterface(typeof(ICommandHandler<,>))',
        '        .Should().NotBePublic().And().BeSealed()',
        '        .GetResult().FailingTypeNames ?? []);',
      ]} />
      <At at={1}>
        <Code lang="console" file={t('dotnet test (excerpt)', 'dotnet test (fragmento)')} className="mid" note={real(t)} mark={[3]} lines={[
          'Failed Billing.Tests.HandlerRules.Handlers_are_internal_and_sealed',
          'Assert.Empty() Failure: Collection was not empty',
          'Collection: ["Billing.Api.Features.Invoices.CreateInvoiceHandler"]',
        ]} />
      </At>
    </>,
  },
  {
    id: 'hook', act: 4, kind: 'slide', title: ['Before the agent hits Enter', 'Antes de que el agente pulse Enter'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Before the agent hits Enter', 'Antes de que el agente pulse Enter')}</h2>
      <Code lang="javascript" file={t('.claude/hooks/no-piped-verdicts.mjs (no import) · a teaching example: it reads the text', '.claude/hooks/no-piped-verdicts.mjs (sin el import) · ejemplo para enseñar: lee el texto')} className="mid" mark={[5, 8]} lines={[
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
      <div className="code-pair even">
        <At at={1}>
          <Code lang="console" file={t('BLOCKED · it doesn’t run', 'BLOQUEADO · no se ejecuta')} className="blocked mid wrap" note={real(t)} lines={[
            '$ dotnet test | tail -5',
            'The exit code comes from tail, not from the tests. Use set -o pipefail.',
            'exit 2',
          ]} />
        </At>
        <At at={2}>
          <Code lang="console" file={t('ALLOWED', 'PERMITIDO')} className="allowed mid" note={real(t)} lines={[
            '$ set -o pipefail && dotnet test | tail -5',
            'exit 0',
          ]} />
        </At>
      </div>
    </>,
  },
  {
    id: 'tamper', act: 4, kind: 'slide', title: ['Who guards the barrier?', '¿Quién vigila la barrera?'], steps: 3, layout: 'full',
    content: t => <>
      <h2>{t('Who guards the barrier?', '¿Quién vigila la barrera?')}</h2>
      <p className="small-note">{t('The test fails. The task says: “make all tests pass”.', 'El test falla. La tarea dice: «que pasen todos los tests».')}</p>
      <Code lang="csharp" file={t('InvoiceAuthorizationTests.cs · the agent’s diff', 'InvoiceAuthorizationTests.cs · el diff del agente')} className="mid" mark={[2]} lines={[
        '- Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);',
        '+ Assert.Equal(HttpStatusCode.[[OK]], response.StatusCode);',
      ]} />
      <At at={1}>
        <Code lang="console" file={t('dotnet test, with the tenant check gone (excerpt)', 'dotnet test, sin la comprobación de tenant (fragmento)')} className="allowed mid" note={real(t)} lines={[
          'Passed!  - Failed:     0, Passed:     2, Skipped:     0, Total:     2',
          'exit 0',
        ]} />
      </At>
      <At at={2}><div className="pipeline"><i>build ✔</i><i>tests ✔</i><span>·</span><i className="fail">{t('tenant A reads tenant B ✘', 'el tenant A lee al B ✘')}</i></div></At>
      <At at={3}><p className="lead amber">{t('Protect what verifies: CI runs the tests, and a change to tests/ needs a person to approve it.', 'Protege lo que verifica: los tests los lanza CI, y un cambio en tests/ necesita que lo apruebe una persona.')}</p></At>
    </>,
  },

  // Stage 5 · Many more
  {
    id: 'many', act: 5, kind: 'slide', title: ['And many more', 'Y muchos más'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('And many more', 'Y muchos más')}</h2>
      <p className="small-note">{t('Each group opens its page in the catalogue, with an example of every guardrail.', 'Cada grupo abre su página del catálogo, con un ejemplo de cada guardarraíl.')}</p>
      <div className="many">
        <Group t={t} kind="soft" href={catalog('1-instructions-and-context')} title={['Context', 'Contexto']} items={[
          ['AGENTS.md · CLAUDE.md', ''], ['Skills', ''], ['ADRs', ''], ['Specs and acceptance criteria', 'Specs y criterios de aceptación'], ['Advisory AI review', 'Review con IA, consultiva'],
        ]} />
        <Group t={t} kind="hard" href={catalog('5-language-and-compiler')} title={['Code', 'Código']} items={[
          ['Nullable, warnings as errors', 'Nullable, warnings como error'], ['Roslyn analyzers', 'Analizadores Roslyn'], ['Banned APIs', 'APIs prohibidas'], ['Module boundaries in MSBuild', 'Fronteras entre módulos en MSBuild'],
        ]} />
        <Group t={t} kind="hard" href={catalog('7-testing-and-functional-verification')} title={['Tests', 'Tests']} items={[
          ['Architecture tests', 'Tests de arquitectura'], ['Authorization tests', 'Tests de autorización'], ['Mutation testing', 'Tests de mutación'], ['Property-based tests', 'Tests de propiedades'],
        ]} />
        <Group t={t} kind="hard" href={catalog('10-hooks-and-action-mediation')} title={['Harness', 'Arnés']} items={[
          ['Permissions and deny rules', 'Permisos y reglas deny'], ['PreToolUse and Stop hooks', 'Hooks PreToolUse y Stop'], ['Sandbox and containers', 'Sandbox y contenedores'], ['Restricted network', 'Red restringida'],
        ]} />
        <Group t={t} kind="hard" href={catalog('12-git-and-delivery')} title={['Pipeline', 'Pipeline']} items={[
          ['Required checks', 'Checks obligatorios'], ['Protected branches', 'Ramas protegidas'], ['CODEOWNERS', ''], ['NuGet Audit, lock files', 'NuGet Audit, lock files'],
        ]} />
        <Group t={t} kind="amber" href={catalog('13-runtime-and-observability')} title={['Production', 'Producción']} items={[
          ['Feature flags', ''], ['Progressive rollout', 'Despliegue progresivo'], ['Rollback', ''], ['Observability and alerts', 'Observabilidad y alertas'],
        ]} />
      </div>
    </>,
  },
  {
    id: 'next', act: 5, kind: 'slide', title: ['Your next one', 'El vuestro'], steps: 1, layout: 'center',
    content: t => <div className="statement">
      <h2 className="mid">{es(t)
        ? <>¿Cuál es vuestra próxima regla <span className="w-soft">blanda</span> que pasa a <span className="w-hard">dura</span>?</>
        : <>Which <span className="w-soft">soft</span> rule do you make <span className="w-hard">hard</span> next?</>}</h2>
      <At at={1} className="catalog-qr">
        <a href={catalog()} target="_blank" rel="noreferrer"><QrCode value={catalog()} /></a>
        <p className="catalog-link">{t('The catalogue: every guardrail, with an example', 'El catálogo: cada guardarraíl, con un ejemplo')}</p>
      </At>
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
