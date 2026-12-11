# Demos de OutRun

Las demos usan una solución neutral de pedidos y facturación. El script aplica las variantes incorrectas sobre una copia temporal y ejecuta allí los comandos y los hooks. Los ejemplos de origen no se editan al capturar resultados.

Desde la raíz, ejecuta:

    python research/snippets/capture-netcoreconf.py all

Necesitas Python 3, Git, Node.js 24, npm y .NET SDK 10.0.404. Los paquetes de .NET están definidos en [Directory.Packages.props](dotnet/Directory.Packages.props) y los de Node en el [lockfile](workflow/package-lock.json). Los argumentos opcionales dotnet y workflow ejecutan solo ese grupo.

| En la charla | Qué leer | Evidencia |
| --- | --- | --- |
| Regla escrita y build verde | [AGENTS.md](dotnet/AGENTS.md) y [controlador con EF Core](dotnet/fixtures/OrdersController.cs.txt) | [Build](output/netcoreconf/written.txt) |
| Configuración efectiva | [Props](dotnet/Directory.Build.props), [.editorconfig](dotnet/.editorconfig), [APIs prohibidas](dotnet/BannedSymbols.txt) y [SDK](dotnet/global.json) | [SDK](output/netcoreconf/sdk.txt), [propiedades](output/netcoreconf/properties.txt) |
| Avisos como errores | [OrderLabel](dotnet/fixtures/OrderLabel.cs.txt) y [props](dotnet/Directory.Build.props) | [Aviso](output/netcoreconf/nullable-warning.txt), [error](output/netcoreconf/nullable-error.txt) |
| Namespace de archivo | [.editorconfig](dotnet/.editorconfig) y [namespace con bloque](dotnet/fixtures/OrderStyle.cs.txt) | [IDE0161](output/netcoreconf/namespace-style.txt) |
| Versión central de xUnit | [Configuración de NuGet](dotnet/Directory.Packages.props) y [referencia con versión local](dotnet/fixtures/local-package-version.xml) | [NU1008](output/netcoreconf/central-version.txt), [build corregida](output/netcoreconf/central-version-fixed.txt) |
| Sonar en la build | [Referencia global](dotnet/Directory.Packages.props) y [Program.cs corregido](dotnet/src/Orders.Api/Program.cs) | [S6966 con app.Run()](output/netcoreconf/sonar.txt) |
| Lighthouse | [Handler público](lighthouse-probe/Catalog/SubmitOrderHandler.cs) y [módulo para el ensayo de ambas reglas](lighthouse-probe/Catalog/Catalog.csproj) | [LH1001 aislado](output/netcoreconf/lighthouse-handler.txt), [build corregida](output/netcoreconf/lighthouse-handler-fixed.txt), [LH1001 y LH1002](output/netcoreconf/lighthouse-rejected.txt), [verificador](output/netcoreconf/lighthouse-rehearsal.txt) |
| Test xUnit del handler público | [Caso y aserción originales](https://github.com/juangcarmona/lighthouse/blob/bd7b519591fe0fc2eea110bb16d2de4d111d8e2f/src/dotnet/tests/Lighthouse.Analyzers.Tests/BackendContractTests.cs#L23-L31) | [Comando y resultado de ese caso](output/netcoreconf/handler-xunit.txt), ejecutado desde `src/dotnet` del checkout de Lighthouse |
| CQS001 | [Analizador](dotnet/src/Orders.Analyzers/HandlerAnalyzer.cs), [.editorconfig](dotnet/.editorconfig) y [handler público](dotnet/fixtures/SubmitOrderHandler.cs.txt) | [Error](output/netcoreconf/cqs001.txt), [build corregida](output/netcoreconf/corrected-build.txt) |
| Test de arquitectura | [xUnit y NetArchTest](dotnet/tests/Orders.ArchTests/ControllerRules.cs) | [Fallo](output/netcoreconf/arch-test.txt), [test corregido](output/netcoreconf/corrected-test.txt) |
| ¿Se ha facturado el pedido? | [Acceso directo a InvoiceStore](dotnet/fixtures/OrderInvoicesController.cs.txt), [referencia rechazada](dotnet/fixtures/forbidden-reference.xml), [target](dotnet/Directory.Build.targets) y [consulta corregida](dotnet/src/Orders.Api/Controllers/OrderInvoicesController.cs) | [Rechazo](output/netcoreconf/msbuild.txt), [build corregida](output/netcoreconf/corrected-build.txt) |
| Husky y commitlint | [pre-commit](workflow/.husky/pre-commit), [lint-staged](workflow/lint-staged.config.mjs) y [commit-msg](workflow/.husky/commit-msg) | [Commit rechazado](output/netcoreconf/commit-rejected.txt), [commit aceptado](output/netcoreconf/commit-accepted.txt) |
| Tokens en el skill y en CI | [Guía](workflow/guide/design-tokens.md), [skill](workflow/skill/SKILL.md), [script](more/tokens/check-tokens.mjs) y [workflow](workflow/.github/workflows/guardrails.yml) | [Fallo](output/netcoreconf/tokens-rejected.txt), [corrección](output/netcoreconf/tokens-accepted.txt) |
| OpenSpec en CI | [Delta sin escenario](workflow/fixtures/invalid-spec.md), [delta corregido](workflow/openspec/changes/submit-order/specs/orders/spec.md) y [workflow](workflow/.github/workflows/guardrails.yml) | [Check fallido](output/netcoreconf/spec-rejected.txt), [diagnóstico](output/netcoreconf/spec-details.txt), [check verde](output/netcoreconf/spec-accepted.txt) |
| PreToolUse | [Hook de demostración](hook/no-piped-verdicts.mjs) | [Rechazo](output/netcoreconf/hook-rejected.txt), [llamada permitida](output/netcoreconf/hook-accepted.txt) |

Cada captura en output/netcoreconf incluye el comando y el código de salida. evidence.json contiene los extractos que se leen en pantalla. El script elimina los prefijos absolutos de la copia temporal. El workflow se ejecuta en el repo de ejemplo cuando se copia allí la fixture. Para bloquear el merge, configura el check **Guardrails** como obligatorio en la rama que corresponda.

Para probar la consulta de facturación, ejecuta desde `research/snippets/dotnet` estos comandos en dos terminales:

    dotnet run --project src/Billing.Api -- --urls http://localhost:5091
    dotnet run --project src/Orders.Api --no-launch-profile -- --urls http://localhost:5092

Abre `http://localhost:5092/orders/42/invoiced` y luego `http://localhost:5092/orders/43/invoiced`. El almacén de prueba de Billing contiene una factura para el pedido 42. Las respuestas a través de Orders son `true` y `false`, respectivamente.

Para repetir Lighthouse, usa un checkout con finales LF del [commit bd7b519](https://github.com/juangcarmona/lighthouse/commit/bd7b519591fe0fc2eea110bb16d2de4d111d8e2f) y un SDK .NET 10.0.112 o posterior de la misma banda 10.0.1xx. El script compila el módulo de la charla y ejecuta `npm run verify:dotnet` en el checkout.

    python research/snippets/capture-netcoreconf.py lighthouse --lighthouse-checkout ../lighthouse
