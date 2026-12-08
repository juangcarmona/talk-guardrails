import type { ReactNode } from 'react'
import { At, Code, type Lang } from './components'
import type { T } from './i18n'
import type { Scene, Shot } from './scenes'
import { catalogHref } from './catalog-link'
import evidenceText from '../research/snippets/output/netcoreconf/evidence.json?raw'
import rules from '../research/snippets/dotnet/AGENTS.md?raw'
import props from '../research/snippets/dotnet/Directory.Build.props?raw'
import config from '../research/snippets/dotnet/.editorconfig?raw'
import packages from '../research/snippets/dotnet/Directory.Packages.props?raw'
import controller from '../research/snippets/dotnet/fixtures/OrdersController.cs.txt?raw'
import program from '../research/snippets/dotnet/src/Orders.Api/Program.cs?raw'
import namespaceStyle from '../research/snippets/dotnet/fixtures/OrderStyle.cs.txt?raw'
import lighthouseSource from '../research/snippets/output/netcoreconf/lighthouse-source.json'
import lighthouseModule from '../research/snippets/lighthouse-probe/Catalog/Catalog.csproj?raw'
import lighthouseHandler from '../research/snippets/lighthouse-probe/Catalog/SubmitOrderHandler.cs?raw'
import archTest from '../research/snippets/dotnet/tests/Orders.ArchTests/ControllerRules.cs?raw'
import target from '../research/snippets/dotnet/Directory.Build.targets?raw'
import projectReference from '../research/snippets/dotnet/fixtures/forbidden-reference.xml?raw'
import preCommit from '../research/snippets/workflow/.husky/pre-commit?raw'
import commitMsg from '../research/snippets/workflow/.husky/commit-msg?raw'
import commitlint from '../research/snippets/workflow/commitlint.config.mjs?raw'
import workflow from '../research/snippets/workflow/.github/workflows/guardrails.yml?raw'
import tokenRule from '../research/snippets/workflow/guide/design-tokens.md?raw'
import rawColor from '../research/snippets/workflow/fixtures/OrderBadge.ts.txt?raw'
import namedColor from '../research/snippets/workflow/ui/OrderBadge.ts?raw'
import invalidSpec from '../research/snippets/workflow/fixtures/invalid-spec.md?raw'
import validSpec from '../research/snippets/workflow/openspec/changes/submit-order/specs/orders/spec.md?raw'
import hook from '../research/snippets/hook/no-piped-verdicts.mjs?raw'

type Copy = [en: string, es: string]
type Capture = { command: string; lines: string[]; exitCode: number }

const recordings: Record<string, Capture> = JSON.parse(evidenceText)
const lines = (source: string) => source.trimEnd().split(/\r?\n/)
const matching = (source: string, match: RegExp) => lines(source).filter(line => match.test(line))
const excerpt = (source: string, from: string) => {
  const block = lines(source)
  return block.slice(block.findIndex(line => line.includes(from)))
}
const rule = (t: T) => t('Rule', 'Regla')
const reader = (t: T) => t('What the agent reads', 'Qué lee el agente')

function practice(id: string, act: Scene['act'], title: Copy, steps: number, draw: Scene['content'], road?: Shot): Scene {
  return {
    id, act, title, steps, kind: 'slide', layout: 'full', shot: road && (() => road),
    content: t => <><h2>{t(...title)}</h2><div className="practice-stack">{draw(t)}</div></>,
  }
}

function Snippet({ file, lang, source }: { file: string; lang: Lang; source: string[] }) {
  return <Code file={file} lang={lang} lines={source} className="practice-code" />
}

function Output({ id, t, label }: { id: string; t: T; label?: string }) {
  const capture = recordings[id]
  return <Code
    file={label ?? capture.command}
    lang="console"
    className="practice-code demo-console"
    lines={[...capture.lines, 'exit ' + capture.exitCode]}
    note={{ text: t('REAL OUTPUT · EXCERPT', 'SALIDA REAL · EXTRACTO'), real: true }}
  />
}

function StageNote({ label, children }: { label: string; children: ReactNode }) {
  return <p className="practice-note"><b>{label}</b> {children}</p>
}

function EvidencePair({ ids, t }: { ids: [string, string]; t: T }) {
  return <div className="roundtable-pair"><Output id={ids[0]} t={t} /><Output id={ids[1]} t={t} /></div>
}

export const practiceScenes: Scene[] = [
  practice('written', 2, ['Can we trust AGENTS.md?', '¿Podemos fiarnos de AGENTS.md?'], 3, t => <>
    <Snippet file="AGENTS.md" lang="markdown" source={[
      t(lines(rules)[2], '- Deja la persistencia en infraestructura. Los controladores no deben depender de EF Core.'),
      t(lines(rules)[3], '- Declara los handlers de comandos como internal y sealed.'),
    ]} />
    <At at={1}><Snippet file="OrdersController.cs" lang="csharp"
      source={matching(controller, /using Microsoft.EntityFrameworkCore|using Orders.Infrastructure|class OrdersController|FirstOrDefaultAsync/)} /></At>
    <At at={2}><Output id="written" t={t} /></At>
    <At at={3}><p className="practice-question">{t('Has this happened to you?', '¿Os ha pasado?')}</p></At>
  </>, { form: 'paintAlone', end: 3 }),
  practice('dotnet-kit', 3, ['Directory.Build.props', 'Directory.Build.props'], 1, t => <>
    <StageNote label={rule(t)}>{t('Share build settings across .NET projects.', 'Comparte las normas de build entre los proyectos .NET.')}</StageNote>
    <Snippet file="Directory.Build.props" lang="xml" source={matching(props, /<\/?PropertyGroup>|<(Nullable|TreatWarningsAsErrors|AnalysisLevel|EnforceCodeStyleInBuild)>/)} />
    <At at={1} className="practice-stack">
      <Output id="properties" t={t} label={t('dotnet msbuild · effective settings', 'dotnet msbuild · configuración efectiva')} />
      <StageNote label={reader(t)}>{t('The effective values tell it which checks apply to this project.', 'Los valores efectivos le dicen qué comprobaciones aplica este proyecto.')}</StageNote>
    </At>
  </>),
  practice('editorconfig', 3, ['.editorconfig', '.editorconfig'], 1, t => <>
    <StageNote label={rule(t)}>{t('Use file-scoped namespaces that match their folder.', 'Usa namespaces de archivo y alínealos con la carpeta.')}</StageNote>
    <div className="roundtable-pair">
      <Snippet file=".editorconfig" lang="markdown" source={matching(config, /^\[\*\.cs\]|namespace_declarations|IDE0161|IDE0130/)} />
      <Snippet file="OrderStyle.cs" lang="csharp" source={lines(namespaceStyle).slice(0, 3).concat('    // …', '}')} />
    </div>
    <At at={1} className="practice-stack">
      <Output id="namespace-style" t={t} />
      <StageNote label={reader(t)}>{t('IDE0161 identifies the file and asks for a file-scoped namespace.', 'IDE0161 identifica el fichero y pide un namespace de archivo.')}</StageNote>
    </At>
  </>),
  practice('sonar-in-build', 3, ['Sonar rules in the build', 'Reglas de Sonar en la build'], 2, t => <>
    <StageNote label={rule(t)}>{t('Prefer RunAsync when starting an ASP.NET Core app.', 'Arranca la aplicación ASP.NET Core con RunAsync.')}</StageNote>
    <div className="roundtable-pair sonar-settings">
      <Snippet file="Directory.Build.props" lang="xml" source={matching(props, /TreatWarningsAsErrors/)} />
      <Snippet file="Directory.Packages.props" lang="xml" source={matching(packages, /SonarAnalyzer\.CSharp/).map(line => line.replace(' Version=', '\n  Version=')).flatMap(lines)} />
    </div>
    <At at={1}><Snippet file="Program.cs" lang="csharp" source={lines(program).slice(-3).map(line => line.replace('await app.RunAsync();', 'app.Run();'))} /></At>
    <At at={2} className="practice-stack">
      <Output id="sonar" t={t} />
      <StageNote label={reader(t)}>{t('S6966 points to Program.cs and asks for await app.RunAsync().', 'S6966 señala Program.cs y pide await app.RunAsync().')}</StageNote>
      <p className="practice-note"><code>.editorconfig</code> · <code>dotnet_diagnostic.S6966.severity</code> · <code>error</code> / <code>none</code></p>
    </At>
  </>),
  practice('in-build', 3, ['The rule, in the compiler', 'La regla, en el compilador'], 1, t => <>
    <StageNote label="Lighthouse">{t('Modules depend on each other’s Contracts assemblies.', 'Los módulos dependen de los ensamblados Contracts de otros módulos.')}</StageNote>
    <div className="roundtable-pair lighthouse-code">
      <Code file="BackendContractAnalyzer.cs · LH1002" lang="csharp" className="practice-code" mark={[1, 3, 10]} lines={[
        lighthouseSource.descriptor[0], '// …', lighthouseSource.descriptor[2], '',
        ...lighthouseSource.checkDependencies.slice(0, 3),
        ...lighthouseSource.checkDependencies.slice(5, 9).map(line => line.slice(8)),
        '}',
      ]} />
      <div className="practice-stack">
        <Snippet file="Catalog.csproj" lang="xml" source={['<PropertyGroup>', ...matching(lighthouseModule, /<(AssemblyName|LighthouseModule)>/), '</PropertyGroup>', '<ItemGroup>', ...matching(lighthouseModule, /Billing\.csproj/), '  <!-- … -->', '</ItemGroup>']} />
        <Snippet file="SubmitOrderHandler.cs" lang="csharp" source={matching(lighthouseHandler, /public class SubmitOrderHandler/)} />
      </div>
    </div>
    <At at={1} className="practice-stack">
      <Output id="lighthouse-rejected" t={t} />
      <StageNote label={reader(t)}>{t('LH1002 points to Billing.Contracts. LH1001 asks for an internal sealed handler.', 'LH1002 pide usar Billing.Contracts. LH1001 pide declarar el handler internal sealed.')}</StageNote>
    </At>
  </>),
  practice('lighthouse-rehearsal', 3, ['Who checks the barrier?', '¿Quién vigila la barrera?'], 1, t => <>
    <StageNote label={rule(t)}>{t('CI builds a deliberately invalid module and checks for both diagnostic IDs.', 'CI compila un módulo que incumple las reglas y comprueba los dos diagnósticos.')}</StageNote>
    <Snippet file="verify-dotnet.mjs" lang="javascript" source={lighthouseSource.rehearsal} />
    <At at={1} className="practice-stack">
      <Output id="lighthouse-rehearsal" t={t} />
      <StageNote label={reader(t)}>{t('A zero exit code or a missing diagnostic fails the verifier.', 'Si la build pasa o falta un diagnóstico, el verificador falla.')}</StageNote>
    </At>
  </>),
  practice('as-test', 3, ['Architecture test', 'Test de arquitectura'], 1, t => <>
    <StageNote label={rule(t)}>{t('Controllers must not depend on EF Core.', 'Los controladores no deben depender de EF Core.')}</StageNote>
    <Snippet file="ControllerRules.cs · xUnit + NetArchTest" lang="csharp"
      source={excerpt(archTest, 'Assert.Empty').slice(0, -1).map(line => line.slice(8))} />
    <At at={1} className="practice-stack">
      <Output id="arch-test" t={t} />
      <StageNote label={t('Why it matters', 'Por qué hace falta')}>{t(
        'The controller compiles. The test finds the dependency in the assembly.',
        'El controlador compila. El test encuentra la dependencia en el ensamblado.',
      )}</StageNote>
    </At>
  </>, { form: 'barrierScene', end: 3 }),
  practice('msbuild', 3, ['MSBuild and project references', 'MSBuild y las referencias entre proyectos'], 1, t => <>
    <StageNote label={rule(t)}>{t('Orders cannot add a project reference to Billing.Infrastructure.', 'Orders no puede añadir una referencia de proyecto a Billing.Infrastructure.')}</StageNote>
    <Snippet file="Orders.Api.csproj" lang="xml" source={lines(projectReference)} />
    <Snippet file="Directory.Build.targets" lang="xml" source={[
      ...matching(target, /<Target Name/).map(line => line.trimStart()),
      '  <!-- … -->',
      ...matching(target, /<Error Condition|Text="Module/).map(line => line.slice(2)),
      '</Target>',
    ]} />
    <At at={1} className="practice-stack">
      <Output id="msbuild" t={t} />
      <StageNote label={t('Why it matters', 'Por qué hace falta')}>{t(
        'Even an unused reference couples the projects. MSBuild rejects it during the build.',
        'Una referencia sin usar también acopla los proyectos. MSBuild la rechaza al compilar.',
      )}</StageNote>
    </At>
  </>),
  practice('commit-ci', 4, ['A rejected commit', 'Un commit rechazado'], 3, t => <>
    <StageNote label={rule(t)}>Conventional Commits</StageNote>
    <At at={1} className="roundtable-pair">
      <Snippet file=".husky/pre-commit" lang="bash" source={lines(preCommit)} />
      <Snippet file=".husky/commit-msg · commitlint.config.mjs" lang="bash" source={[...lines(commitMsg), ...lines(commitlint)]} />
    </At>
    <At at={2} className="roundtable-pair">
      <Output id="commit-rejected" t={t} label="git commit -m orders" />
      <Output id="commit-accepted" t={t} label={'git commit -m "feat: add order handler"'} />
    </At>
    <At at={3}><StageNote label={reader(t)}>{t(
      'The hook points to the missing type and subject. CI runs commitlint against the PR’s commits too.',
      'El hook indica que faltan el tipo y el asunto. CI ejecuta commitlint también sobre los commits del PR.',
    )}</StageNote></At>
  </>, { form: 'steelAlone', end: 3 }),
  practice('required-check', 4, ['From a document to a required check', 'Del documento al check obligatorio'], 4, t => <>
    <At at={0} until={2} className="practice-stack">
      <StageNote label={rule(t)}>{t(lines(tokenRule)[0], 'Usa tokens de diseño. Los colores literales se definen en los ficheros de tokens.')}</StageNote>
      <div className="roundtable-pair">
        <Snippet file="OrderBadge.ts" lang="javascript" source={lines(rawColor)} />
        <Snippet file={t('OrderBadge.ts · correction', 'OrderBadge.ts · corrección')} lang="javascript" source={lines(namedColor)} />
      </div>
    </At>
    <At at={1} until={2} className="practice-stack">
      <EvidencePair ids={['tokens-rejected', 'tokens-accepted']} t={t} />
      <StageNote label={reader(t)}>{t('The output names the file, line and token rule. The skill and CI run the same script.', 'La salida indica fichero, línea y regla. El skill y CI ejecutan el mismo script.')}</StageNote>
    </At>
    <At at={2} until={4} className="practice-stack">
      <StageNote label={rule(t)}>{t('Every new requirement in this delta must have a scenario.', 'Cada requisito nuevo del cambio debe tener un escenario.')}</StageNote>
      <div className="roundtable-pair">
        <Snippet file="spec.md" lang="markdown" source={lines(invalidSpec)} />
        <Snippet file={t('spec.md · correction', 'spec.md · corrección')} lang="markdown" source={excerpt(validSpec, '#### Scenario')} />
      </div>
    </At>
    <At at={3} until={4} className="practice-stack">
      <EvidencePair ids={['spec-rejected', 'spec-accepted']} t={t} />
      <Output id="spec-details" t={t} label="openspec validate submit-order --type change" />
      <StageNote label={reader(t)}>{t('OpenSpec points to the missing scenario. Tests still verify the application’s behavior.', 'OpenSpec señala el escenario que falta. Los tests comprueban el comportamiento del programa.')}</StageNote>
    </At>
    <At at={4} className="practice-stack">
      <Snippet file=".github/workflows/guardrails.yml" lang="yaml"
        source={matching(workflow, /run: node scripts\/check-tokens|run: npx --no-install openspec/).map(line => line.trim())} />
      <div className="roundtable-pair">
        <Output id="tokens-rejected" t={t} label="node scripts/check-tokens.mjs ui" />
        <Output id="spec-rejected" t={t} label="openspec validate --changes --no-interactive" />
      </div>
      <StageNote label={t('Before the check', 'Antes del check')}>{t(
        'The token script began as a document. The analyzers began as .editorconfig conventions. Require the Guardrails job for merge.',
        'El script de tokens fue primero un documento. Los analizadores fueron primero convenciones del .editorconfig. Exige el check Guardrails para integrar.',
      )}</StageNote>
    </At>
  </>),
  practice('hook', 5, ['A hook can refuse a tool call', 'Un hook puede rechazar una llamada'], 2, t => <>
    <StageNote label={rule(t)}>{t('Preserve the test runner’s exit status.', 'Conserva el código de salida del test runner.')}</StageNote>
    <Snippet file="PreToolUse · no-piped-verdicts.mjs" lang="javascript" source={excerpt(hook, 'const runsTests')} />
    <At at={1}><Output id="hook-rejected" t={t} label="PreToolUse · dotnet test | tail -5" /></At>
    <At at={2}><StageNote label={reader(t)}>{t(
      'Run the actual verification in a trusted process and capture its exit status directly.',
      'Ejecuta la verificación en un proceso de confianza y recoge directamente su código de salida.',
    )}</StageNote></At>
  </>, { form: 'stop', end: 'halt' }),
  practice('evidence', 5, ['Who can do what?', '¿Quién puede hacer qué?'], 0, t => <>
    <dl className="practice-review">
      <div><dt>{t('Who can act?', '¿Quién puede actuar?')}</dt><dd>{t('Scope tools, credentials and network. Approve irreversible steps.', 'Limita herramientas, credenciales y red. Autoriza los pasos irreversibles.')}</dd></div>
      <div><dt>{t('Who verifies the commit?', '¿Quién verifica el commit?')}</dt><dd>{t('A trusted runner checks the exact candidate and protects the workflow and tests.', 'Un runner de confianza comprueba el commit exacto y protege el workflow y los tests.')}</dd></div>
      <div><dt>{t('What can ship?', '¿Qué puede desplegarse?')}</dt><dd>{t('Deploy the verified artifact and set conditions for rollout and rollback.', 'Despliega el artefacto verificado con condiciones de avance y rollback.')}</dd></div>
    </dl>
    <p className="roundtable-note"><a href={catalogHref(t)}>{t('Examples and limits in the catalog', 'Ejemplos y límites en el catálogo')}</a></p>
  </>),
]
