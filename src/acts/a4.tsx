import { At, Code, Plate } from '../components'
import { Failure, Flow, Group, illus, real } from '../kit'
import type { Scene } from '../sheet'

// Testing the road. Failure 3: tenant A reads tenant B's invoice. Failure 4: the agent adds a
// package with a known advisory. The test and both failures are real runs of research/snippets/invoices.
export const act4: Scene[] = [
  {
    id: 'steel', act: 4, kind: 'scene', title: ['Failure 3: another tenant’s invoice', 'Fallo 3: la factura de otro tenant'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'barrierScene', traffic: [{ at: 1, outcome: 'scrape' }], end: 'pass' }),
    content: t => <Failure n={3} t={t} what={['It shows another tenant’s invoice', 'Enseña la factura de otro tenant']} answer={['Tests: steel', 'Tests: la barrera metálica']} />,
  },
  {
    id: 'tenant-rule', act: 4, kind: 'slide', title: ['A business rule becomes a test', 'Una regla de negocio se vuelve test'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('A business rule becomes a test', 'Una regla de negocio se vuelve test')}</h2>
      <p className="lead">{t('“A user must not read an invoice that belongs to another tenant.”', '«Un usuario no puede leer una factura de otro tenant.»')}</p>
      <At at={1}>
        <Code lang="csharp" file={t('tests/Billing.Tests/InvoiceAuthorizationTests.cs (excerpt)', 'tests/Billing.Tests/InvoiceAuthorizationTests.cs (fragmento)')} className="mid" mark={[9]} lines={[
          '[Fact]',
          'public async Task TenantA_CannotRead_TenantB_Invoice()',
          '{',
          '    var tenantBInvoice = invoices.Issue("tenant-b", new Customer("Contoso"), 120m);',
          '    var client = factory.CreateClient();',
          '    client.DefaultRequestHeaders.Add("X-Tenant-Id", "tenant-a");',
          '    var response = await client.GetAsync($"/api/invoices/{tenantBInvoice.Id}");',
          '',
          '    Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);',
          '}',
        ]} />
      </At>
    </>,
  },
  {
    id: 'tenant-fail', act: 4, kind: 'slide', title: ['The check goes', 'La comprobación desaparece'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('The check goes', 'La comprobación desaparece')}</h2>
      <Code lang="csharp" file={t('Program.cs · the agent’s diff', 'Program.cs · el diff del agente')} className="mid" mark={[2]} lines={[
        '  if (invoice is null) return Results.NotFound();',
        '[[- if (invoice.TenantId != tenant) return Results.StatusCode(StatusCodes.Status403Forbidden);]]',
        '  return Results.Ok(invoice);',
      ]} />
      <At at={1}>
        <Code lang="console" file={t('dotnet test (excerpt)', 'dotnet test (fragmento)')} className="mid" note={real(t)} mark={[3, 4]} lines={[
          'Failed Billing.Tests.InvoiceAuthorizationTests.TenantA_CannotRead_TenantB_Invoice',
          'Assert.Equal() Failure: Values differ',
          'Expected: Forbidden',
          'Actual:   OK',
        ]} />
      </At>
      <At at={2}>
        <Flow together from={2} nodes={[
          [t('Written requirement', 'Requisito escrito'), 'soft'],
          [t('Probabilistic review', 'Review probabilística'), 'soft'],
          [t('Executable check', 'Check ejecutable'), 'hard'],
          [t('Required to merge', 'Obligatorio para integrar'), 'hard'],
          [t('Protected verification', 'Verificación protegida'), 'hard'],
        ]} />
      </At>
    </>,
  },
  {
    id: 'test-map', act: 4, kind: 'slide', title: ['What each test looks at', 'Qué mira cada test'], steps: 3, layout: 'full',
    content: t => <>
      <h2>{t('What each test looks at', 'Qué mira cada test')}</h2>
      <div className="testmap">
        <div className="ladder">
          <p className="ladder-head">{t('Behaviour, by how much runs', 'Comportamiento, según cuánto se ejecuta')}</p>
          <div className="rung w1"><b>{t('Unit', 'Unitarios')}</b><span>xUnit · NUnit · MSTest</span></div>
          <div className="rung w2"><b>{t('Integration', 'Integración')}</b><span>Testcontainers</span></div>
          <div className="rung w3 deep"><b>{t('Functional', 'Funcionales')}</b><span>WebApplicationFactory · {t('the tenant test', 'el test de tenant')}</span></div>
          <div className="rung w4"><b>End-to-end</b><span>Playwright</span></div>
          <p className="ladder-tags">{t('Acceptance · Reqnroll  ·  regression  ·  negative  ·  authorisation  ·  contract · PactNet  ·  snapshot · Verify  ·  golden master', 'Aceptación · Reqnroll  ·  regresión  ·  negativos  ·  autorización  ·  contrato · PactNet  ·  snapshot · Verify  ·  golden master')}</p>
        </div>
        <div className="testcols">
          <Group t={t} at={1} title={['Who tests the tests', 'Quién prueba los tests']} items={[['Mutation · Stryker.NET', 'Mutación · Stryker.NET'], ['Coverage · Coverlet', 'Cobertura · Coverlet'], ['Changed-code coverage', 'Cobertura del código cambiado']]} />
          <Group t={t} at={2} title={['Inputs nobody picked', 'Entradas que nadie eligió']} items={[['Property-based · FsCheck', 'Propiedades · FsCheck'], ['Fuzzing · SharpFuzz', 'Fuzzing · SharpFuzz'], ['Differential', 'Diferenciales'], ['Formal · Z3, TLA+', 'Formal · Z3, TLA+']]} />
          <Group t={t} at={3} title={['How it runs', 'Cómo se comporta en marcha']} items={[['Performance · BenchmarkDotNet', 'Rendimiento · BenchmarkDotNet'], ['Load · NBomber, k6', 'Carga · NBomber, k6'], ['Accessibility · axe-core', 'Accesibilidad · axe-core'], ['Visual regression', 'Regresión visual'], ['Migrations on a real database', 'Migraciones en una BD real'], ['Concurrency', 'Concurrencia'], ['Resilience', 'Resiliencia']]} />
        </div>
      </div>
    </>,
  },
  {
    id: 'mutation', act: 4, kind: 'slide', title: ['Who tests the tests?', '¿Quién prueba los tests?'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Who tests the tests?', '¿Quién prueba los tests?')}</h2>
      <Code lang="csharp" file={t('Program.cs · original', 'Program.cs · original')} className="allowed mid" lines={['if (invoice.TenantId != tenant) return Results.StatusCode(StatusCodes.Status403Forbidden);']} />
      <At at={1}><Code lang="csharp" file={t('mutant · Stryker.NET', 'mutante · Stryker.NET')} className="blocked mid" note={illus(t)} lines={['if (invoice.TenantId [[==]] tenant) return Results.StatusCode(StatusCodes.Status403Forbidden);']} /></At>
      <At at={2}><p className="lead amber">{t('If the tests stay green, they missed a change that matters. All the more when the agent wrote the code and the tests.', 'Si los tests siguen en verde, no han visto un cambio que importa. Más aún si el agente escribió el código y los tests.')}</p></At>
    </>,
  },
  {
    id: 'explore-trio', act: 4, kind: 'slide', title: ['Beyond the examples you picked', 'Más allá de los ejemplos que elegiste'], steps: 3, layout: 'full',
    content: t => <>
      <h2>{t('Beyond the examples you picked', 'Más allá de los ejemplos que elegiste')}</h2>
      <div className="trio">
        <div className="kind-card amber"><Plate kind="hard">FsCheck</Plate><b>{t('Properties', 'Propiedades')}</b>
          <span>{t('For any lines, the invoice total is the sum of its lines, and a credit note never takes it below zero.', 'Para cualquier conjunto de líneas, el total es la suma de las líneas, y una rectificativa nunca lo deja por debajo de cero.')}</span></div>
        <At at={1} className="kind-card amber"><Plate kind="hard">SharpFuzz</Plate><b>Fuzzing</b>
          <span>{t('Mutated input for the invoice import parser. Not deterministic unless seeds, inputs and environment are fixed.', 'Entradas mutadas para el parser de importación de facturas. No es determinista si no fijas semillas, entradas y entorno.')}</span></At>
        <At at={2} className="kind-card amber"><Plate kind="hard">TLA+ · Z3</Plate><b>{t('Formal', 'Formal')}</b>
          <span>{t('The lifecycle: an issued invoice never goes back to draft. It doesn’t prove the C# right.', 'El ciclo de vida: una factura emitida nunca vuelve a borrador. No demuestra que el C# sea correcto.')}</span></At>
      </div>
      <At at={3}><p className="lead">{t('A test checks what its assertions say, with the inputs it runs. Green isn’t correct; coverage is a proxy.', 'Un test comprueba lo que dicen sus asserts, con las entradas que ejecuta. Verde no es correcto; la cobertura es una aproximación.')}</p></At>
    </>,
  },
  {
    id: 'vulnerable', act: 4, kind: 'slide', title: ['Failure 4: a vulnerable package', 'Fallo 4: un paquete vulnerable'], steps: 2, layout: 'full',
    content: t => <>
      <p className="failure-tag"><b>{t('Failure', 'Fallo')} 4</b>{t('To export invoices as JSON, the agent adds a package', 'Para exportar facturas a JSON, el agente añade un paquete')}</p>
      <Code lang="xml" file={t('Billing.Api.csproj · the agent’s diff', 'Billing.Api.csproj · el diff del agente')} className="mid" lines={['+ <PackageReference Include="Newtonsoft.Json" Version="[[12.0.1]]" />']} />
      <At at={1}>
        <Code lang="console" file={t('dotnet build src/Billing.Api · excerpt, path trimmed', 'dotnet build src/Billing.Api · fragmento, ruta recortada')} className="mid wrap" note={real(t)} lines={[
          "Billing.Api.csproj : error [[NU1903]]: Warning As Error: Package 'Newtonsoft.Json' 12.0.1 has a known high severity vulnerability, https://github.com/advisories/GHSA-5crp-9r3c-p9vr",
          'Build FAILED.',
        ]} />
      </At>
      <At at={2}><p className="lead amber">{t('NuGet Audit reports known advisories; warnings as errors made it block. A locked package can still be vulnerable, and the database doesn’t know everything.', 'NuGet Audit avisa de lo conocido; los warnings como errores hacen que bloquee. Un paquete fijado puede seguir siendo vulnerable, y la base de datos no lo sabe todo.')}</p></At>
    </>,
  },
  {
    id: 'supply-chain', act: 4, kind: 'slide', title: ['From source to running', 'Del código a producción'], steps: 4, layout: 'full',
    content: t => <>
      <h2>{t('Security, from source to running', 'Seguridad, del código a producción')}</h2>
      <div className="stations">
        <Group t={t} at={0} title={['Source', 'Código']} items={[['SAST · CodeQL, Semgrep, SonarQube', ''], ['Secret scanning · Gitleaks', 'Secretos · Gitleaks'], ['Push protection', ''], ['Sensitive data controls', 'Datos sensibles']]} />
        <Group t={t} at={1} title={['Dependencies', 'Dependencias']} items={[['SCA · NuGet Audit, Dependabot, Trivy', ''], ['Allowlists, denylists', 'Allowlists, denylists'], ['Trusted sources · source mapping', 'Fuentes de confianza · source mapping'], ['Pinning · Directory.Packages.props', 'Versiones fijadas · Directory.Packages.props'], ['Locked restore · packages.lock.json', 'Restore bloqueado · packages.lock.json'], ['SDK pinning · global.json', 'SDK fijado · global.json'], ['Licences · severity gates', 'Licencias · umbrales de severidad']]} />
        <Group t={t} at={2} title={['Build', 'Build']} items={[['SBOM · CycloneDX, Syft', ''], ['Signing · Sigstore, Cosign', 'Firma · Sigstore, Cosign'], ['Provenance · SLSA attestations', 'Procedencia · attestations SLSA']]} />
        <Group t={t} at={3} title={['Image and infra', 'Imagen e infra']} items={[['Container scanning · Trivy, Grype', 'Contenedores · Trivy, Grype'], ['IaC scanning · Checkov, PSRule', 'IaC · Checkov, PSRule'], ['Policy as Code · OPA, Conftest', ''], ['Secure configuration · CORS, TLS, auth', 'Configuración segura · CORS, TLS, auth']]} />
        <Group t={t} at={4} title={['Deploy and run', 'Desplegar y ejecutar']} items={[['Kubernetes admission · Kyverno, Gatekeeper', 'Admisión en Kubernetes · Kyverno, Gatekeeper'], ['Azure Policy', ''], ['DAST · OWASP ZAP', '']]} />
      </div>
      <At at={4}><p className="lead amber">{t('No single scanner is a guarantee. Each blocks only if its result is required somewhere.', 'Ningún escáner por sí solo es una garantía. Cada uno bloquea solo si su resultado es obligatorio en algún sitio.')}</p></At>
    </>,
  },
]
