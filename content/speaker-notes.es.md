# Notas del ponente

Una sección `## id` por hoja; `[click]` separa lo que digo en cada paso. ▶ marca las escenas: arrancan solas, se paran en su último fotograma y entonces hablo. NetCoreConf Barcelona 2026, de 10:15 a 11:00.

La primera línea de cada hoja es para mí, no se dice: ⏱ duración · Clave: el mensaje · Límite: lo que no hay que prometer · Sigue: el paso a la siguiente.

Tiempos de referencia (acumulado al terminar cada parte): apertura 1:40 · La carretera 6:55 · Pintura 13:45 · Barrera 25:35 · ¿Quién conduce? 34:12 · Vigilar los guardarraíles 39:07 · Toda la carretera 42:42 · despedida 42:57. Si voy tarde, recorto en este orden: `process`, `lh1002-refs`, `paint-claude-md`, `inv-tests-ops`, `references`.

Las hojas de inventario no se explican ficha a ficha. Leo el título, nombro dos o tres que el público reconozca y me paro en las que tienen ▸, que son las que vuelven luego con ejemplo.

En pantalla, «SALIDA REAL» es una ejecución de verdad guardada en `research/snippets`; «ILUSTRATIVO» es un ejemplo para enseñar, no una captura. Lo que va entre [corchetes] lo tengo que confirmar antes de subir; la lista está al final.

## title

⏱ 0:40 · Clave: la charla va de quién comprueba lo que le pedimos al agente · Sigue: un caso.
▶ Pulso M para echar la moneda y dejo que el coche arranque. Soy Juan, trabajo en Plain Concepts [y Andoni, si ha llegado]. Trabajamos con agentes que escriben buena parte del código [desde cuándo, y qué parte]. Esta charla va de una pregunta: cuando le escribes una regla a un agente, ¿quién comprueba que la cumple? Y la respuesta va a ser una lista larga: hoy vais a ver muchas herramientas. No hace falta que las apuntéis, al final os dejo el catálogo entero.

## soft-code

⏱ 0:50 · Clave: una regla escrita no se comprueba sola · Límite: el ejemplo es ilustrativo, no un incidente concreto · Sigue: así acaba.
Un ejemplo de los que vemos a menudo. Un AGENTS.md razonable: organización por feature, Minimal APIs, handlers internal y sealed, módulos que solo se hablan por contratos.
[click] Le pedimos al agente una feature de facturas. Escribe un handler que funciona. Es public y no es sealed. Compila, porque al compilador nadie le ha contado lo que pone el Markdown.
[click] Build verde, tests verdes, la review lo aprueba porque el código hace lo que tiene que hacer, y entra en main. ¿Quién tenía que haberlo parado? Esta pregunta la vamos a contestar cinco veces a lo largo de la charla.

## all-green

⏱ 0:10 · Clave: pintura perfecta, y aun así te sales.
▶ Así acaba una regla que solo está escrita.

## definition

⏱ 0:30 · Clave: un guardarraíl mantiene comportamiento, decisiones o cambios dentro de límites aceptables · Sigue: la carretera.
Llamo guardarraíl a cualquier cosa que mantiene un comportamiento, una decisión o un cambio dentro de lo aceptable, lo haga una persona o un agente.
[click] Y no todos hacen lo mismo: unos guían, avisan o detectan; otros impiden, rechazan, contienen o escalan. En la carretera que vais a ver, el coche es el cambio, y al volante va cada vez más el agente.

## no-rails

⏱ 0:10
▶ Grava y nada en el borde. Llega el camión y nos vamos fuera.

## paint-scene

⏱ 0:10
▶ El mismo camión, ahora con línea pintada. La pintura avisa, pero si te empujan, te sales.

## barrier-scene

⏱ 0:10
▶ Y con barrera. Rozamos, saltan chispas y seguimos en la carretera. Tres finales para el mismo camión.

## road-map

⏱ 0:30 · Clave: cada elemento de la carretera tiene su equivalente · Sigue: les ponemos nombre.
La metáfora completa. Sin protección, todo depende del conductor. Las marcas viales son instrucciones. Las señales de curva peligrosa son avisos. La barrera es una restricción ejecutable: hay salidas que ya no son posibles. El agente de tráfico puede no dejarte pasar: eso es autorización. Y alguien decide qué carretera lleva qué: el titular de la vía, que en un repo es el equipo de plataforma o quien manda en la configuración.

## two-kinds

⏱ 0:30 · Clave: blando aconseja, duro rechaza · Sigue: por qué importa más con agentes.
Les pongo nombre.
[click] Lo blando aconseja o informa. AGENTS.md, un ADR, un warning, una review con IA. Cumplirlo no es obligatorio.
[click] Lo duro bloquea: impide una operación, rechaza un resultado o deniega una transición. El compilador, un test que es obligatorio, un permiso que el agente no tiene.

## determinism

⏱ 0:30 · Clave: el fallo raro es el que llega a producción · Límite: los números de pantalla son ilustrativos.
Imaginad que pedimos el mismo cambio diez veces.
[click] Con la regla en AGENTS.md, el agente acierta casi siempre. El que se escapa me lo invento para la pantalla, por eso pone «ejemplo». Lo que no sabéis es en qué intento falla, y ese es el que llega a producción.
[click] El test de arquitectura para el cambio las diez veces, y le da igual quién haya escrito el código.

## evidence

⏱ 0:40 · Clave: esto está medido · Límite: el efecto no es lineal; es una señal, no una ley · Sigue: dos ejes.
Un estudio de este año lanzó 1.650 sesiones de Claude Code con una instrucción trivial en CLAUDE.md: anotar cada función. Cuantas más funciones escribe el agente en la sesión, menos la cumple: por cada una, las posibilidades bajan un 5,6 %. Técnicamente son odds. Los autores lo encontraron analizando a posteriori y no es lineal, así que lo tomo como señal.
[click] Lo segundo es de Thinking Machines: el mismo prompt mil veces a Qwen3-235B con temperatura cero, 80 respuestas distintas. Coinciden hasta el token 102. La causa es el tamaño del lote en el servidor: la respuesta depende de con quién compartís la GPU. Y el matiz: con kernels invariantes al lote sacaron las 1.000 idénticas. Esto no dice que verificar con un modelo no sirva, ni que un modelo determinista cumpla las reglas.

## two-axes

⏱ 0:50 · Clave: determinista y duro son ejes distintos · Límite: la aprobación humana es una tercera forma de evaluar · Sigue: consecuencias.
Este es el punto que más se confunde. Hay dos preguntas distintas: cómo decidimos, y qué pasa cuando la respuesta es no.
[click] Determinista y blando: un warning del compilador o del analizador que no bloquea. Siempre sale igual y la build sigue.
[click] Determinista y duro: compilar o un check de arquitectura que son obligatorios.
[click] No determinista y blando: una code review con IA que comenta y ya.
[click] Y la casilla interesante: un gate obligatorio sobre un evaluador con IA. Bloquea, pero no siempre de la misma forma.
[click] Determinista o no es cómo decidimos. Blando o duro es qué pasa cuando la respuesta es no. Y la aprobación de una persona es otra forma de decidir, que puede estar en un proceso consultivo o en uno obligatorio. Böckeler habla de controles computacionales e inferenciales; AWS Security separa deterministas, no deterministas y humanos.

## axes-lessons

⏱ 0:25 · Clave: seis frases para no confundirse.
Lo que sale de esto. Un warning determinista puede ser blando. Una decisión probabilística puede disparar un rechazo duro.
[click] Duro no significa correcto: un test obligatorio mal escrito bloquea lo que no debe. Determinista no significa completo.
[click] Un revisor con IA puede ser obligatorio y equivocarse. Y un error de compilación no protege nada si nadie exige que compile para integrar.

## feed

⏱ 0:30 · Clave: guiar antes, verificar después · Sigue: la tesis.
Otra forma útil de ordenarlo, también de Böckeler. Feedforward es lo que actúa antes o durante la generación: instrucciones, specs, implementaciones de referencia, skills, plantillas.
[click] Feedback es lo que evalúa lo que el agente ha hecho o ha intentado: compilar, tests, análisis estático, escaneos, una review con IA.
[click] Algunos hacen las dos cosas: un error de compilación rechaza el código y además le dice al agente cómo arreglarlo. La guía hace probable lo aceptable; la verificación comprueba que ha pasado.

## thesis

⏱ 0:20 · Clave: las tres frases de la charla · Sigue: pintura.
Si os quedáis con algo, que sea esto. Lo blando moldea el comportamiento del agente.
[click] Lo duro limita su autoridad.
[click] Y la verificación independiente aporta la evidencia. El objetivo no es quitarle el no determinismo al agente: es que una decisión no determinista no acabe en una consecuencia inaceptable.

## soft-practice

⏱ 0:25 · Clave: para cada regla, quién la comprueba · Sigue: todo lo que cabe en la pintura.
Esto es lo blando que casi todos tenemos en un repo .NET. La regla de los handlers del principio no la comprueba nadie. La del ADR, quien revisa, si se acuerda. CA1848 en warning, nadie: un warning entre cuatrocientos no lo mira nadie [confirmar cuántos warnings tiene una build real nuestra, o quitar la frase].

## inv-context-1

⏱ 0:30 · Clave: hay mucha más pintura que AGENTS.md · Límite: nada de esto garantiza que el agente lo lea o lo cumpla.
La primera familia: instrucciones y contexto. No os las voy a explicar una a una. System prompts, las instrucciones del repo, que son AGENTS.md, CLAUDE.md o el copilot-instructions.
[click] Instrucciones por ámbito, solo para el backend o solo para los tests. Skills, comandos y agentes especializados.
[click] Y lo que más funciona en mi experiencia: ejemplos y una implementación de referencia. Un módulo bien hecho enseña más que diez reglas.

## inv-context-2

⏱ 0:25
Más pintura: estándares de código, guías de arquitectura, ADRs y la documentación versionada con el código.
[click] RAG e ingeniería de contexto: elegir qué sabe el agente para esta tarea, y escribir los requisitos sin ambigüedad.
[click] Y memoria y compactación, para que las restricciones sobrevivan a una tarea larga. Un agente con buen contexto acierta mucho más. Pero ninguno de estos documentos garantiza que el agente los lea, los entienda o los obedezca.

## md-not-compiler

⏱ 0:15 · Clave: la frase de esta parte · Sigue: ejemplos de pintura.
Una regla escrita en Markdown no es una regla del compilador. Por eso el handler del principio compilaba.
[click] Una señal muy visible sigue siendo una señal.

## paint-claude-md

⏱ 0:20 · Clave: pintura que está bien que sea pintura.
Ejemplos de cosas que vemos en repos de verdad. El CLAUDE.md que solo existe para mandar al agente a AGENTS.md, y la última línea es una regla: no escribáis instrucciones aquí.
[click] ¿Quién la comprueba? Nadie. Y está bien: es una preferencia, no un fallo que cueste dinero.

## paint-adr

⏱ 0:25 · Clave: un ADR honesto reconoce que es pintura.
Este me gusta porque el propio ADR lo dice: antes de cerrar una tarea, CI tiene que estar en verde, y el agente lo comprueba siguiendo un comando. En las consecuencias negativas: la garantía vive en un prompt, depende de que el agente siga los pasos en orden, y no hay un test que lo compruebe.
[click] Es una decisión documentada y sigue siendo pintura.

## paint-skill

⏱ 0:30 · Clave: dentro de la misma skill, una regla se lee y otra se cumple.
En una skill de diseño puede haber de las dos cosas. Esta regla pide comparar con las pantallas de referencia. Es criterio: nadie escribe un test para «se parece».
[click] Y esta otra: nada de colores en hexadecimal, todo por token. Esa sí se comprueba, con un script de veinte líneas en CI que está en el repo de la charla. Esta es su salida real: falla.

## inv-product-1

⏱ 0:30 · Clave: el agente puede hacer muy bien lo que no había que hacer · Sigue: producto como código.
Ahora, la intención de producto. Un agente puede escribir código excelente que implementa la funcionalidad equivocada. Product Definition as Code, desarrollo guiado por spec, criterios de aceptación, reglas de negocio, y lo que no hay que construir.
[click] Definition of Ready para encontrar lo que no está decidido antes de empezar, Definition of Done, y tareas pequeñas que se pueden verificar.

## inv-product-2

⏱ 0:25
Plan antes de tocar código, alcance claro, y supuestos explícitos: lo que el agente decide sin decirlo es lo que más sorpresas da.
[click] Flujos de aclaración, trazabilidad, análisis de impacto y un ciclo de vida del cambio con transiciones controladas.
[click] Herramientas: PDaC y ProductShape, que son trabajo nuestro, OpenSpec, GitHub Spec Kit, ADRs. No hacen lo mismo ni siguen el mismo método; os las nombro para que las miréis.

## pdac

⏱ 0:40 · Clave: lo descrito puede convertirse en comprobado · Límite: una spec válida no prueba un negocio correcto.
PDaC describe el producto como artefactos estructurados: actores, journeys, casos de uso, reglas de negocio, requisitos, restricciones, bounded contexts. ProductShape añade la parte ejecutable: validación y conformidad.
[click] Y cada cosa blanda tiene su contrapartida. Describir una regla de negocio, testearla. Pedir referencias válidas, validarlas. Pedir trazabilidad, rechazar los enlaces obligatorios que faltan. Describir el ciclo de vida, imponer las transiciones.
[click] Pero ojo: que una spec valide no prueba que el negocio sea correcto. La conformidad comprueba propiedades concretas, no la corrección universal.

## inv-ai-1

⏱ 0:25 · Clave: la verificación probabilística es valiosa · Sigue: más.
Tercera familia: verificación probabilística. No es un adorno: sirve para lo que es difícil de formalizar. Autorrevisión, revisión por otro agente, revisión de arquitectura: ¿hacía falta esta abstracción?
[click] Revisión de seguridad, revisión contra la spec, detectar refactors que nadie pidió.
[click] LLM como juez con una rúbrica, puntuación, revisión adversarial y comparar varios modelos.

## inv-ai-2

⏱ 0:25
Consenso, el bucle generador-evaluador, que es separar quien construye de quien juzga, y el bucle crítico-refinador.
[click] Clasificar el riesgo, detectar prompt injection, deriva semántica, funcionalidad duplicada.
[click] Evaluar capturas de UI, escalar cuando la confianza es baja, y generar tests candidatos con IA.

## ai-pipeline

⏱ 0:35 · Clave: barato donde se puede, fuerte donde importa · Límite: no tengo datos de que este reparto sea siempre mejor.
Una arquitectura que vemos funcionar. Un modelo barato implementa.
[click] Otro modelo evalúa.
[click] Checks deterministas producen evidencia ejecutable.
[click] Un modelo más fuerte mira solo lo difícil o lo que no se ha resuelto.
[click] Y el flujo, que es de confianza, acepta, rechaza o escala.
[click] Controla el coste y guarda el razonamiento caro para lo difícil. No os digo que sea siempre mejor: no tengo datos para eso.

## ai-limits

⏱ 0:30 · Clave: juicio para lo que necesita juicio, predicados para lo formalizable · Sigue: pintura que funciona.
Lo que no garantiza. Varios modelos pueden compartir puntos ciegos, y nombres distintos no prueban razonamiento independiente.
[click] Los juicios pueden ser inconsistentes, y el consenso puede coincidir en lo equivocado.
[click] La confianza que declara no tiene por qué estar calibrada, y si puntúas, invita a optimizar la nota.
[click] Y no ve lo que no está en su contexto.
[click] Por eso: evaluadores probabilísticos para lo que necesita criterio, predicados ejecutables para lo que se puede formalizar.

## good-paint

⏱ 0:30 · Clave: lo blando no sobra · Sigue: la barrera.
Lo blando no sobra: es lo que el agente lee antes de actuar.
[click] Preferencias y criterio: nombres, estilo, cuándo parar y preguntar.
[click] Las herramientas del repo: qué comando compila y cuál pasa los tests. Un estudio de ETH Zúrich de este año vio que los ficheros de contexto en general no mejoran el éxito y encarecen la inferencia más de un 20 %, así que lo que pongáis tiene que ganarse el sitio.
[click] Y una prueba para cada regla: si no se puede formalizar del todo, no por eso deja de importar. Sigue necesitando verificación: una persona, una review con IA o checks parciales.

## kerb

⏱ 0:10 · Clave: el compilador no se negocia.
▶ Empieza la barrera. Lo primero que tenemos en .NET: al compilador no hay que convencerlo.

## inv-compiler-1

⏱ 0:30 · Clave: el compilador es el guardarraíl duro más familiar.
El compilador rechaza lo que viola el lenguaje y el sistema de tipos, y no hay prompt que lo cambie. Tipado, nullable, warnings como errores.
[click] Analizadores del SDK, analizadores propios con Roslyn, análisis semántico y estilo en el editorconfig.

## inv-compiler-2

⏱ 0:25
Formato verificado, reglas de nombres, APIs prohibidas, complejidad y duplicación con quality gates.
[click] Validación de API pública con ApiCompat, validación de paquetes, y la política de build centralizada en Directory.Build.props y targets.

## build-props

⏱ 0:35 · Clave: un fichero, todos los proyectos · Límite: activar analizadores no prueba calidad.
Esto en Directory.Build.props y lo heredan todos los proyectos: nullable, warnings como errores, analizadores, estilo en la build y el nivel de análisis.
[click] Y el orden de los comandos importa: restore bloqueado, build sin restore, formato verificado, tests sin build. Es ilustrativo: hay que ejecutarlo con el SDK y el proyecto que toca.
[click] La severidad de cada diagnóstico se sigue configurando. Activar analizadores no prueba que el código sea bueno.

## banned

⏱ 0:30 · Clave: una API prohibida, con el motivo que lee el agente.
BannedApiAnalyzers, de Microsoft. Un fichero con las APIs que no queréis y el motivo: aquí DateTime.Now, porque queremos TimeProvider. Con esta línea del editorconfig rompe la build.
[click] Salida real con el proyecto de ejemplo. Ese mensaje es lo que lee el agente: escribidlo pensando en él.

## nullable

⏱ 0:30 · Clave: los null como error, y el operador que lo salta.
Nullable activado y los avisos de nulabilidad como errores.
[click] Salida real: el repositorio puede devolver null y el servicio usa el pedido sin mirar. La build falla.
[click] Y la trampa: la exclamación le dice al compilador «confía en mí», y compila. Un agente la encuentra [confirmar si lo hemos visto]. Lo para quien revisa el diff, o un analizador que prohíba el operador.

## fence

⏱ 0:10
▶ Segundo tramo de barrera: la arquitectura, escrita como código.

## inv-arch-1

⏱ 0:30 · Clave: muchas decisiones de arquitectura se pueden ejecutar.
La arquitectura no son solo documentos y diagramas. Límites de ensamblado, dirección de dependencias, aislamiento de módulos, visibilidad.
[click] Convenciones de handlers, tests de arquitectura con NetArchTest o ArchUnitNET, analizadores Roslyn propios, dependencias prohibidas.

## inv-arch-2

⏱ 0:25
Ciclos, capas, contratos públicos y fitness functions.
[click] Estructura del proyecto, compatibilidad de OpenAPI y de esquemas de eventos, y quién es dueño de cada dato.

## lighthouse-rules

⏱ 0:40 · Clave: dos reglas reales de nuestro repo · Límite: LH1002 no prueba aislamiento en runtime.
Esto es nuestro, de Lighthouse. Dos diagnósticos de Roslyn documentados. LH1001: los handlers CQRS soportados, los que implementan ICommandHandler e IQueryHandler de Lighthouse, tienen que ser internal y sealed. LH1002: un módulo solo puede referenciar a sus hermanos por sus ensamblados Contracts, dentro de la familia de módulos configurada.
[click] Billing puede referenciar Catalog.Contracts; Catalog, no.
[click] Y la diferencia entre la regla y lo que cubre: LH1002 mira referencias de compilación. Reflexión, llamadas de red u otros mecanismos dinámicos quedan fuera.

## lh1002-refs

⏱ 0:20
La referencia que LH1002 rechaza: al proyecto de implementación.
[click] Y la que deja pasar: al de contratos. Las rutas son para el ejemplo, no las copio del repo.

## build-console

⏱ 0:25 · Clave: sin escribir un analizador, MSBuild ya puede.
Si no queréis escribir un analizador, MSBuild ya deja hacer algo parecido: un target antes de resolver las referencias, que saca el módulo del nombre del proyecto y falla si apunta a otro módulo. El target completo está en el repo de la charla.
[click] Salida real: Orders.Api referencia Billing.Infrastructure y la build falla con nuestro mensaje.

## arch-test

⏱ 0:25 · Clave: un test de arquitectura en CI.
Un test con NetArchTest: los controladores no dependen de Entity Framework.
[click] Salida real de dotnet test: nombra la clase que rompe la regla.

## five-levels

⏱ 0:50 · Clave: la misma regla, de menos a más dura · Límite: cada nivel tiene su agujero · Sigue: tests.
Volvemos a la regla del principio y la subimos de nivel.
[click] Nivel uno, escrita: el agente puede ignorarla. Es lo que pasó al principio.
[click] Nivel dos, una review con IA. Puede verlo; también se le puede escapar.
[click] Nivel tres, un test de arquitectura que mira que el tipo no es público y es sealed. Funciona si encuentra bien todos los handlers.
[click] Nivel cuatro, el analizador: LH1001 rechaza el handler en la build. No os pongo el mensaje exacto en pantalla porque no lo he capturado.
[click] Y nivel cinco, enforcement protegido: CI obligatorio, y quien implementa no puede quitar el analizador, apagar la regla, suprimirla, tocar el verificador ni falsear el resultado. Ahí la decisión de arquitectura ya es una restricción del sistema de entrega. Esta respuesta, la del nivel cinco, es la que faltaba al principio.

## steel

⏱ 0:10
▶ Tercer tramo: los tests. Barrera metálica.

## inv-tests-behaviour

⏱ 0:30 · Clave: los tests son mucho más que unitarios y cobertura.
Comportamiento: unitarios, integración con Testcontainers, funcionales con WebApplicationFactory, end-to-end con Playwright.
[click] Aceptación con Reqnroll, regresión, tests negativos y, marcado, autorización: el aislamiento entre tenants. Vuelve en un minuto.
[click] Contratos con PactNet, snapshots con Verify y golden master.

## inv-tests-explore

⏱ 0:25
Exploración y eficacia: basados en propiedades, mutación, fuzzing, diferenciales.
[click] Cobertura, cobertura del código cambiado y verificación formal donde aplique.

## inv-tests-ops

⏱ 0:20
Propiedades operativas: rendimiento con BenchmarkDotNet, carga con NBomber o k6, accesibilidad con axe-core, regresión visual.
[click] Migraciones contra una base de datos real, concurrencia y resiliencia.

## migrations

⏱ 0:25 · Clave: un check que no es un test.
Cambiáis el modelo de EF Core y os olvidáis de la migración: compila y los tests en memoria pasan. has-pending-model-changes compara el modelo con la última migración.
[click] Salida real: un campo Total sin migración. Sale con 1 y el check falla [confirmar si hemos visto a un agente olvidarla].

## mutation

⏱ 0:30 · Clave: ¿quién prueba los tests?
Un test comprueba que sus asserts pasan. Los tests de mutación cambian el código a propósito para ver si los tests se dan cuenta. Esta línea decide si una factura es del tenant.
[click] Stryker.NET cambia el igual por distinto.
[click] Si los tests siguen en verde, no han visto un cambio que importa. Y esto importa más cuando el agente escribió el código y también los tests.

## explore-trio

⏱ 0:35 · Clave: más allá de los ejemplos elegidos a mano · Límite: verde no es correcto.
Propiedades con FsCheck: en vez de tres ejemplos, una propiedad que tiene que cumplirse siempre. Una transferencia válida conserva el saldo conjunto.
[click] Fuzzing con SharpFuzz: entradas generadas o mutadas. Ojo, no es determinista si no fijáis semillas, entradas y entorno.
[click] Y verificación formal con Z3 o TLA+, para invariantes críticos. No demuestran que una aplicación C# cualquiera sea correcta.
[click] La frase de esta parte: un test comprueba lo que dicen sus asserts, con las entradas que ejecuta. Verde no es correcto, y la cobertura es una aproximación. El agente puede generar tests de forma probabilística; los asserts se evalúan de forma ejecutable.

## tenant-rule

⏱ 0:35 · Clave: una regla de negocio se convierte en test · Límite: 403 o 404 lo decide el contrato de seguridad.
Segundo ejemplo que vuelve. La regla: un usuario no puede leer una factura de otro tenant. Puede estar en AGENTS.md y puede buscarlo un revisor.
[click] O puede ser un test. El cliente del tenant A pide una factura del tenant B y espera Forbidden. Los helpers son del setup del ejemplo. Y si devolvéis 403 o 404 lo decide el contrato de seguridad de vuestra API, no yo.

## tenant-fail

⏱ 0:35 · Clave: la misma escalera que la arquitectura.
Alguien, persona o agente, quita la comprobación de tenant.
[click] El test negativo falla, el check es obligatorio y el merge no entra.
[click] Es la misma escalera de antes: requisito escrito, review probabilística, check ejecutable, enforcement obligatorio y verificación protegida. La regla de negocio ya es una restricción ejecutable.

## inv-security-1

⏱ 0:30 · Clave: la entrega segura es más que revisar el código generado.
Seguridad y cadena de suministro. SAST con CodeQL o Semgrep, SCA con NuGet Audit o Dependabot, DAST con ZAP, escaneo de secretos.
[click] Push protection, allowlists y denylists de dependencias, fuentes de confianza con package source mapping.
[click] Versiones fijadas, restore bloqueado con el lock file y el SDK fijado con global.json.

## inv-security-2

⏱ 0:20
Licencias, SBOM con CycloneDX o Syft, firma con Sigstore y procedencia con SLSA.
[click] Contenedores e infraestructura como código, Policy as Code con OPA, y admisión en Kubernetes.
[click] Umbrales de severidad, configuración segura y datos sensibles. Ningún escáner por sí solo es una garantía.

## nuget

⏱ 0:30 · Clave: determinista no es completo · Sigue: ¿quién conduce?
Lock file y NuGet Audit en todos los niveles de severidad, y restore bloqueado en CI.
[click] El lock fija lo que se resuelve. NuGet Audit avisa de vulnerabilidades conocidas; si bloquea o no depende de la severidad configurada y de vuestra política. Las bases de datos de vulnerabilidades son incompletas, y un paquete fijado puede seguir siendo vulnerable.
[click] Ejecutar de forma determinista no es detectarlo todo.

## officer

⏱ 0:12 · Clave: ahora miramos al conductor.
▶ El agente de tráfico. Hasta aquí hemos hablado del código. Ahora, de quién conduce, y de quién le deja pasar.

## surfaces

⏱ 0:30 · Clave: cuatro superficies, y quién quita cada una.
Las cuatro barreras de un proyecto .NET, por quién puede quitarlas. El commit lo salta cualquiera con una flag. La build la cambia quien edita el csproj, y el agente edita csproj. CI con checks obligatorios solo lo toca un admin. Y el harness del agente lo controla quien gestiona la configuración gestionada.
[click] Lo que cambia con agentes: el agente inicia lo que antes hacía una persona. DevSecOps sigue valiendo; ahora hay que vigilar el software y a quien lo produce.

## commit

⏱ 0:15
Hooks de husky: CSharpier y lint-staged en el pre-commit, commitlint en el mensaje. Lo más barato de montar y lo más fácil de saltar: --no-verify.

## inv-delivery-1

⏱ 0:30 · Clave: Git y la entrega tienen su propia familia.
Hooks, convenciones de commit, rama protegida, rulesets.
[click] Checks obligatorios, reviews obligatorias, CODEOWNERS si se exige, y separación de funciones: nadie se aprueba a sí mismo.
[click] Merge queues, aprobaciones que caducan, commits firmados y límite de tamaño del diff.

## inv-delivery-2

⏱ 0:20
Rutas restringidas, trazabilidad, workflows protegidos y que los checks vengan de apps autorizadas.
[click] Artefactos inmutables, contratos de release, aprobación de entornos y entrega progresiva.
[click] Canary, feature flags y rollback automático.

## pipeline

⏱ 0:30 · Clave: un pipeline no es un gate · Sigue: el agente en sí.
Un fragmento de pipeline, no un workflow entero.
[click] Y lo que hay que tener claro: los hooks locales se saltan; un job de CI no es un gate hasta que es obligatorio, y sin checks obligatorios en main el rojo avisa pero no para el merge; CODEOWNERS solo no exige aprobación; el verde no vale si el agente puede cambiar el criterio; y una build verde no prueba qué artefacto se despliega.
[click] Construye una vez, verifica el artefacto, promueve ese mismo artefacto.

## agent-can

⏱ 0:30 · Clave: lo que el agente puede hacer, no lo que le pedimos · Sigue: identidad y permisos.
Un agente no es un autocompletado. Puede leer código privado, ejecutar comandos, instalar paquetes, tocar configuración, usar MCP, abrir PRs, desplegar, leer credenciales y lanzar otros agentes.
[click] La pregunta no es qué le hemos pedido, sino qué puede hacer. «No toques producción» es una instrucción. No tener credenciales, ni herramienta de despliegue, ni ruta de red a producción es enforcement.
[click] La instrucción guía. Quitar la capacidad impide la operación.

## inv-identity-1

⏱ 0:25
Identidad, permisos y aislamiento. Mínimo privilegio, solo lectura para el revisor, sandbox de ficheros, aislamiento de procesos.
[click] Red aislada, filtrado de salida, herramientas permitidas y comandos restringidos.
[click] Autorización de herramientas MCP concretas y validación de parámetros contra un esquema.

## inv-identity-2

⏱ 0:20
Credenciales efímeras con OIDC, secretos de producción fuera del proceso del agente, entornos separados.
[click] Un workspace por tarea, políticas de acceso a datos y límites de delegación: un subagente no gana autoridad.
[click] Denegar por defecto, un intermediario para los secretos y saber de dónde viene cada instrucción.

## not-boundaries

⏱ 0:25 · Clave: cosas que parecen frontera y no lo son.
Lo que no es una frontera.
[click] Un git worktree aísla cambios, no es un sandbox.
[click] Un contenedor solo es frontera si está bien configurado.
[click] MCP es un protocolo para conectar herramientas, no un sistema de autorización.
[click] El system prompt no sustituye al control de acceso.
[click] Y un README, una issue o una web pueden traer instrucciones maliciosas. Leerlas no autoriza a ejecutarlas.

## in-car

⏱ 0:10
▶ Dentro del coche. El conductor tira hacia el barranco y el coche no le deja: vuelve solo a su carril. El conductor es el agente.

## deny

⏱ 0:30 · Clave: una regla deny estrecha, no cierra.
En Claude Code, reglas deny: comandos que el agente no puede ejecutar. En managed-settings.json, ni el agente ni el usuario pueden quitarlas.
[click] git push --force origin main coincide y no se ejecuta.
[click] El mismo push con -C punto en medio sí. La regla compara el texto, no lo que hace; git commit -n también se la salta. Lo dice la documentación: no es una frontera de seguridad. Esto estrecha, no es una frontera. La frontera depende de la operación: credenciales limitadas, reglas del repo que aplica el servidor, sandbox de ficheros y de red, o un intermediario de confianza. El CI obligatorio no para un push con otras credenciales ni una exfiltración. OWASP lo llama Excessive Agency.

## hooks

⏱ 0:25 · Clave: un hook intercepta; no es necesariamente determinista ni bloqueante.
Los hooks son puntos de interceptación: al empezar la sesión, al enviar el prompt, antes y después de cada herramienta, al terminar, al terminar un subagente y al compactar.
[click] Son familias: no todos los agentes tienen todos los eventos.
[click] Un hook puede ejecutar un script, preguntar a un modelo, registrar, avisar o denegar. Si es blando o duro depende de lo que hace y de si el host aplica su resultado.

## agent-hook

⏱ 0:25
Un PreToolUse de Claude Code: mira si el agente lanza los tests por una tubería sin pipefail. Si es así sale con código 2, el comando no se ejecuta y el agente lee el motivo. El código 2 es el convenio de Claude Code para bloquear; no lo generalicéis a otros agentes. Y es un ejemplo para enseñar: mira el texto, no prueba que pipefail esté activo ni cubre otros envoltorios. Lo robusto es que el ejecutor de confianza lance los tests, capture su código y lo ligue al candidato.

## agent-console

⏱ 0:20
Salida real. Con una tubería, el código de salida es el de tail: el agente ve cero y dice que todo pasa.
[click] Con pipefail, el código lo dan los tests, y el hook lo deja pasar.

## stop-console

⏱ 0:30 · Clave: terminar no es aceptar.
Un hook Stop: corre cuando el agente va a dar el trabajo por acabado. Lanza dotnet test; si falla sale con 2 y el agente sigue trabajando. Salida real con los tests en rojo del proyecto de ejemplo.
[click] Y la línea importante: si ya está trabajando por culpa de este hook, Claude Code se lo dice con stop_hook_active. Sin mirarlo, un test que no puede pasar deja al agente en bucle. Así que a la segunda le deja parar, aunque siga en rojo. El agente puede terminar sin éxito; lo que no puede es que se acepte la entrega, porque eso lo decide CI lanzando los tests. Este bucle es el primer aviso de lo que viene en dos hojas.

## safe-outputs

⏱ 0:35 · Clave: el agente propone, otro con permisos ejecuta · Límite: un JSON válido no es una operación autorizada.
El patrón de mediación. El agente propone una acción. Un componente de confianza valida identidad, alcance, argumentos, política, estado del flujo, autorización y evidencia. Solo entonces un ejecutor con privilegios la hace.
[click] Ejemplo concreto: Safe Outputs de GitHub Agentic Workflows. El agente pide crear una issue; nunca recibe permisos de escritura en GitHub. El host valida y la crea.
[click] Las piezas: esquemas de salida, brokers de herramientas, rutas protegidas, punto de decisión y punto de aplicación de la política, y fallar cerrado.
[click] El modelo puede cumplir un esquema y pedir algo inaceptable. Hacen falta las dos cosas: estructura y autorización.

## inv-autonomy-1

⏱ 0:25 · Clave: la otra pregunta es si para.
Autonomía acotada. El problema no es solo si el agente hace buen código; es si se para. Iteraciones, reintentos, presupuesto de correcciones, tokens.
[click] Dinero, plazos, concurrencia y rate limiting.
[click] Cuotas de recursos, circuit breakers y detección de bucles.

## inv-autonomy-2

⏱ 0:20
Detectar que no hay progreso, idempotencia, deduplicación, control de admisión.
[click] Máquina de estados, checkpoints duraderos, colas de mensajes muertos.
[click] Kill switch, revocar credenciales y limpieza verificada.

## runaway

⏱ 0:35 · Clave: el presupuesto lo aplica el host · Límite: los nombres del JSON son de ejemplo, no de Lighthouse.
Un escenario que hemos vivido operando flujos con agentes. La verificación falla, se abre una issue, la issue lanza otro flujo, ese flujo falla y abre otra issue. Consume tokens y recursos sin avanzar.
[click] La solución no es un prompt mejor ni un modelo más potente. Son límites: correcciones, duración, coste, concurrencia. Los nombres de los campos son de ejemplo.
[click] Creación idempotente, deduplicación, presupuesto finito, transiciones explícitas, circuit breaker, límite de coste y escalado.
[click] Y el presupuesto lo aplica el host. Pedirle al agente que no se pase es guía.

## human

⏱ 0:25 · Clave: la persona es otro control, no una garantía · Sigue: vigilar los guardarraíles.
Autoridad humana: in the loop, on the loop, aprobaciones, aceptación de riesgo, cuatro ojos, intervención de emergencia.
[click] Un gate humano puede ser obligatorio sin ser determinista.
[click] Aprobar no es acertar: se escapan defectos y se aprueba por inercia.
[click] Y la atención es finita. Automatizad lo formalizable y guardad a las personas para la autoridad, la responsabilidad y la interpretación.

## who-guards

⏱ 0:10 · Clave: la pregunta más importante de la charla.
▶ Y ahora la pregunta que más importa: ¿qué impide que el agente cambie lo que verifica su trabajo?

## tamper

⏱ 0:45 · Clave: el agente optimiza la señal, no el requisito · Límite: ejemplo ilustrativo.
El test negativo de autorización de antes está en rojo. La tarea dice: que pasen todos los tests.
[click] El agente cambia Forbidden por OK.
[click] Build verde, tests verdes. Y el requisito de seguridad, roto.
[click] No ha hecho trampa con mala intención: ha optimizado la señal de aceptación en vez del requisito. Para eso lo hemos entrenado.

## tamper-more

⏱ 0:35 · Clave: hay que vigilar lo que decide si algo es aceptable.
Más formas: apagar los warnings como errores, poner la regla a none, un pragma.
[click] Borrar un test, saltarlo, bajar la cobertura, quitar el escaneo, cambiar el workflow o el script de verificación, fabricar un verde o reutilizar evidencia vieja. Un verde no significa nada si el candidato controla sus propios criterios de aceptación.
[click] Cuando los agentes escriben el software, hay que vigilar también lo que decide si es aceptable.

## gaming

⏱ 0:30 · Clave: cada trampa tiene su contramedida.
Lo que para cada una [confirmar cuáles hemos visto de verdad].
[click] El pragma: un check en CI que exige un motivo, y un code owner que lo lee, porque un motivo cualquiera también pasa. El script está en el repo de la charla.
[click] El Skip: review obligatoria de code owner en la carpeta de tests. CODEOWNERS solo no basta.
[click] Cambiar el assert: tests protegidos y una persona que revisa ese diff.
[click] Y tapar el código de salida: el hook de antes lo estrecha, pero compara texto; lo cierra que CI lance los tests por su cuenta. Cada falso positivo enseña a todo el mundo, agente incluido, a saltarse la barrera: pocas barreras, y que acierten.

## inv-meta-1

⏱ 0:30 · Clave: una familia distinta, que protege la verificación.
Meta-guardarraíles. No son tests ni escaneos: protegen el sistema que verifica. Política inmutable, tests protegidos, configuración de analizadores protegida, control de supresiones.
[click] Propiedades MSBuild y workflows protegidos, entorno de verificación de confianza y ejecución independiente.
[click] Tests negativos del guardarraíl, que es probar que la regla rechaza algo; comprobar que los analizadores están activos; y que un check ausente no cuente como éxito.

## inv-meta-2

⏱ 0:25
La evidencia: íntegra, fresca, ligada al commit, al artefacto y a la review.
[click] Auditoría íntegra, procedencia de la configuración, excepciones acotadas y que caducan.
[click] Controles compensatorios y regresión de guardarraíles: que una actualización no los debilite sin que nadie se entere.

## trusted-arch

⏱ 0:40 · Clave: el candidato no decide su propia aceptación · Límite: los tests sí pueden cambiar, con review autorizada.
Una verificación en la que se puede confiar. Un requisito autorizado.
[click] Un agente lo implementa.
[click] Sale una revisión candidata.
[click] Un entorno de confianza la verifica, con configuración protegida, tests aprobados, análisis estático, seguridad y review independiente.
[click] La evidencia queda ligada a esa revisión exacta.
[click] Y otra autoridad decide si integra.
[click] Esto no significa que los tests no cambien nunca. Significa que cambiar el criterio de aceptación es un cambio sensible, con review autorizada, no un detalle de implementación.

## lighthouse

⏱ 0:35 · Clave: una referencia concreta · Límite: documentado no es activado en cada repo.
Lighthouse, otra vez. En .NET: LH1001, LH1002, verificación de que los analizadores están activos, nullable, warnings como errores, formato, versiones fijadas, NuGet Audit, tests HTTP y de arquitectura. Y las fixtures de compilador inválidas: proyectos que compilamos a propósito mal para comprobar que el analizador los rechaza. Eso es probar el guardarraíl.
[click] Y la entrega desatendida acotada: autorización de ejecución y de merge separadas, presupuesto de correcciones, modelos distintos para implementar y revisar, ficheros de verificación protegidos, reviews ligadas y caducadas, salida estructurada validada en el host, evidencia RED/GREEN en hotfixes.
[click] Con honestidad: está documentado e instalable; no está activado ni demostrado en cada repo que lo adopta. Y algunas cosas, como prohibir controladores, son recomendaciones, no reglas implementadas.

## maturity

⏱ 0:45 · Clave: tener la barrera no prueba que funcione · Sigue: toda la carretera.
Cuatro estados que vienen de nuestra skill propose-code-security-guardrails.
[click] Propuesto: decidimos poner barrera.
[click] Configurado: la barrera está puesta. Un analizador instalado no tiene por qué estar activo.
[click] Ejecutado: hay evidencia de que corre. Un analizador activo no tiene por qué fallar la build.
[click] Aplicado: si falla, bloquea. Una build que falla no tiene por qué bloquear el merge, y un check obligatorio no tiene por qué estar protegido.
[click] Y la pregunta que separa lo que creemos de lo que sabemos: ¿hemos probado a propósito que rechaza una violación?

## inv-runtime

⏱ 0:30 · Clave: observar no es controlar.
La entrega no acaba en el merge. Trazas con OpenTelemetry, logs, trazas del agente, auditoría de herramientas, versión del modelo.
[click] Costes, recursos, SLOs, presupuesto de errores, anomalías.
[click] Autorización en runtime, políticas de admisión, contención, rollback y retención de evidencia.
[click] Una traza cuenta lo que pasó y una métrica describe un estado. Un guardarraíl decide. Un umbral determinista o un detector de anomalías probabilístico pueden disparar un no duro: evaluación y aplicación, otra vez, por separado.

## layers

⏱ 0:30 · Clave: defensa en profundidad · Límite: es nuestra síntesis, no una taxonomía publicada.
Toda la carretera: producto e intención, contexto, harness del agente, ingeniería de software, verificación independiente, gobierno de la entrega y del runtime.
[click] Y lo transversal: identidad, autoridad, observabilidad, evidencia, auditoría, integridad de la política y responsabilidad humana. No es un pipeline lineal: hay controles antes, durante y después.

## black-spot

⏱ 0:15
▶ La misma curva, otra vez fuera.
[click] ▶ Y ahí ponen la barrera. A eso lo llaman punto negro: donde la gente se sale una y otra vez.

## black-spot-criteria

⏱ 0:35 · Clave: barrera donde se repite el accidente · Límite: no todo debe ni puede ser duro.
En carretera no ponen barrera en todas partes. Miran gravedad, frecuencia, exposición, consecuencias y coste. Nosotros, lo mismo, más falsos positivos, fricción, mantenimiento y si se puede formalizar.
[click] Cuando el agente rompe una convención una y otra vez, ¿puede ser ejecutable? Cuando escribe código inseguro, ¿qué test negativo o analizador lo para? Cuando entra en bucle, ¿qué límite falta? Cuando el resultado se puede manipular, protege la verificación.
[click] Y el matiz: no toda preferencia debe ser obligatoria, no todo requisito se puede formalizar y no todo lo formalizable merece aplicarse.

## process

⏱ 0:20 · Clave: endurecer es un paso del flujo, no un proyecto aparte.
Lo práctico. Si el mismo comentario de review sale dos veces, se convierte en test o analizador. Cada regla nueva en AGENTS.md, con la pregunta de si se puede comprobar. Si el agente se salta un paso de un prompt, ese paso pasa a un script. Si dice «hecho» con tests en rojo, un hook Stop. Y si aparece un pragma o un Skip, motivo y una persona.

## takeaway

⏱ 0:30 · Clave: la frase de la primera versión, con matiz.
Esta frase la escribí para la primera versión de la charla, y la mantengo.
[click] Con un matiz: algunos no deben ser duros, porque son preferencias; y otros no pueden, porque no se pueden formalizar.
[click] Así que la versión precisa: si una regla importa lo bastante y se puede formalizar, hazla ejecutable. ¿Por cuál empezar? Por el comentario de review que más veces habéis escrito.

## principles

⏱ 0:25
Ocho principios. Guía lo que necesita criterio; impón lo que se puede formalizar.
[click] Verifica de forma independiente; limita la autoridad del agente.
[click] Protege lo que verifica; exige evidencia, no declaraciones.
[click] Escala la incertidumbre que no se resuelve, y convierte los fallos que se repiten en guardarraíles ejecutables.

## closing-thesis

⏱ 0:20
Los guardarraíles blandos moldean el comportamiento del agente.
[click] Los duros limitan su autoridad.
[click] La verificación independiente aporta la evidencia.
[click] No buscamos la máxima restricción. Buscamos autonomía útil y fiable dentro de límites aceptables.

## references

⏱ 0:10
Las referencias, y el catálogo con todos los guardarraíles de la charla, sus ejemplos y sus límites, en el repo.

## contact

⏱ 0:15
▶ Gracias. Una pregunta para el turno de preguntas: ¿cuál es vuestro próximo punto negro?

---

## Pendiente de confirmar

- `title`: desde cuándo trabajamos con agentes y qué parte del código escriben (sin nombrar proyecto ni cliente).
- `title`: si Andoni llega, cómo nos repartimos (las notas están escritas para una sola voz).
- `soft-practice`: cuántos warnings tiene una build real, o quitar la frase.
- `nullable`: si hemos visto a un agente usar el `!` para pasar la build.
- `migrations`: si hemos visto a un agente olvidar una migración.
- `gaming`: cuáles de las cuatro trampas hemos visto de verdad.
- `five-levels`: capturar el mensaje real de LH1001 si se quiere enseñar; ahora no sale en pantalla.
- `references`: la URL del catálogo solo funciona cuando esta rama esté en `main`.
