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
import sdk from '../research/snippets/dotnet/global.json?raw'
import banned from '../research/snippets/dotnet/BannedSymbols.txt?raw'
import controller from '../research/snippets/dotnet/fixtures/OrdersController.cs.txt?raw'
import nullLabel from '../research/snippets/dotnet/fixtures/OrderLabel.cs.txt?raw'
import analyzer from '../research/snippets/dotnet/src/Orders.Analyzers/HandlerAnalyzer.cs?raw'
import handler from '../research/snippets/dotnet/fixtures/SubmitOrderHandler.cs.txt?raw'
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

function kitItems(t: T): Array<{ file: string; lang: Lang; source: string[]; effect: string }> {
  return [
    { file: 'Directory.Build.props', lang: 'xml',
      source: matching(props, /<(Nullable|TreatWarningsAsErrors|AnalysisLevel|EnforceCodeStyleInBuild)>/),
      effect: t('One file sets the compiler and code style for the solution.', 'Un archivo activa nullable, avisos como error y estilo para la solución.') },
    { file: '.editorconfig', lang: 'markdown',
      source: matching(config, /namespace_declarations|IDE0161|IDE0130|IDE1006|required_prefix|interfaces_have_prefix\.severity/),
      effect: t('File-scoped namespaces, folder matching, and interface names prefixed with I.', 'Namespaces de archivo, alineados con la carpeta, e interfaces con prefijo I.') },
    { file: 'BannedSymbols.txt', lang: 'markdown', source: lines(banned),
      effect: t('Ban an API and tell the agent which one to use.', 'Prohíbe una API y dile al agente cuál usar en su lugar.') },
    { file: '.editorconfig · CQS001', lang: 'markdown',
      source: matching(config, /CQS001/),
      effect: t('A custom Roslyn analyzer checks the team’s own conventions.', 'Un analizador propio de Roslyn comprueba las convenciones del equipo.') },
    { file: 'ControllerRules.cs', lang: 'csharp', source: excerpt(archTest, 'Assert.Empty').slice(0, -1),
      effect: t('NetArchTest checks dependencies in the compiled assembly.', 'NetArchTest comprueba dependencias en el ensamblado compilado.') },
    { file: 'Directory.Packages.props · global.json', lang: 'xml',
      source: [...matching(packages, /ManagePackageVersionsCentrally|PackageVersion Include="NetArchTest/), '', ...lines(sdk)],
      effect: t('Keep package versions in one place and pin the SDK.', 'Centraliza las versiones de paquetes y fija el SDK.') },
    { file: '.husky/pre-commit · .husky/commit-msg', lang: 'bash', source: [...lines(preCommit), ...lines(commitMsg)],
      effect: t('Format staged files and require Conventional Commits.', 'Formatea los ficheros preparados y exige Conventional Commits.') },
    { file: '.github/workflows/guardrails.yml', lang: 'yaml',
      source: matching(workflow, /run: dotnet (build|test|format)/).map(line => line.trim()),
      effect: t('Run the same checks in CI and require the job for merge.', 'Ejecuta los mismos controles en CI y exige ese check para integrar.') },
  ]
}

export const practiceScenes: Scene[] = [
  practice('written', 2, ['From paint to barrier', 'De pintura a barrera'], 3, t => <>
    <Snippet file="AGENTS.md" lang="markdown" source={[
      t(lines(rules)[2], '- Deja la persistencia en infraestructura. Los controladores no deben depender de EF Core.'),
      t(lines(rules)[3], '- Declara los handlers de comandos como internal y sealed.'),
    ]} />
    <At at={1}><Snippet file="OrdersController.cs" lang="csharp"
      source={matching(controller, /using Microsoft.EntityFrameworkCore|using Orders.Infrastructure|class OrdersController|FirstOrDefaultAsync/)} /></At>
    <At at={2}><Output id="written" t={t} /></At>
    <At at={3}><StageNote label={reader(t)}>{t(
      'The build passes. A skill or an ADR can explain the rule. An executable check can detect the violation.',
      'La build pasa. Un skill o un ADR puede explicar la regla. Una comprobación ejecutable puede detectar la infracción.',
    )}</StageNote></At>
  </>, { form: 'paintAlone', end: 3 }),
  {
    id: 'confession', act: 3, kind: 'slide', layout: 'center', steps: 0,
    title: ['Don’t I know how to code?', '¿Acaso no sé programar?'],
    content: t => <div className="statement"><h2>{t('Don’t I know how to code?', '¿Acaso no sé programar?')}</h2></div>,
  },
  practice('dotnet-kit', 3, ['Rules in a .NET project', 'Normas en un proyecto .NET'], 8, t => <>
    {kitItems(t).map(({ file, lang, source, effect }, index) =>
      <At key={file} at={index} until={index < 7 ? index + 1 : undefined} className="practice-stack">
        <Snippet file={file} lang={lang} source={source} />
        <StageNote label={rule(t)}>{effect}</StageNote>
      </At>
    )}
    <At at={8} className="roundtable-pair">
      <Output id="sdk" t={t} />
      <Output id="properties" t={t} label={t('dotnet msbuild · effective properties', 'dotnet msbuild · propiedades efectivas')} />
    </At>
  </>),
  practice('warnings-as-errors', 3, ['Warnings as errors, now', 'Warnings as errors, ya'], 4, t => <>
    <StageNote label={rule(t)}>{t('Treat a possible null dereference as a build error.', 'Un posible acceso a un valor nulo debe hacer fallar la build.')}</StageNote>
    <At at={1}><Snippet file="OrderLabel.cs" lang="csharp" source={matching(nullLabel, /Length\(/)} /></At>
    <div className="roundtable-pair">
      <At at={2}><Output id="nullable-warning" t={t} label="TreatWarningsAsErrors=false" /></At>
      <At at={3}><Output id="nullable-error" t={t} label="TreatWarningsAsErrors=true" /></At>
    </div>
    <At at={4}><StageNote label={reader(t)}>{t(
      'CS8602 points to label.Length. Start one project or rule at a time. Give temporary WarningsNotAsErrors exceptions an owner and an expiry date.',
      'CS8602 señala label.Length. Empieza por proyecto o por regla. Toda excepción en WarningsNotAsErrors tiene responsable y fecha de caducidad.',
    )}</StageNote></At>
  </>),
  practice('in-build', 3, ['Our own rule, checked by Roslyn', 'Una regla nuestra, comprobada por Roslyn'], 3, t => <>
    <StageNote label={rule(t)}>{t('Command handlers must be internal and sealed.', 'Los handlers de comandos deben ser internal y sealed.')}</StageNote>
    <At at={1} className="practice-stack">
      <Snippet file="HandlerAnalyzer.cs · DiagnosticAnalyzer" lang="csharp" source={excerpt(analyzer, 'private static void Check').slice(0, -1)} />
    </At>
    <At at={1} until={2} className="roundtable-pair">
      <Snippet file="SubmitOrderHandler.cs" lang="csharp" source={matching(handler, /public sealed class/)} />
      <Snippet file=".editorconfig" lang="markdown" source={matching(config, /CQS001/)} />
    </At>
    <At at={2}><Output id="cqs001" t={t} /></At>
    <At at={3}><StageNote label={reader(t)}>{t(
      'CQS001 names the handler and the fix. MOD001–MOD005 are the same idea applied to module boundaries and conventions.',
      'CQS001 nombra el handler y la corrección. MOD001–MOD005 llevan la misma idea a las fronteras y convenciones de los módulos.',
    )}</StageNote></At>
  </>),
  practice('as-test', 3, ['An architecture test can catch it', 'Un test de arquitectura lo detecta'], 2, t => <>
    <StageNote label={rule(t)}>{t('Controllers must not depend on EF Core.', 'Los controladores no deben depender de EF Core.')}</StageNote>
    <Snippet file="ControllerRules.cs · xUnit + NetArchTest" lang="csharp" source={excerpt(archTest, 'Assert.Empty').slice(0, -1)} />
    <At at={1}><Output id="arch-test" t={t} /></At>
    <At at={2}><StageNote label={reader(t)}>{t(
      'OrdersController broke a dependency rule. Use architecture tests for boundaries, integration tests for behavior, and mutation tests for the tests themselves.',
      'OrdersController vulnera el límite. Tests de arquitectura para dependencias, de integración para comportamiento y de mutación para evaluar los propios tests.',
    )}</StageNote></At>
  </>, { form: 'barrierScene', end: 3 }),
  practice('msbuild', 3, ['MSBuild can say no too', 'MSBuild también puede decir que no'], 2, t => <>
    <StageNote label={rule(t)}>{t('Orders cannot reference Billing’s implementation.', 'Orders no puede referenciar la implementación de Billing.')}</StageNote>
    <Snippet file="Orders.Api.csproj · ProjectReference" lang="xml" source={lines(projectReference)} />
    <Snippet file="Directory.Build.targets" lang="xml" source={matching(target, /<Target Name|<Error Condition|Text="Module/)} />
    <At at={1}><Output id="msbuild" t={t} /></At>
    <At at={2}><StageNote label={reader(t)}>{t(
      'The error names both modules. Put the dependency behind a permitted contract.',
      'El error nombra los dos módulos. Usa un contrato permitido para esa dependencia.',
    )}</StageNote></At>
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
]\n