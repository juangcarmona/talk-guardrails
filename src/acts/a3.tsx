import { At, Code } from '../components'
import { Caption, Chips, Cite, Failure, G, Group, List, real } from '../kit'
import type { Scene } from '../sheet'

// Building the road. Failure 2: the agent breaks the architecture. The compiler, the build line,
// the module map and the same rule at five levels. Every console here is a real run of
// research/snippets/invoices (run.py).
export const act3: Scene[] = [
  {
    id: 'kerb', act: 3, kind: 'scene', title: ['Failure 2: it breaks the architecture', 'Fallo 2: rompe la arquitectura'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'stonesScene', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Failure n={2} t={t} what={['It breaks the architecture', 'Rompe la arquitectura']} answer={['The compiler doesn’t need persuading', 'Al compilador no hay que convencerlo']} />,
  },
  {
    id: 'build-line', act: 3, kind: 'slide', title: ['One build, many checks', 'Una build, muchas comprobaciones'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('One build, many checks', 'Una build, muchas comprobaciones')}</h2>
      <div className="stations">
        <Group t={t} title={['Write', 'Escribir']} items={[['Code style · .editorconfig', 'Estilo · .editorconfig'], ['Naming rules', 'Reglas de nombres']]} />
        <Group t={t} title={['Compile', 'Compilar']} items={[['Compiler errors', 'Errores de compilación'], ['Static typing', 'Tipado estático'], ['Nullable reference types', ''], ['Warnings as errors', 'Warnings como errores']]} />
        <Group t={t} title={['Analyse', 'Analizar']} items={[['SDK analyzers · CAxxxx', 'Analizadores del SDK · CAxxxx'], ['Custom Roslyn analyzers', 'Analizadores Roslyn propios'], ['Semantic analysis', 'Análisis semántico'], ['Banned APIs', 'APIs prohibidas'], ['Complexity · duplication', 'Complejidad · duplicación']]} />
        <Group t={t} title={['Format', 'Formato']} items={[['dotnet format ‑‑verify‑no‑changes', '']]} />
        <Group t={t} title={['Pack', 'Empaquetar']} items={[['Public API · ApiCompat', 'API pública · ApiCompat'], ['Package validation', 'Validación de paquetes']]} />
      </div>
      <p className="policy-bar">{t('Build policy for every project: Directory.Build.props and .targets', 'Política de build para todos los proyectos: Directory.Build.props y .targets')}</p>
      <At at={1}><p className="lead amber">{t('None of these is hard by itself. It is hard when its failure blocks something.', 'Ninguno es duro por sí mismo. Lo es cuando su fallo bloquea algo.')}</p></At>
    </>,
  },
  {
    id: 'build-props', act: 3, kind: 'slide', title: ['The mission’s Directory.Build.props', 'El Directory.Build.props de la misión'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('The mission’s Directory.Build.props', 'El Directory.Build.props de la misión')}</h2>
      <div className="code-pair even props-pair">
        <Code lang="xml" file={t('Directory.Build.props (excerpt)', 'Directory.Build.props (fragmento)')} className="mid" lines={[
          '<Nullable>enable</Nullable>',
          '<TreatWarningsAsErrors>true</TreatWarningsAsErrors>',
          '<EnableNETAnalyzers>true</EnableNETAnalyzers>',
          '<NuGetAudit>true</NuGetAudit>',
          '<PackageReference Include=',
          '  "Microsoft.CodeAnalysis.BannedApiAnalyzers" />',
        ]} />
        <div className="stack-mini">
          <Code lang="console" file="BannedSymbols.txt" className="mid" lines={['P:System.DateTime.UtcNow;Use TimeProvider']} />
          <Code lang="bash" file=".editorconfig" className="mid" lines={['dotnet_diagnostic.RS0030.severity = error']} />
        </div>
      </div>
      <At at={1}><p className="lead amber">{t('Each diagnostic’s severity still has to be set. Turning analyzers on doesn’t prove the code is good.', 'La severidad de cada diagnóstico hay que configurarla igual. Activar analizadores no prueba que el código sea bueno.')}</p></At>
    </>,
  },
  {
    id: 'agent-code', act: 3, kind: 'slide', title: ['Two lines the agent wrote', 'Dos líneas que escribió el agente'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Two lines the agent wrote', 'Dos líneas que escribió el agente')}</h2>
      <Code lang="csharp" file="InvoiceService.cs" className="mid" mark={[1, 2]} lines={[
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
      <At at={2}><p className="lead amber">{t('The reason after the colon is what the agent reads: write it for the agent. And', 'El motivo tras los dos puntos es lo que lee el agente: escribidlo para él. Y')} <code>invoice!.Customer!.Name</code> {t('builds.', 'compila.')}</p></At>
    </>,
  },
  {
    id: 'fence', act: 3, kind: 'scene', title: ['Architecture as code: a fence', 'Arquitectura como código: una valla'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'logsScene', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('Architecture as code', 'Arquitectura como código')]]} />,
  },
  {
    id: 'module-map', act: 3, kind: 'slide', title: ['Billing needs a price', 'Billing necesita un precio'], steps: 3, layout: 'full',
    content: t => <>
      <h2>{t('Billing needs a price', 'Billing necesita un precio')}</h2>
      <div className="modmap">
        <svg viewBox="0 0 1728 520" role="img" aria-label={t('Module dependencies', 'Dependencias entre módulos')}>
          <defs>
            <marker id="ok-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#4ec98a" /></marker>
            <marker id="no-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#f2384f" /></marker>
          </defs>
          <g className="mod billing"><rect x="20" y="150" width="440" height="220" rx="8" /><text x="44" y="196" className="mname">Billing</text>
            <text x="44" y="246" className="mpart">Features/Invoices</text><text x="44" y="288" className="mpart">CreateInvoiceHandler</text><text x="44" y="330" className="mpart">InvoiceService</text></g>
          <g className="mod contracts"><rect x="1040" y="20" width="560" height="150" rx="8" /><text x="1066" y="72" className="mname">Catalog.Contracts</text><text x="1066" y="124" className="mpart">IPriceList</text></g>
          <g className="mod impl"><rect x="1040" y="350" width="560" height="150" rx="8" /><text x="1066" y="402" className="mname">Catalog</text><text x="1066" y="454" className="mpart">PriceList · {t('its tables', 'sus tablas')}</text></g>
          <path d="M460 210 C 700 180, 820 110, 1036 96" className="edge ok" markerEnd="url(#ok-head)" />
          <text x="700" y="228" className="elabel ok">{t('allowed', 'permitida')}</text>
          <G at={1}>
            <path d="M460 320 C 700 350, 820 420, 1036 425" className="edge no" markerEnd="url(#no-head)" />
            <text x="640" y="476" className="elabel no">{t('the agent’s reference', 'la referencia del agente')}</text>
          </G>
          <G at={2}>
            <g className="catch"><rect x="520" y="300" width="520" height="58" rx="6" /><text x="542" y="340">LH1002 · MSBuild · {t('arch test', 'test de arq.')}</text></g>
          </G>
        </svg>
      </div>
      <At at={3}><Chips kind="amber" className="dense" items={[
        t('assembly boundaries', 'límites de ensamblado'), t('dependency direction', 'dirección de dependencias'), t('module isolation', 'aislamiento de módulos'), t('visibility', 'visibilidad'),
        t('handler conventions', 'convenciones de handlers'), t('architecture tests', 'tests de arquitectura'), t('semantic rules · Roslyn', 'reglas semánticas · Roslyn'), t('forbidden dependencies', 'dependencias prohibidas'),
        t('dependency cycles', 'ciclos'), t('layering', 'capas'), t('public contracts', 'contratos públicos'), t('fitness functions', 'fitness functions'),
        t('project structure', 'estructura del proyecto'), t('OpenAPI compatibility', 'compatibilidad OpenAPI'), t('event schemas', 'esquemas de eventos'), t('data ownership', 'propiedad de los datos'),
      ]} /></At>
    </>,
  },
  {
    id: 'build-console', act: 3, kind: 'slide', title: ['No analyzer: the same with MSBuild', 'Sin analizador: lo mismo con MSBuild'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('No analyzer: the same with MSBuild', 'Sin analizador: lo mismo con MSBuild')}</h2>
      <Code lang="xml" file={t('Directory.Build.targets (excerpt)', 'Directory.Build.targets (fragmento)')} className="mid" lines={[
        '<_ArchIllegalRef Include="@(ProjectReference->\'%(Filename)\')"',
        '  Condition="!…StartsWith(\'$(_ArchModule).\') And !…EndsWith(\'.Contracts\')" />',
        '<Error Condition="\'@(_ArchIllegalRef)\' != \'\'"',
        '  Text="Module \'$(_ArchModule)\' must not reference \'@(_ArchIllegalRef)\': use its Contracts" />',
      ]} />
      <At at={1}>
        <Code lang="console" file="terminal" className="mid wrap" note={real(t)} lines={[
          '$ dotnet build src/Billing.Api',
          "Directory.Build.targets(11,5): error : Module '[[Billing]]' must not reference '[[Catalog]]': use its Contracts",
          'Build FAILED.',
        ]} />
        <p className="small-note">{t('Compile-time references only: reflection or a network call go round it, here and in LH1002.', 'Solo referencias de compilación: la reflexión o una llamada de red pasan por fuera, aquí y en LH1002.')}</p>
      </At>
    </>,
  },
  {
    id: 'five-levels', act: 3, kind: 'slide', title: ['The same rule, five levels', 'La misma regla, cinco niveles'], steps: 5, layout: 'full',
    content: t => <>
      <h2>{t('CreateInvoiceHandler: one rule, five levels', 'CreateInvoiceHandler: una regla, cinco niveles')}</h2>
      <div className="levels">
        <List kind="hard" scale={['soft', 'amber', 'hard', 'hard', 'hard max']} items={[
          [t('1 · Written instruction', '1 · Instrucción escrita'), <><code>Keep CQRS handlers internal and sealed.</code> {t('The agent can ignore it. It did.', 'El agente puede ignorarla. Lo hizo.')}</>],
          [t('2 · AI review', '2 · Review con IA'), t('A separate reviewer checks the rule. It can miss it.', 'Otro revisor mira la regla. Se le puede escapar.')],
          [t('3 · Architecture test', '3 · Test de arquitectura'), <>{t('NetArchTest: handlers', 'NetArchTest: handlers')} <code>NotBePublic().And().BeSealed()</code>. {t('If it finds every handler.', 'Si encuentra todos los handlers.')}</>],
          [t('4 · Roslyn analyzer', '4 · Analizador Roslyn'), t('Lighthouse’s LH1001 rejects the handler in the build.', 'LH1001, de Lighthouse, rechaza el handler en la build.')],
          [t('5 · Protected enforcement', '5 · Enforcement protegido'), t('Required CI. The implementer can’t remove the analyzer, turn the rule off, suppress it, change the verifier or fake the result.', 'CI obligatorio. Quien implementa no puede quitar el analizador, apagar la regla, suprimirla, cambiar el verificador ni falsear el resultado.')],
        ]} />
      </div>
      <Cite>github.com/juangcarmona/lighthouse · src/dotnet/profile/guardrails.md · LH1001 {t('handlers internal and sealed', 'handlers internal y sealed')} · LH1002 {t('siblings only through Contracts', 'hermanos solo por Contracts')}</Cite>
    </>,
  },
  {
    id: 'arch-test', act: 3, kind: 'slide', title: ['Level 3, run for real', 'El nivel 3, ejecutado'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('Level 3, run for real', 'El nivel 3, ejecutado')}</h2>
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
]

