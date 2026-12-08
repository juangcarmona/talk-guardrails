import label from '../research/snippets/dotnet/fixtures/OrderLabel.cs.txt?raw'
import hookPolicy from '../research/snippets/hook/no-piped-verdicts.mjs?raw'
import preCommit from '../research/snippets/workflow/.husky/pre-commit?raw'
import invoiceRun from '../research/snippets/output/invoices/tamper.txt?raw'
import { At, Code, type Lang } from './components'
import type { T } from './i18n'
import type { Scene, Shot } from './scenes'
import evidenceText from '../research/snippets/output/netcoreconf/evidence.json?raw'
import rules from '../research/snippets/dotnet/AGENTS.md?raw'
import props from '../research/snippets/dotnet/Directory.Build.props?raw'
import config from '../research/snippets/dotnet/.editorconfig?raw'
import packages from '../research/snippets/dotnet/Directory.Packages.props?raw'
import controller from '../research/snippets/dotnet/fixtures/OrdersController.cs.txt?raw'
import namespaceStyle from '../research/snippets/dotnet/fixtures/OrderStyle.cs.txt?raw'
import localVersion from '../research/snippets/dotnet/fixtures/local-package-version.xml?raw'
import invoiceShortcut from '../research/snippets/dotnet/fixtures/OrderInvoicesController.cs.txt?raw'
import targets from '../research/snippets/dotnet/Directory.Build.targets?raw'
import lighthouseHandler from '../research/snippets/lighthouse-probe/Catalog/SubmitOrderHandler.cs?raw'
import archTest from '../research/snippets/dotnet/tests/Orders.ArchTests/ControllerRules.cs?raw'
import commitMsg from '../research/snippets/workflow/.husky/commit-msg?raw'
import rawColor from '../research/snippets/workflow/fixtures/OrderBadge.ts.txt?raw'
import namedColor from '../research/snippets/workflow/ui/OrderBadge.ts?raw'

type Copy = [en: string, es: string]
type Capture = { command: string; lines: string[]; exitCode: number }

const recordings: Record<string, Capture> = JSON.parse(evidenceText)
const lines = (source: string) => source.trimEnd().split(/\r?\n/)
const matching = (source: string, match: RegExp) => lines(source).filter(line => match.test(line))
const excerpt = (source: string, from: string) => {
  const block = lines(source)
  return block.slice(block.findIndex(line => line.includes(from)))
}

function practice(id: string, act: Scene['act'], title: Copy, steps: number, draw: Scene['content'], road?: Shot): Scene {
  return {
    id, act, title, steps, kind: 'slide', layout: 'full', shot: road && (() => road),
    content: t => <><h2>{t(...title)}</h2><div className="practice-stack">{draw(t)}</div></>,
  }
}

function Snippet({ file, lang, source }: { file: string; lang: Lang; source: string[] }) {
  return <Code file={file} lang={lang} lines={source} className="practice-code" />
}

function AgentLine({ t, copy }: { t: T; copy: Copy }) {
  return <p className="demo-cue agent-cue"><strong>{t('Agent', 'Agente')}</strong>{t(...copy)}</p>
}

function Output({ id, t, label, filter }: { id: string; t: T; label?: string; filter?: RegExp }) {
  const capture = recordings[id]
  const selected = capture.lines.filter(line => !filter || filter.test(line))
  return <Code file={label ?? capture.command} lang="console" className="practice-code demo-console"
    lines={[...selected.map(line => line.replace(/ \[.*\.csproj\]$/, '')), 'exit ' + capture.exitCode]}
    note={{ text: t('REAL OUTPUT · EXCERPT', 'SALIDA REAL · EXTRACTO'), real: true }} />
}

export const practiceScenes: Scene[] = [
  practice('guidance', 2, ['How does context fill up?', '¿Cómo se llena el contexto?'], 1, t => <div className="instruction-list">
    <div><b>{t('At the start', 'De inicio')}</b><span>{t('Prompts · history · loaded instructions · available tools', 'Prompts · historial · instrucciones cargadas · tools disponibles')}</span></div>
    <At at={1}><b>{t('On demand', 'Bajo demanda')}</b><span>{t('Code · ADRs · skills · specs', 'Código · ADRs · skills · specs')}</span></At>
  </div>, { form: 'paintAlone', end: 3 }),
  practice('written', 2, ['Instructions guide the agent', 'Las instrucciones guían al agente'], 2, t => <>
    <Snippet file="AGENTS.md" lang="markdown" source={[t(lines(rules)[2], 'Deja la persistencia en infraestructura.')]} />
    <At at={1}><Snippet file="OrdersController.cs" lang="csharp"
      source={matching(controller, /using Microsoft.EntityFrameworkCore|class OrdersController|FirstOrDefaultAsync/)} /></At>
    <At at={2}><Output id="written" t={t} label="dotnet build" /></At>
  </>),
  practice('as-test', 3, ['How do we test the architecture?', '¿Cómo probamos la arquitectura?'], 3, t => <>
    <At at={1}><Snippet file="ControllerRules.cs · NetArchTest" lang="csharp"
      source={excerpt(archTest, 'Assert.Empty').slice(0, -1).map(line => line.slice(8))} /></At>
    <At at={2}><Output id="arch-test" t={t} /></At>
    <At at={3}>
      <p className="demo-cue agent-cue"><strong>{t('Agent', 'Agente')}</strong>{t('I’ll move the query to infrastructure and rerun the test.', 'Moveré la consulta a infraestructura y repetiré el test.')}</p>
    </At>
  </>, { form: 'barrierScene', end: 3 }),
  practice('dotnet-kit', 3, ['How many warnings does your build have?', '¿Cuántos warnings tiene vuestra build?'], 2, t => <>
    <At at={1} className="practice-stack build-warning">
      <Snippet file="OrderLabel.cs" lang="csharp" source={matching(label, /=> label.Length/).map(line => line.trim())} />
      <Output id="nullable-warning" t={t} label={t('Soft guardrail · dotnet build', 'Guardarraíl blando · dotnet build')} />
    </At>
    <At at={2} className="practice-stack build-error">
      <Snippet file="Directory.Build.props" lang="xml" source={matching(props, /<TreatWarningsAsErrors>/).map(line => line.trim())} />
      <Output id="nullable-error" t={t} label={t('Hard guardrail · dotnet build', 'Guardarraíl duro · dotnet build')} />
    </At>
  </>),
  practice('conventions', 3, ['Which conventions can we enforce?', '¿Qué convenciones podemos forzar?'], 1, t => <>
    <At at={1} className="instruction-list">
      <div><code>Directory.Build.props</code><span>{t('Shared build settings', 'Configuración común de la build')}</span></div>
      <div><code>.editorconfig</code><span>{t('Rules and severity', 'Reglas y severidad')}</span></div>
      <div><code>Directory.Packages.props</code><span>{t('Package versions', 'Versiones de paquetes')}</span></div>
      <div><code>Directory.Build.targets</code><span>{t('Custom build steps', 'Pasos propios de la build')}</span></div>
    </At>
  </>),
  practice('editorconfig', 3, ['Shared conventions for each language', 'Convenciones compartidas por lenguaje'], 2, t => <>
    <Snippet file=".editorconfig" lang="markdown" source={[
      ...excerpt(config, '[*.css]'), '',
      ...matching(config, /^\[\*\.cs\]$|namespace_declarations|IDE0161/),
    ]} />
    <Snippet file="OrderStyle.cs" lang="csharp" source={lines(namespaceStyle).slice(0, 2)} />
    <At at={1}><Output id="namespace-style" t={t} label="dotnet build" filter={/error IDE0161/} /></At>
    <At at={2}><AgentLine t={t} copy={['I’ll declare namespace Orders.Api; at the top and remove its braces.', 'Declararé namespace Orders.Api; al principio del fichero y quitaré sus llaves.']} /></At>
  </>),
  practice('central-version', 3, ['One package version across the solution', 'Una versión de cada paquete para toda la solución'], 2, t => <>
    <Snippet file="Directory.Packages.props" lang="xml" source={matching(packages, /PackageVersion Include="xunit"/).map(line => line.trim())} />
    <Snippet file="Orders.ArchTests.csproj" lang="xml" source={lines(localVersion)} />
    <At at={1}><Output id="central-version" t={t} label="dotnet build · restore" /></At>
    <At at={2}><AgentLine t={t} copy={['I’ll remove Version from the test project. Directory.Packages.props already sets it.', 'Quitaré Version del proyecto de tests. Ya está fijada en Directory.Packages.props.']} /></At>
  </>),
  practice('module-reference', 3, ['How do we check module isolation?', '¿Cómo verificamos el aislamiento entre módulos?'], 3, t => <>
    <div className="invoice-boundary">
      <img src="/orders-billing.png" alt={t(
        'Orders.Api calls Billing.Api over HTTP. Only Billing.Api reads Billing.Infrastructure.',
        'Orders.Api consulta Billing.Api por HTTP. Solo Billing.Api accede a Billing.Infrastructure.')} />
      <At at={1} className="invoice-evidence">
        <Snippet file="Orders.Api · OrderInvoicesController.cs" lang="csharp"
          source={matching(invoiceShortcut, /using Billing.Infrastructure|InvoiceStore.ExistsForOrder/).map(line => line.trim())} />
        <At at={2}><Snippet file="Directory.Build.targets · ArchVerifyModuleReferences" lang="xml"
          source={matching(targets, /<Error Condition|Text="Module/).map(line => line.trim())} /></At>
      </At>
    </div>
    <At at={2}><Output id="msbuild" t={t} label="dotnet build" /></At>
    <At at={3}><AgentLine t={t} copy={['I’ll ask Billing.Api for the invoice status over HTTP and remove the direct dependency.', 'Consultaré la factura por HTTP en Billing.Api y quitaré la dependencia directa.']} /></At>
  </>),
  practice('sonar-in-build', 3, ['Sonar rules before the pull request', 'Las reglas de Sonar antes de la PR'], 4, t => <>
    <At at={1} until={2}><Snippet file="AGENTS.md" lang="markdown"
      source={[t(matching(rules, /Sonar/)[0], 'Aplica las reglas de Sonar acordadas para este proyecto.')]} /></At>
    <At at={2} className="practice-stack">
      <Snippet file="Directory.Packages.props" lang="xml" source={matching(packages, /SonarAnalyzer.CSharp/).map(line => line.trim())} />
      <Snippet file=".editorconfig" lang="markdown" source={matching(config, /S6966/)} />
      <Snippet file="Program.cs" lang="csharp" source={['app.Run();']} />
    </At>
    <At at={3}><Output id="sonar" t={t} label="dotnet build" filter={/error S6966/} /></At>
    <At at={4}><AgentLine t={t} copy={['I’ll replace app.Run() with await app.RunAsync() and rebuild.', 'Cambiaré app.Run() por await app.RunAsync() y volveré a compilar.']} /></At>
  </>),
  practice('in-build', 3, ['A public handler breaks the build', 'Un handler público rompe la build'], 2, t => <>
    <At at={0} until={2}><Snippet file="SubmitOrderHandler.cs · Lighthouse" lang="csharp" source={matching(lighthouseHandler, /public class SubmitOrderHandler/)} /></At>
    <At at={1} until={2}><Output id="lighthouse-handler" t={t} label="dotnet build" filter={/error LH1001/} /></At>
    <At at={2} className="practice-stack">
      <Snippet file="SubmitOrderHandler.cs" lang="csharp" source={matching(lighthouseHandler, /public class SubmitOrderHandler/).map(line => line.replace('public class', 'internal sealed class'))} />
      <Output id="lighthouse-handler-fixed" t={t} label="dotnet build" />
    </At>
  </>),
  practice('lighthouse-rehearsal', 3, ['Would we notice a disabled analyzer?', '¿Y si se desactiva el analizador?'], 2, t => <>
    <p className="demo-cue">{t('Invalid module: public handler + forbidden reference', 'Módulo de prueba: handler público + referencia prohibida')}</p>
    <At at={1} until={2}><Output id="lighthouse-rejected" t={t} label="dotnet build · Catalog.csproj" filter={/error LH100[12]/} /></At>
    <At at={2}><Output id="lighthouse-rehearsal" t={t} /></At>
  </>),
  practice('commit-ci', 4, ['Git hooks with Husky', 'Hooks de Git con Husky'], 2, t => <>
    <At at={0} until={1} className="practice-stack">
      <Snippet file=".husky/pre-commit" lang="bash" source={lines(preCommit)} />
      <Output id="commit-accepted" t={t} label="git commit · pre-commit · *.cs" filter={/\[COMPLETED\].*dotnet format/} />
    </At>
    <At at={1} className="practice-stack">
      <Snippet file=".husky/commit-msg" lang="bash" source={lines(commitMsg)} />
      <At at={1} until={2}><Output id="commit-rejected" t={t} label="git commit -m orders" /></At>
      <At at={2}><Output id="commit-accepted" t={t} label={'git commit -m "feat: add order handler"'} filter={/feat: add order handler/} /></At>
    </At>
  </>, { form: 'steelAlone', end: 3 }),
  practice('required-check', 4, ['Design tokens in CI', 'Tokens de diseño en CI'], 3, t => <>
    <p className="demo-cue">{t('Use a token for component colours', 'Usa tokens para los colores del componente')}</p>
    <At at={0} until={2}><Snippet file="OrderBadge.ts" lang="javascript" source={lines(rawColor)} /></At>
    <At at={1} until={2}><Output id="tokens-rejected" t={t} /></At>
    <At at={2} className="practice-stack">
      <Snippet file="OrderBadge.ts" lang="javascript" source={matching(namedColor, /orderBadge/)} />
      <Output id="tokens-accepted" t={t} />
    </At>
    <At at={3}><p className="demo-cue">{t('Require Guardrails to merge', 'Exigir Guardrails para integrar')}</p></At>
  </>),
  practice('hook', 5, ['Before the agent runs a command', 'Antes de que el agente ejecute el comando'], 2, t => <>
    <At at={0} until={2}><Snippet file={t('Agent request', 'Petición del agente')} lang="bash" source={['dotnet test | tail -5']} /></At>
    <At at={1} until={2} className="practice-stack">
      <Snippet file="PreToolUse · no-piped-verdicts.mjs" lang="javascript"
        source={matching(hookPolicy, /^if \(runsTests|process\.exit\(2\)|^}/)} />
      <Output id="hook-rejected" t={t} label="PreToolUse" />
    </At>
    <At at={2}><Snippet file={t('Next request · verify directly', 'Siguiente petición · verificar directamente')} lang="bash" source={['dotnet test']} /></At>
  </>, { form: 'stop', end: 'halt' }),
  practice('evidence', 5, ['Two passing tests', 'Dos tests en verde'], 2, t => <>
    <Code file="dotnet test · Billing.Tests" lang="console" className="practice-code"
      lines={matching(invoiceRun, /Passed!|exit 0/)} note={{ text: t('REAL OUTPUT · EXCERPT', 'SALIDA REAL · EXTRACTO'), real: true }} />
    <At at={1}><Snippet file="TenantA_CannotRead_TenantB_Invoice" lang="csharp" source={[
      '- Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);',
      '+ Assert.Equal(HttpStatusCode.OK, response.StatusCode);',
    ]} /></At>
    <At at={2}><p className="demo-cue">{t('Require owner approval for changes to this test', 'Exigir aprobación del equipo al cambiar este test')}</p></At>
  </>),
  practice('greenfield', 6, ['Where to start on Monday', 'Por dónde empezar el lunes'], 1, t => <div className="instruction-list">
    <div><b>{t('New repo', 'Repo nuevo')}</b><span>{t('One check from the first PR', 'Un comando desde la primera PR')}</span></div>
    <At at={1}><b>{t('Existing repo', 'Repo existente')}</b><span>{t('The review comment you keep writing', 'El comentario de review que siempre repetís')}</span></At>
  </div>),
]
