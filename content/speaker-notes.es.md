# Notas del ponente

Cada sección es una escena navegable. `[click]` marca la siguiente revelación.

## title
⏱ 0:40 · Esta no es una charla sobre hacer agentes más listos. Es sobre hacer aceptables las consecuencias de su trabajo.

## mission
⏱ 1:30 · La misión es un cambio pequeño: añadir `GET /invoices/{id}`. El agente puede entender mal el producto, cruzar la arquitectura, filtrar otro tenant, añadir un paquete vulnerable, usar una tool no autorizada, debilitar sus tests, entrar en un bucle o desplegar bytes distintos de los verificados.
[click] Mantengamos esta factura en mente. No cambiaremos de ejemplo; añadiremos protección cuando cambie el fallo.

## first-crash
⏱ 0:20 · La regla estaba escrita y la build está verde. La factura sigue mal. Una señal guía; no detiene físicamente el coche.

## axes
⏱ 2:10 · Blando y duro describen el enforcement. Determinista, probabilístico y humano describen la evaluación. Son ejes independientes.
[click] Un warning determinista puede ser blando. Una decisión probabilística puede ser dura. Una aprobación humana puede ser informativa u obligatoria.
[click] Duro no significa correcto y determinista no significa completo.

## thesis
⏱ 0:40 · Los guardarraíles blandos moldean el comportamiento. Los duros limitan la autoridad. La verificación independiente aporta evidencia.
[click] El objetivo no es que el agente sea determinista. Es que sus consecuencias sean aceptables aunque no lo sea.
[click] Volvamos a la factura.

## family-context
⏱ 2:20 · La familia uno es la pintura: prompts, AGENTS.md, instrucciones acotadas, skills, comandos, ejemplos, ADRs, RAG y selección de contexto.
[click] Estos nombres nos dan vocabulario. Siguen siendo guía feedforward.
[click] Más contexto no es automáticamente mejor; tiene que ganarse su sitio.
[click] Si el handler puede ignorar la regla y compilar, la regla sigue siendo pintura.

## family-product
⏱ 2:20 · La familia dos es producto y especificación. La regla de la factura dice que el tenant del caller debe coincidir y que una consulta cross-tenant no es objetivo.
[click] PDaC, ProductShape, OpenSpec, GitHub Spec Kit, criterios de aceptación, trazabilidad y ciclo de vida estructuran la intención.
[click] Una spec válida demuestra conformidad con propiedades elegidas. No demuestra que la decisión de negocio sea correcta.

## family-probabilistic
⏱ 2:00 · La familia tres es evaluación probabilística: autorrevisión, review independiente, adversarial, puntuación, consenso y evaluación visual.
[click] Un modelo barato puede implementar, otro evaluar, los checks deterministas aportar evidencia y un evaluador más fuerte mirar lo difícil.
[click] Los modelos pueden compartir puntos ciegos, la confianza puede no estar calibrada y el consenso puede equivocarse. Usa jueces para el juicio; predicados para lo formalizable.

## family-human
⏱ 1:20 · La familia cuatro es control humano. Producto, arquitectura, seguridad y producción necesitan autoridad identificada.
[click] Human-in-the-loop, human-on-the-loop, separación de funciones y cuatro ojos son formas de control, no garantías de corrección.

## family-compiler
⏱ 2:40 · La familia cinco es el hardening .NET: nullable, warnings como errores, analizadores SDK, Roslyn, editorconfig, dotnet format, BannedApiAnalyzers, ApiCompat y política MSBuild central.
[click] El mecanismo C# no es inherentemente duro. Lo es cuando la build obligatoria rechaza su resultado negativo.
[click] `Directory.Build.props` da la misma política a todos los proyectos, pero activar analizadores no demuestra que el código sea bueno.

## family-architecture
⏱ 2:20 · La familia seis convierte la arquitectura en un grafo ejecutable. El diagrama muestra un camino permitido y una referencia prohibida.
[click] NetArchTest, ArchUnitNET, reglas Roslyn, Lighthouse LH1001/LH1002, visibilidad y fitness functions hacen testeable el grafo.
[click] La distinción no es «tenemos una herramienta»; es si una arista prohibida se rechaza antes de integrar.

## tenant-leak
⏱ 0:25 · La factura cruza tenants. Tenemos un fallo que merece encarecerse: un test negativo de autorización debe detectarlo.

## family-testing
⏱ 3:10 · La familia siete prueba la carretera desde varios ángulos: xUnit, Testcontainers, WebApplicationFactory, PactNet, FsCheck, Stryker.NET, SharpFuzz, BenchmarkDotNet, Z3 y TLA+.
[click] El test importante es negativo: el otro tenant recibe 404 o 403, no una factura.
[click] Mutation testing pregunta si la suite nota que desaparece el check de autorización.
[click] Los tests son evidencia solo si el test relevante corre y su resultado es obligatorio.

## family-supply-chain
⏱ 2:40 · La familia ocho trata dependencias y artefactos como parte del cambio: NuGet Audit, restore bloqueado, SCA, SAST, SBOM, firma, procedencia y escaneo.
[click] Un scan informa. Una política rechaza. Una firma demuestra afirmaciones de identidad o integridad; no demuestra corrección de negocio.
[click] `packages.lock.json`, CycloneDX, Cosign y SLSA responden preguntas distintas. Ninguno es automáticamente un guardarraíl duro.

## family-identity
⏱ 2:30 · La familia nueve pregunta quién tiene las llaves: Entra workload identity, mínimo privilegio, scopes OAuth, GitHub Apps, filesystem de solo lectura, egress, sandbox OCI y autorización MCP.
[click] El agente está dentro de varias fronteras. Una regla deny por texto es un control estrecho, no la frontera completa.
[click] La CI obligatoria protege el merge. No autoriza credenciales, comandos Git arbitrarios, red ni exfiltración.

## family-hooks
⏱ 2:20 · La familia diez media acciones. PreToolUse inspecciona, PostToolUse registra y Stop puede lanzar una verificación final.
[click] El código de salida 2 puede bloquear una acción en un host que haga cumplir el resultado.
[click] Un regex que detecta un comando de test o la palabra `pipefail` es educación, no prueba de semántica. Un ejecutor fiable debe ejecutar la verificación directamente y capturar su salida.

## family-autonomy
⏱ 2:20 · La familia once limita la autonomía con presupuestos de iteraciones, tiempo, tokens y coste, retries con backoff, checkpoints y circuit breaker.
[click] Safe Outputs separa las responsabilidades: el agente propone; un proceso fiable ejecuta.
[click] Si el agente no resuelve el fallo dentro del presupuesto, escalar es un resultado correcto del control.

## officer
⏱ 0:20 · El agente puede proponer. Alguien más puede parar. La autoridad no es un prompt.

## family-delivery
⏱ 2:20 · La familia doce es Git y entrega: branch protection, rulesets, checks obligatorios, CODEOWNERS, merge queues, commits y tags firmados y aprobaciones de despliegue.
[click] La decisión de merge pertenece al servidor y es otra autoridad distinta de la implementación.
[click] La CI obligatoria cierra una ruta de integración; no es una frontera de seguridad universal.
[click] El gobierno de entrega es donde el candidato verificado puede cambiar de estado.

## family-runtime
⏱ 2:10 · La familia trece es runtime y observabilidad: OpenTelemetry, logs estructurados, auditoría de tools, versiones de modelo y prompt, coste, SLOs, anomalías, admisión, contención y rollback.
[click] Una traza cuenta; una métrica describe; un guardarraíl decide qué ocurre después.
[click] Un detector probabilístico de anomalías puede activar una contención dura. Evaluación y enforcement vuelven a ser distintos.

## family-meta
⏱ 2:40 · La familia catorce protege el mecanismo que juzga el cambio. El diff rojo quita el assert de autorización negativa; así puede poner verde la suite cambiando la pregunta.
[click] Protege tests, analizadores, configuración de CI y runner. Liga la evidencia a commit, artefacto y review.
[click] Añade excepciones acotadas, freshness, controles compensatorios y tests de regresión de guardarraíles.

## stop-hook
⏱ 1:45 · Un Stop hook puede ejecutar `dotnet test` y mantener trabajando al agente después de un fallo. También puede limitarse para no entrar en un bucle infinito.
[click] La afirmación precisa no es «no puede acabar en rojo». Terminación y aceptación son eventos distintos.
[click] La aceptación pertenece a un flujo fiable que comprueba el código de salida y liga la evidencia al candidato.

## trusted-evidence
⏱ 1:45 · La evidencia tiene cadena de custodia: requisito autorizado, commit candidato, runner fiable, resultado fresco, binding del artefacto y decisión de integración.
[click] Cambiar los criterios de aceptación también es un cambio sensible. El comprobador forma parte del threat model.
[click] Confiamos en el resultado porque protegimos al verificador, no porque el agente dijera «hecho».

## defence-in-depth
⏱ 1:20 · Las catorce familias son capas de una carretera: intención, contexto, harness, código, verificación, entrega y runtime.
[click] La autoridad independiente, evidencia, auditoría, observabilidad y responsabilidad humana atraviesan las capas.

## maturity
⏱ 1:20 · Propuesto significa nombrado. Configurado, instalado. Ejecutado, que corrió. Aplicado, que un resultado negativo bloqueó la operación.
[click] Pregunta si hemos probado deliberadamente el rechazo, no solo el camino feliz.
[click] El catálogo es vocabulario; el enforcement es comportamiento observable.

## black-spot
⏱ 0:35 · El punto negro es un fallo que se repite en una curva conocida.
[click] Ahí va la siguiente barrera: no porque todo deba ser duro, sino porque este fallo es frecuente, costoso y suficientemente formalizable.

## where-next
⏱ 1:30 · Elige la siguiente barrera con gravedad, frecuencia, radio de impacto, reversibilidad, detectabilidad, fricción, formalización y riesgo residual.
[click] Un tenant equivocado puede necesitar test negativo, política de autorización y contención runtime. Un bucle necesita presupuesto o circuit breaker. Un verde manipulable necesita verificación protegida.
[click] Un requisito que no se puede formalizar por completo no es una preferencia. Necesita verificación humana, probabilística, ejecutable parcial o híbrida.

## takeaway
⏱ 1:00 · No le pidas al agente que sea seguro. Guíalo, limítalo, verifícalo y protege la evidencia.
[click] El objetivo es autonomía útil dentro de límites aceptables.

## references
⏱ 0:20 · El catálogo contiene cada familia, mecanismo, ejemplo y limitación, además de las fuentes.

## contact
⏱ 0:15 · Continuemos la conversación. La carretera nunca termina; el siguiente fallo repetido nos dice dónde poner la próxima barrera.
