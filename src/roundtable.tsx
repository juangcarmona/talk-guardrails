import type { ReactNode } from 'react'
import { At, Code, Plate } from './components'
import type { T } from './i18n'
import type { Scene, Shot } from './scenes'

type Copy = [en: string, es: string]
type Row = [label: ReactNode, detail: ReactNode, effect: ReactNode]

function slide(id: string, act: Scene['act'], title: Copy, content: Scene['content'], steps = 0, road?: Shot): Scene {
  return {
    id, act, title, steps, kind: 'slide', layout: 'full', shot: road && (() => road),
    content: t => <><h2>{t(...title)}</h2>{content(t)}</>,
  }
}

function Table({ headers, rows }: { headers: [ReactNode, ReactNode, ReactNode]; rows: Row[] }) {
  return <table className="roundtable-table">
    <thead><tr>{headers.map((header, i) => <th key={i} scope="col">{header}</th>)}</tr></thead>
    <tbody>{rows.map(([label, detail, effect], i) => <tr key={i}>
      <th scope="row">{label}</th><td>{detail}</td><td>{effect}</td>
    </tr>)}</tbody>
  </table>
}

function Flow({ nodes }: { nodes: Array<[label: ReactNode, text: ReactNode]> }) {
  return <ol className="roundtable-flow">{nodes.map(([label, text], i) =>
    <li key={i}><b>{label}</b><span>{text}</span></li>
  )}</ol>
}

const real = (t: T) => ({ text: t('REAL OUTPUT · EXCERPT', 'SALIDA REAL · EXTRACTO'), real: true })
const illustrative = (t: T) => ({ text: t('ILLUSTRATIVE', 'ILUSTRATIVO') })

const curveShots: Shot[] = [
  { form: 'bareBend', traffic: [{ at: 1, outcome: 'crash', bend: 'approach' }], end: 'crash' },
  { form: 'blackSpot', traffic: [{ at: 1, outcome: 'crash', bend: 'replay' }], end: 'crash' },
  { form: 'steelBend', traffic: [{ at: 1, outcome: 'scrape', bend: 'replay' }], end: 'pass' },
]

export const roundtable: Scene[] = [
  {
    id: 'three-roads', act: 1, kind: 'scene', layout: 'caption', steps: 2,
    title: ['Same bend, three ways through', 'La misma curva, tres veces'],
    shot: step => curveShots[step],
    content: t => <>
      <At at={0} until={1} className="caption amber"><p>{t('Driving without guardrails', 'Sin guardarraíles')}</p></At>
      <At at={1} until={2} className="caption soft"><p>{t('Paint shows the way. We can cross it.', 'La pintura indica por dónde ir. Podemos cruzarla.')}</p></At>
      <At at={2} className="caption hard"><p>{t('Steel keeps us on the road.', 'El acero nos mantiene en la carretera.')}</p></At>
    </>,
  },
  {
    id: 'definition', act: 1, kind: 'slide', layout: 'center', steps: 0,
    title: ['What are guardrails?', '¿Qué son los guardarraíles?'],
    content: t => <div className="statement roundtable-statement">
      <p className="eyebrow">{t('What are guardrails?', '¿Qué son los guardarraíles?')}</p>
      <h2 className="mid">{t(
        'Guardrails are constraints that keep changes within acceptable boundaries.',
        'Los guardarraíles son restricciones que mantienen los cambios dentro de límites aceptables.',
      )}</h2>
      <p className="lead">{t(
        'They can guide behavior or mechanically block violations.',
        'Pueden orientar el comportamiento o bloquear automáticamente las infracciones.',
      )}</p>
    </div>,
  },
  slide('two-kinds', 1, ['Soft and hard guardrails', 'Guardarraíles blandos y duros'], t => <>
    <div className="roundtable-pair">
      <div className="kind-card soft">
        <Plate kind="soft">{t('Soft', 'Blando')}</Plate>
        <b>{t('Shows the way', 'Indica por dónde ir')}</b>
        <span>{t('The agent can still take a different path.', 'El agente aún puede tomar otro camino.')}</span>
      </div>
      <div className="kind-card hard">
        <Plate kind="hard">{t('Hard', 'Duro')}</Plate>
        <b>{t('Keeps you within bounds', 'Te mantiene dentro del límite')}</b>
        <span>{t('The environment refuses the action or the result.', 'El entorno rechaza la acción o el resultado.')}</span>
      </div>
    </div>
    <At at={1}><p className="roundtable-note">{t(
      'A warning and an error can come from exactly the same rule.',
      'Un aviso y un error pueden salir de exactamente la misma regla.',
    )}</p></At>
  </>, 1),
  slide('axes', 1, ['How do we decide? What happens next?', '¿Cómo se decide? ¿Qué pasa después?'], t => <>
    <table className="axes-matrix">
      <thead>
        <tr>
          <th scope="col">{t('Evaluation', 'Evaluación')}</th>
          <th scope="col" className="soft">{t('Soft · advises', 'Blando · orienta')}</th>
          <th scope="col" className="hard">{t('Hard · blocks', 'Duro · bloquea')}</th>
        </tr>
      </thead>
      <tbody>
        <At at={1} as="tr">
          <th scope="row">{t('Non-deterministic', 'No determinista')}</th>
          <td>{t('The model suggests a change', 'El modelo sugiere un cambio')}</td>
          <td>{t('The workflow stops if the model asks', 'El workflow se detiene si el modelo lo pide')}</td>
        </At>
        <At at={2} as="tr">
          <th scope="row">{t('Human', 'Humana')}</th>
          <td>{t('A reviewer suggests a change', 'Un revisor sugiere un cambio')}</td>
          <td>{t('Merge requires approval', 'El merge exige aprobación')}</td>
        </At>
        <At at={3} as="tr">
          <th scope="row">{t('Deterministic', 'Determinista')}</th>
          <td>{t('Roslyn warning', 'Aviso de Roslyn')}</td>
          <td>{t('Roslyn error fails a required build', 'Error de Roslyn en un build obligatorio')}</td>
        </At>
      </tbody>
    </table>
    <At at={4}><p className="roundtable-note axes-verdict">{t(
      'How you decide and whether you block are separate choices.',
      'Cómo se decide y si se bloquea son dos decisiones distintas.',
    )}</p></At>
  </>, 4),
  slide('guidance', 2, ['What the agent reads', 'Lo que lee el agente'], t => <>
    <Table headers={[t('Where', 'Dónde'), t('What you put there', 'Qué escribes ahí'), t('Example', 'Ejemplo')]} rows={[
      [<code>AGENTS.md</code>, t('Repository rules and local instructions', 'Reglas del repo e instrucciones por ámbito'), t('Controllers cannot depend on EF Core', 'Los controladores no pueden depender de EF Core')],
      [t('Skill', 'Skill'), t('Reusable procedure and examples', 'Procedimiento reutilizable y ejemplos'), t('Use design tokens when changing a component', 'Usa tokens de diseño al cambiar un componente')],
      [t('ADR and reference module', 'ADR y módulo de referencia'), t('Rationale and a working pattern', 'Motivo de una decisión y un patrón que funciona'), t('Call a neighbouring module through its contracts', 'Accede al módulo vecino por sus contratos')],
      [t('Specification', 'Especificación'), t('Product rules and acceptance criteria', 'Reglas de producto y criterios de aceptación'), t('An order can only be cancelled before it ships', 'Un pedido solo se puede cancelar antes del envío')],
    ]} />
    <At at={1}><p className="roundtable-note">OpenSpec · {t('product knowledge as code · scoped context · reusable templates', 'producto como código · contexto por ámbito · plantillas reutilizables')}</p></At>
  </>, 1, { form: 'paintAlone', end: 3 }),
  slide('written', 2, ['The rule was written down', 'La regla estaba escrita'], t => <>
    <div className="roundtable-pair">
      <Code lang="markdown" file="AGENTS.md" note={illustrative(t)} className="roundtable-code" lines={[
        t('Controllers must not depend on EF Core.', 'Los controladores no deben depender de EF Core.'),
        t('Keep persistence in infrastructure.', 'Deja la persistencia en infraestructura.'),
      ]} />
      <At at={1}>
        <Code lang="csharp" file="OrdersController.cs" className="roundtable-code" mark={[1, 4]} lines={[
          'using Microsoft.EntityFrameworkCore;',
          'using Orders.Infrastructure;',
          '',
          'public class OrdersController(OrdersDbContext _db)',
          '    : ControllerBase',
        ]} />
      </At>
    </div>
    <At at={2}><p className="roundtable-note">{t(
      'This code can compile. Where should the architecture rule be checked?',
      'Este código puede compilar. ¿Dónde debería comprobarse la regla de arquitectura?',
    )}</p></At>
  </>, 2),
  {
    id: 'soft-to-hard', act: 2, kind: 'slide', layout: 'center', steps: 0,
    title: ['Some soft guardrails deserve to become hard', 'Algunos guardarraíles blandos merecen convertirse en duros'],
    content: t => <div className="statement roundtable-statement">
      <h2 className="mid">{t(
        'Some soft guardrails deserve to become hard',
        'Algunos guardarraíles blandos merecen convertirse en duros',
      )}</h2>
      <p className="lead">{t(
        'When a rule matters enough, make it executable.',
        'Cuando una regla importe lo suficiente, hazla ejecutable.',
      )}</p>
      <p className="lead">{t(
        'And when agents execute the work, guard the verdicts as well as the code.',
        'Y cuando los agentes hagan el trabajo, protege los veredictos igual que proteges el código.',
      )}</p>
    </div>,
  },
  slide('as-test', 3, ['An architecture test can catch it', 'Un test de arquitectura lo detecta'], t => <>
    <Code lang="csharp" file="ControllerRules.cs · xUnit + NetArchTest" className="roundtable-code" mark={[2, 3]} lines={[
      'Assert.Empty(Types.InAssembly(typeof(OrdersController).Assembly)',
      '    .That().ResideInNamespace("Orders.Api.Controllers")',
      '    .ShouldNot().HaveDependencyOn("Microsoft.EntityFrameworkCore")',
      '    .GetResult().FailingTypeNames ?? []);',
    ]} />
    <At at={1}>
      <Code lang="console" file="dotnet test" note={real(t)} className="roundtable-code" lines={[
        'Assert.Empty() Failure: Collection was not empty',
        'Collection: ["Orders.Api.Controllers.OrdersController"]',
      ]} />
    </At>
    <At at={2}><p className="roundtable-note">{t(
      'It blocks the merge when passing the test is required.',
      'Bloquea el merge cuando pasar el test es obligatorio.',
    )}</p></At>
  </>, 2, { form: 'barrierScene', end: 3 }),
  slide('in-build', 3, ['Roslyn: from warning to error', 'Roslyn: de aviso a error'], t => <>
    <div className="roundtable-pair">
      <Code lang="markdown" file="BannedSymbols.txt" className="roundtable-code" lines={[
        'P:System.DateTime.Now;Use TimeProvider',
      ]} />
      <div>
        <At at={0} until={1}>
          <Code lang="markdown" file=".editorconfig" note={illustrative(t)} className="roundtable-code" lines={[
            'dotnet_diagnostic.RS0030.severity = warning',
          ]} />
        </At>
        <At at={1}>
          <Code lang="markdown" file=".editorconfig" className="roundtable-code" mark={[1]} lines={[
            'dotnet_diagnostic.RS0030.severity = error',
          ]} />
        </At>
      </div>
    </div>
    <At at={1}><Code lang="console" file="dotnet build" note={real(t)} className="roundtable-code" lines={[
      "error RS0030: The symbol 'DateTime.Now' is banned in this project: Use TimeProvider",
      'Build FAILED.',
    ]} /></At>
    <At at={2}><p className="roundtable-note"><code>CA1848</code> · <code>CS8602</code> · <code>TreatWarningsAsErrors</code> · <code>DiagnosticAnalyzer</code></p></At>
  </>, 2),
  slide('msbuild', 3, ['Enforce the project boundary in MSBuild', 'MSBuild puede imponer el límite entre proyectos'], t => <>
    <Code lang="xml" file="Orders.Api.csproj · ProjectReference" note={illustrative(t)} className="roundtable-code" lines={[
      '<ProjectReference Include="../Billing.Infrastructure/Billing.Infrastructure.csproj" />',
    ]} />
    <At at={1}><Code lang="console" file="Directory.Build.targets · dotnet build" note={real(t)} className="roundtable-code" lines={[
      "error : Module 'Orders' must not reference 'Billing.Infrastructure'",
      'Build FAILED.',
    ]} /></At>
    <At at={2}><p className="roundtable-note">{t(
      'Build checks project references. Architecture tests check dependencies in the compiled code.',
      'El build comprueba referencias entre proyectos. Los tests de arquitectura comprueban dependencias del código compilado.',
    )}</p></At>
  </>, 2),
  slide('checks', 3, ['What can each check detect?', '¿Qué puede detectar cada comprobación?'], t =>
    <Table headers={[t('Rule', 'Regla'), t('Where I check it', 'Dónde la compruebo'), t('Tools', 'Herramientas')]} rows={[
      [t('Forbidden symbol or nullable dereference', 'Símbolo prohibido o acceso a un valor nulo'), t('Compile the affected project', 'Compilar el proyecto afectado'), 'Roslyn · BannedApiAnalyzers'],
      [t('Module or layer boundary', 'Límite entre módulos o capas'), t('Project graph or compiled dependencies', 'Grafo de proyectos o dependencias compiladas'), 'MSBuild · NetArchTest · ArchUnitNET'],
      [t('Cannot cancel an order after shipping', 'Un pedido enviado no se puede cancelar'), t('Domain rule and integration with persistence', 'Regla de dominio e integración con persistencia'), 'xUnit · Testcontainers'],
      [t('The tests catch a change to the rule', 'Los tests detectan un cambio en la regla'), t('Run the suite against mutations', 'Ejecutar la suite contra mutaciones'), 'Stryker.NET'],
    ]} />,
  ),
  slide('commit-ci', 4, ['From the commit to the merge', 'Del commit al merge'], t => <>
    <Flow nodes={[
      ['Commit', t('Husky · commitlint · dotnet format', 'Husky · commitlint · dotnet format')],
      ['CI', t('Build · xUnit · OpenSpec · token validation', 'Build · xUnit · OpenSpec · validación de tokens')],
      ['Merge', t('Required checks and owners’ approval where needed', 'Checks obligatorios y aprobación de responsables donde haga falta')],
    ]} />
    <At at={1}><p className="roundtable-note">{t(
      'The design token rule went from a document to a script. A required check makes its result count.',
      'La regla de tokens de diseño pasó de un documento a un script. Un check obligatorio hace que cuente su resultado.',
    )}</p></At>
    <At at={2}><Code lang="bash" file="Token validation · CI" note={illustrative(t)} className="roundtable-code" lines={[
      'node research/snippets/more/tokens/check-tokens.mjs',
      t('# Non-zero exit → failed check → merge blocked if required', '# Salida distinta de cero → check fallido → merge bloqueado si es obligatorio'),
    ]} /></At>
  </>, 2, { form: 'steelAlone', end: 3 }),
  slide('delivery', 4, ['From dependency to production', 'De la dependencia a producción'], t => <>
    <Flow nodes={[
      [t('Restore', 'Restore'), t('Locked restore · NuGet Audit · package policy', 'Restore bloqueado · NuGet Audit · política de paquetes')],
      [t('Artifact', 'Artefacto'), t('SBOM · provenance · signature', 'SBOM · procedencia · firma')],
      [t('Deploy', 'Despliegue'), t('Verify the artifact and require release approval if needed', 'Verificar el artefacto y exigir aprobación si procede')],
      [t('Runtime', 'Ejecución'), t('OpenTelemetry · alerts · canary · rollback', 'OpenTelemetry · alertas · canary · rollback')],
    ]} />
    <At at={1}><p className="roundtable-note">{t(
      'A report tells you something. The delivery policy decides whether the artifact goes through.',
      'Un informe te da información. La política de entrega decide si el artefacto pasa.',
    )}</p></At>
  </>, 1),
  slide('hook', 5, ['A hook can refuse a tool call', 'Un hook puede rechazar una llamada'], t => <>
    <Flow nodes={[
      [t('Tool request', 'Petición de herramienta'), t('The agent asks to run a command', 'El agente pide ejecutar un comando')],
      ['PreToolUse', t('The host invokes the configured hook', 'El host ejecuta el hook configurado')],
      [t('Decision', 'Decisión'), t('Allow, deny, or ask for approval, depending on the host', 'Permitir, rechazar o pedir aprobación, según el host')],
    ]} />
    <At at={1}><Code lang="console" file="no-piped-verdicts.mjs · PreToolUse" note={real(t)} className="roundtable-code" lines={[
      '$ dotnet test | tail -5',
      'The exit code comes from tail, not from the tests. Use set -o pipefail.',
      'exit 2',
    ]} /></At>
    <At at={2}><p className="roundtable-note">{t(
      'Run the actual verification in a trusted process and capture its exit status directly.',
      'Ejecuta la verificación en un proceso de confianza y recoge directamente su código de salida.',
    )}</p></At>
  </>, 2, { form: 'stop', end: 'halt' }),
  slide('authority', 5, ['Where does the agent’s permission end?', '¿Dónde acaba el permiso del agente?'], t =>
    <Table headers={[t('Boundary', 'Límite'), t('What it controls', 'Qué controla'), t('Example', 'Ejemplo')]} rows={[
      [t('Harness', 'Harness'), t('Tools, workspace and network', 'Herramientas, espacio de trabajo y red'), t('Sandbox with scoped writes and outbound access', 'Sandbox con escritura y salida a red acotadas')],
      [t('Identity and service', 'Identidad y servicio'), t('The operation the service will accept', 'La operación que aceptará el servicio'), t('Scoped credentials and protected branches', 'Credenciales acotadas y ramas protegidas')],
      [t('Approval and budget', 'Aprobación y presupuesto'), t('Who can approve and how far the agent can go', 'Quién puede autorizar y hasta dónde llega el agente'), t('Approve merge separately. Cap retries and elapsed time.', 'Autoriza el merge por separado. Limita reintentos y tiempo.')],
    ]} />,
  ),
  slide('evidence', 5, ['The agent stops. Can this change ship?', 'El agente se detiene. ¿Puede entrar el cambio?'], t => <>
    <div className="roundtable-pair">
      <section className="roundtable-panel">
        <h3>Stop hook</h3>
        <p>{t('A failing test can ask the agent to keep working. A retry limit lets the run end in failure.', 'Un test fallido puede pedir al agente que siga trabajando. Un límite de reintentos permite terminar en fallo.')}</p>
      </section>
      <At at={1}><section className="roundtable-panel">
        <h3>{t('Acceptance', 'Aceptación')}</h3>
        <p>{t('A trusted runner verifies the exact commit. Required checks decide whether it can merge.', 'Un runner de confianza verifica el commit exacto. Los checks obligatorios deciden si se puede integrar.')}</p>
      </section></At>
    </div>
    <At at={2}><p className="roundtable-note">{t(
      'Protect the tests and workflow. Review legitimate changes and bind the result to the commit.',
      'Protege los tests y el flujo. Revisa los cambios legítimos y liga el resultado al commit.',
    )}</p></At>
  </>, 2),
  {
    id: 'takeaway', act: 6, kind: 'slide', steps: 1, layout: 'center',
    title: ['Where would you put the next barrier?', '¿Dónde pondrías el próximo guardarraíl?'],
    content: t => <div className="statement">
      <h2 className="mid">{t('Where would you put the next barrier?', '¿Dónde pondrías el próximo guardarraíl?')}</h2>
      <At at={1}><p className="roundtable-note">{t(
        'Pick a failure that keeps happening. Write the check and decide where it has to block.',
        'Elige un fallo que se repita. Escribe la comprobación y decide dónde tiene que bloquear.',
      )}</p></At>
    </div>,
  },
]
