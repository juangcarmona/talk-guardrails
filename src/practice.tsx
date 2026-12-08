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
import program from '../research/snippets/dotnet/src/Orders.Api/Program.cs?raw'
import namespaceStyle from '../research/snippets/dotnet/fixtures/OrderStyle.cs.txt?raw'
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

function Output({ id, t, label, filter }: { id: string; t: T; label?: string; filter?: RegExp }) {
  const capture = recordings[id]
  const selected = capture.lines.filter(line => !filter || filter.test(line))
  return <Code file={label ?? capture.command} lang="console" className="practice-code demo-console"
    lines={[...selected.map(line => line.replace(/ \[.*\.csproj\]$/, '')), 'exit ' + capture.exitCode]}
    note={{ text: t('REAL OUTPUT · EXCERPT', 'SALIDA REAL · EXTRACTO'), real: true }} />
}

export const practiceScenes: Scene[] = [
  practice('guidance', 2, ['How does context fill up?', '¿Cómo se llena el contexto?'], 3, t => <div className="instruction-list">
    <div><b>{t('At the start of a turn', 'Al empezar el turno')}</b><span>{t('System prompt · user prompt · available history', 'System prompt · prompt del usuario · historial disponible')}</span></div>
    <At at={1}><b>{t('What the harness adds', 'Qué añade el arnés')}</b><span>{t('Applicable repo instructions · enabled tool descriptions', 'Instrucciones aplicables del repo · descripción de las tools habilitadas')}</span></At>
    <At at={2}><b>{t('“Read issue #42”', '«Lee la issue #42»')}</b><span>{t('The agent calls the issue tracker', 'El agente consulta el gestor de issues')}</span></At>
    <At at={3}><b>{t('Tool result', 'Resultado de la tool')}</b><span>{t('“Reject empty orders” joins the context', '«Rechazar pedidos vacíos» entra en el contexto')}</span></At>
  </div>, { form: 'paintAlone', end: 3 }),
  practice('written', 2, ['Keep EF Core out of controllers', 'EF Core fuera del controlador'], 2, t => <>
    <Snippet file="AGENTS.md" lang="markdown" source={[t(lines(rules)[2], 'Deja la persistencia en infraestructura.')]} />
    <At at={1}><Snippet file="OrdersController.cs" lang="csharp"
      source={matching(controller, /using Microsoft.EntityFrameworkCore|class OrdersController|FirstOrDefaultAsync/)} /></At>
    <At at={2}><Output id="written" t={t} label="dotnet build" /></At>
  </>),
  practice('as-test', 3, ['Which controller uses EF Core?', '¿Qué controlador usa EF Core?'], 2, t => <>
    <Snippet file="ControllerRules.cs · NetArchTest" lang="csharp"
      source={excerpt(archTest, 'Assert.Empty').slice(0, -1).map(line => line.slice(8))} />
    <At at={1} until={2}><Output id="arch-test" t={t} label="dotnet test" /></At>
    <At at={2}><Output id="corrected-test" t={t} label={t('dotnet test · after removing the dependency', 'dotnet test · sin la dependencia')} /></At>
  </>, { form: 'barrierScene', end: 3 }),
  practice('dotnet-kit', 3, ['One warning, two builds', 'Un warning, dos builds'], 2, t => <>
    <Snippet file="OrderLabel.cs" lang="csharp" source={matching(label, /=> label.Length/).map(line => line.trim())} />
    <At at={1} until={2}><Output id="nullable-warning" t={t} label="TreatWarningsAsErrors=false" /></At>
    <At at={2} className="practice-stack">
      <Snippet file="Directory.Build.props" lang="xml" source={matching(props, /<TreatWarningsAsErrors>/).map(line => line.trim())} />
      <Output id="nullable-error" t={t} label="dotnet build" />
    </At>
  </>),
  practice('editorconfig', 3, ['Which rules should stop the build?', '¿Qué reglas paran la build?'], 2, t => <>
    <Snippet file=".editorconfig" lang="markdown" source={matching(config, /namespace_declarations|IDE0161/)} />
    <At at={0} until={2}><Snippet file="OrderStyle.cs" lang="csharp" source={lines(namespaceStyle).slice(0, 2)} /></At>
    <At at={1} until={2}><Output id="namespace-style" t={t} label="dotnet build" filter={/error IDE0161/} /></At>
    <At at={2}><Snippet file="OrderStyle.cs" lang="csharp" source={['namespace Orders.Api;']} /></At>
  </>),
  practice('sonar-in-build', 3, ['Sonar in the build', 'Sonar en la build'], 2, t => <>
    <Snippet file="Directory.Packages.props" lang="xml" source={matching(packages, /SonarAnalyzer.CSharp/).map(line => line.trim())} />
    <At at={0} until={2}><Snippet file="Program.cs" lang="csharp" source={['app.Run();']} /></At>
    <At at={1} until={2}><Output id="sonar" t={t} label="dotnet build" filter={/error S6966/} /></At>
    <At at={2}><Snippet file="Program.cs" lang="csharp" source={matching(program, /await app.RunAsync/)} /></At>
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
