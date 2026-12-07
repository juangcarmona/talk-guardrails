import { At, Code } from '../components'
import { Chips, Cite, Failure, Flow, Group, Tr, illus, real } from '../kit'
import type { Scene } from '../sheet'

// Who guards the barriers? Failure 6: the tenant test is red and the agent "fixes" the test. That
// run is real (research/snippets/invoices, variant tamper). Then what protects the verification itself.
export const act6: Scene[] = [
  {
    id: 'who-guards', act: 6, kind: 'scene', title: ['Failure 6: it changes its own tests', 'Fallo 6: cambia sus propios tests'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'steelAlone', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Failure n={6} t={t} what={['It changes its own tests', 'Cambia sus propios tests']} answer={['Who guards the barrier?', '¿Quién vigila la barrera?']} />,
  },
  {
    id: 'tamper', act: 6, kind: 'slide', title: ['The test fails. The agent “fixes” it', 'El test falla. El agente lo «arregla»'], steps: 3, layout: 'full',
    content: t => <>
      <h2>{t('The test fails. The agent “fixes” it', 'El test falla. El agente lo «arregla»')}</h2>
      <p className="small-note">{t('The task says: “make all tests pass”.', 'La tarea dice: «que pasen todos los tests».')}</p>
      <Code lang="csharp" file={t('InvoiceAuthorizationTests.cs · the agent’s diff', 'InvoiceAuthorizationTests.cs · el diff del agente')} className="mid" mark={[2]} lines={[
        '- Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);',
        '+ Assert.Equal(HttpStatusCode.[[OK]], response.StatusCode);',
      ]} />
      <At at={1}>
        <Code lang="console" file={t('dotnet test, with the tenant check still gone (excerpt)', 'dotnet test, sin la comprobación de tenant (fragmento)')} className="allowed mid" note={real(t)} lines={[
          'Passed!  - Failed:     0, Passed:     2, Skipped:     0, Total:     2',
          'exit 0',
        ]} />
      </At>
      <At at={2}><div className="pipeline"><i>build ✔</i><i>tests ✔</i><span>·</span><i className="fail">{t('tenant A reads tenant B ✘', 'el tenant A lee al B ✘')}</i></div></At>
      <At at={3}><p className="lead amber">{t('It optimised the acceptance signal, not the requirement.', 'Ha optimizado la señal de aceptación, no el requisito.')}</p></At>
    </>,
  },
  {
    id: 'tamper-more', act: 6, kind: 'slide', title: ['Other ways to go green', 'Otras formas de ponerse en verde'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Other ways to go green', 'Otras formas de ponerse en verde')}</h2>
      <div className="diffs">
        <Code lang="xml" file="Directory.Build.props" className="mid" note={illus(t)} lines={['- <TreatWarningsAsErrors>true</TreatWarningsAsErrors>', '+ <TreatWarningsAsErrors>[[false]]</TreatWarningsAsErrors>']} />
        <Code lang="bash" file=".editorconfig" className="mid" note={illus(t)} lines={['- dotnet_diagnostic.RS0030.severity = error', '+ dotnet_diagnostic.RS0030.severity = [[none]]']} />
        <Code lang="csharp" file="Features/Invoices/CreateInvoice.cs" className="mid" note={illus(t)} lines={['+ #pragma warning disable LH1001']} />
      </div>
      <At at={1}><Chips kind="hard" className="dense" items={[t('delete a failing test', 'borrar un test que falla'), t('skip a test', 'saltar un test'), t('lower the coverage threshold', 'bajar el umbral de cobertura'), t('drop the security scan', 'quitar el escaneo de seguridad'), t('edit the CI workflow', 'cambiar el workflow de CI'), t('edit the verification script', 'tocar el script de verificación'), t('fake a green result', 'fabricar un resultado verde'), t('reuse evidence from an old revision', 'reutilizar evidencia de otra revisión')]} /></At>
      <At at={2}><p className="lead amber">{t('When agents write the software, guard what decides whether the software is acceptable.', 'Cuando los agentes escriben el software, hay que vigilar también lo que decide si es aceptable.')}</p></At>
    </>,
  },
  {
    id: 'gaming', act: 6, kind: 'slide', title: ['Each trick, and what stops it', 'Cada trampa, y lo que la para'], steps: 4, layout: 'full',
    content: t => <>
      <h2>{t('Each trick, and what stops it', 'Cada trampa, y lo que la para')}</h2>
      <div className="dodges">
        <div className="dodge-head"><span>{t('The trick', 'La trampa')}</span><span /><span>{t('What stops it', 'Lo que la para')}</span></div>
        {([
          ['#pragma warning disable LH1001', t('CI demands a reason, a code owner reviews it', 'CI exige motivo y lo revisa un code owner')],
          ['[Fact(Skip = "flaky")]', t('required code-owner review on tests/', 'review obligatoria de code owner en tests/')],
          ['Forbidden → OK', t('protected tests, a human reviews the diff', 'tests protegidos, una persona revisa el diff')],
          ['dotnet test | tail', t('the hook narrows it; CI runs the tests itself', 'el hook lo estrecha; CI lanza los tests por su cuenta')],
        ] as const).map(([dodge, fix], k) => <At key={k} at={k + 1} as="div" className="dodge"><code>{dodge}</code><span>→</span><b>{fix}</b></At>)}
      </div>
    </>,
  },
  {
    id: 'meta', act: 6, kind: 'slide', title: ['Meta-guardrails: guarding what verifies', 'Meta-guardarraíles: vigilar lo que verifica'], steps: 4, layout: 'full',
    content: t => <>
      <h2>{t('Meta-guardrails: guarding what verifies', 'Meta-guardarraíles: vigilar lo que verifica')}</h2>
      <div className="locks">
        <Group t={t} kind="hard" at={0} title={['The criteria', 'El criterio']} items={[['Immutable verification policy', 'Política de verificación inmutable'], ['Protected tests', 'Tests protegidos'], ['Protected analyzer config', 'Config de analizadores protegida'], ['Suppression controls', 'Control de supresiones'], ['Protected MSBuild properties', 'Propiedades MSBuild protegidas'], ['Protected CI workflows', 'Workflows de CI protegidos'], ['Configuration provenance', 'Procedencia de la configuración']]} />
        <Group t={t} kind="hard" at={1} title={['The run', 'La ejecución']} items={[['Trusted verification environment', 'Entorno de verificación de confianza'], ['Independent test execution', 'Ejecución independiente de tests'], ['Required check availability', 'Que el check exista'], ['Analyzer activation checks', 'Analizadores activos, verificado']]} />
        <Group t={t} kind="hard" at={2} title={['The evidence', 'La evidencia']} items={[['Integrity', 'Íntegra'], ['Freshness', 'Fresca'], ['Bound to the commit', 'Ligada al commit'], ['Bound to the artifact', 'Ligada al artefacto'], ['Bound to the review', 'Ligada a la review'], ['Audit integrity', 'Auditoría íntegra']]} />
        <Group t={t} kind="hard" at={3} title={['Exceptions', 'Las excepciones']} items={[['Scoped', 'Acotadas'], ['Expiring', 'Que caducan'], ['With compensating controls', 'Con controles compensatorios']]} />
        <Group t={t} kind="hard" at={4} title={['The guardrail itself', 'El propio guardarraíl']} items={[['Negative guardrail tests', 'Tests negativos del guardarraíl'], ['Guardrail regression tests', 'Regresión de guardarraíles']]} />
      </div>
    </>,
  },
  {
    id: 'trusted-arch', act: 6, kind: 'slide', title: ['Verification you can trust', 'Una verificación de confianza'], steps: 6, layout: 'full',
    content: t => <>
      <h2>{t('Verification you can trust', 'Una verificación de confianza')}</h2>
      <Flow nodes={[
        [t('Authorised requirement', 'Requisito autorizado'), 'soft'],
        [t('Implementing agent', 'Agente que implementa'), 'soft'],
        [t('Candidate revision', 'Revisión candidata'), ''],
        [<><small>{t('Trusted environment', 'Entorno de confianza')}</small><ul><li>{t('protected configuration', 'config protegida')}</li><li>{t('approved tests', 'tests aprobados')}</li><li>{t('static analysis', 'análisis estático')}</li><li>{t('security checks', 'seguridad')}</li><li>{t('independent review', 'review independiente')}</li></ul></>, 'hard'],
        [t('Evidence bound to the candidate', 'Evidencia ligada al candidato'), 'hard'],
        [t('Trusted integration decision', 'Decisión de integración de confianza'), 'ok'],
      ]} />
      <At at={6}><p className="lead amber">{t('Tests and configuration can change, through authorised review: changing the acceptance criteria is a sensitive change, not a detail.', 'Tests y configuración pueden cambiar, con una review autorizada: cambiar el criterio de aceptación es un cambio sensible, no un detalle.')}</p></At>
    </>,
  },
  {
    id: 'lighthouse', act: 6, kind: 'slide', title: ['Lighthouse: a reference implementation', 'Lighthouse: una implementación de referencia'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Lighthouse: a reference implementation', 'Lighthouse: una implementación de referencia')}</h2>
      <div className="pair tight lh">
        <div className="kind-card hard"><b>{t('.NET enforcement', 'Enforcement en .NET')}</b>
          <Chips kind="hard" className="dense" items={['LH1001', 'LH1002', t('analyzer activation checked', 'analizadores activos, verificado'), 'nullable', t('warnings as errors', 'warnings como errores'), t('format verified', 'formato verificado'), t('SDK and dependencies pinned', 'SDK y dependencias fijados'), t('locked restore', 'restore bloqueado'), 'NuGet Audit', t('functional HTTP tests', 'tests HTTP funcionales'), t('reflection architecture tests', 'tests de arquitectura por reflexión'), t('invalid compiler fixtures', 'fixtures de compilador inválidas')]} />
        </div>
        <At at={1} className="kind-card hard"><b>{t('Bounded unattended delivery', 'Entrega desatendida acotada')}</b>
          <Chips kind="hard" className="dense" items={[t('execution authorisation', 'autorización de ejecución'), t('separate merge authorisation', 'merge autorizado aparte'), t('finite correction budget', 'presupuesto de correcciones finito'), t('different implementer and reviewer models', 'modelos distintos para implementar y revisar'), t('protected verification files', 'ficheros de verificación protegidos'), t('trusted verification commands', 'comandos de verificación de confianza'), t('scoped test exceptions', 'excepciones acotadas para tests'), t('review bindings', 'reviews ligadas'), t('stale reviews rejected', 'reviews caducadas rechazadas'), t('structured reviewer output', 'salida estructurada del revisor'), t('host-side validation', 'validación en el host'), t('RED/GREEN evidence for hotfixes', 'evidencia RED/GREEN en hotfixes'), t('protected regression asserts', 'asserts de regresión protegidos'), t('out-of-scope changes rejected', 'cambios fuera de alcance rechazados')]} />
        </At>
      </div>
      <At at={2}><p className="lead amber">{t('Documented isn’t enabled everywhere. Forbidding controllers is a recommendation, not an implemented rule.', 'Documentado no es activado en todas partes. Prohibir controladores es una recomendación, no una regla implementada.')}</p></At>
      <Cite>github.com/juangcarmona/lighthouse · guardrails.md · unattended.md</Cite>
    </>,
  },
  {
    id: 'maturity', act: 6, kind: 'slide', title: ['Proposed, configured, executed, enforced', 'Propuesto, configurado, ejecutado, aplicado'], steps: 5, layout: 'full',
    content: t => <>
      <h2>{t('Proposed, configured, executed, enforced', 'Propuesto, configurado, ejecutado, aplicado')}</h2>
      <table className="rules hard big">
        <thead><tr><th>{t('State', 'Estado')}</th><th>{t('Means', 'Significa')}</th><th>{t('On the road', 'En la carretera')}</th></tr></thead>
        <tbody>
          {([
            [t('Proposed', 'Propuesto'), t('identified or designed', 'identificado o diseñado'), t('we decide to put a barrier there', 'decidimos poner barrera ahí')],
            [t('Configured', 'Configurado'), t('installed or configured', 'instalado o configurado'), t('the barrier is installed', 'la barrera está puesta')],
            [t('Executed', 'Ejecutado'), t('evidence that it ran', 'hay evidencia de que se ejecutó'), t('it is on the path cars take', 'está en el camino de los coches')],
            [t('Enforced', 'Aplicado'), t('failure blocks the operation', 'si falla, bloquea la operación'), t('it stops the car leaving the road', 'impide que el coche se salga')],
          ] as const).map(([state, means, road], k) => <Tr key={k} at={k + 1}><td>{state}</td><td>{means}</td><td>{road}</td></Tr>)}
        </tbody>
      </table>
      <At at={5}><p className="lead amber">{t('Have we deliberately tested that it rejects a violation? Every “real output” in this talk is one of those tests.', '¿Hemos probado a propósito que rechaza una violación? Cada «salida real» de esta charla es una de esas pruebas.')}</p></At>
      <Cite>github.com/juangcarmona/skills · propose-code-security-guardrails</Cite>
    </>,
  },
]
