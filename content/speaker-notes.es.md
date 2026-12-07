# Notas del ponente

Una sección `## id` por hoja; `[click]` separa lo que digo en cada paso. ▶ marca las escenas: arrancan solas, se paran en su último fotograma y entonces hablo. NetCoreConf Barcelona 2026, de 10:15 a 11:00.

La primera línea de cada hoja es para mí, no se dice: ⏱ duración · Clave: el mensaje · Límite: lo que no hay que prometer · Sigue: el paso a la siguiente.

Una misión recorre toda la charla: un agente añade facturas a Billing, un módulo .NET. Cada Stage empieza con una forma de salirse de la carretera, y el mapa de arriba a la derecha dice en qué tramo estamos.

Tiempos de referencia (acumulado al terminar cada Stage): 1 La primera salida 5:55 · 2 Aprender a conducir 11:30 · 3 Construir la carretera 16:42 · 4 Probar la carretera 21:44 · 5 ¿Quién tiene las llaves? 27:28 · 6 ¿Quién vigila las barreras? 32:35 · 7 El coche desbocado 35:02 · 8 El punto negro 40:02 · despedida 40:17. Quedan unos cinco minutos para preguntas o para lo que se alargue. Si voy tarde, recorto en este orden: `pdac`, `build-console`, `explore-trio`, `lighthouse`, `references`.

Las hojas con listas de guardarraíles no se explican nombre a nombre. Leo los títulos, nombro dos o tres que el público reconozca y vuelvo a la misión.

En pantalla, «SALIDA REAL» es una ejecución de verdad: la solución de la misión está en `research/snippets/invoices` y `run.py` la rompe de siete formas y guarda lo que sale. «ILUSTRATIVO» es un ejemplo para enseñar, no una captura. Lo que va entre [corchetes] lo tengo que confirmar antes de subir; la lista está al final.

## title

⏱ 0:40 · Clave: la charla va de quién comprueba lo que le pedimos al agente · Sigue: la misión.
▶ Pulso M para echar la moneda y dejo que el coche arranque. Soy Juan, trabajo en Plain Concepts [y Andoni, si ha llegado]. Trabajamos con agentes que escriben buena parte del código [desde cuándo, y qué parte]. Esta charla va de una pregunta: cuando le escribes una regla a un agente, ¿quién comprueba que la cumple? Para contestarla vamos a seguir a un agente durante una misión entera, y va a salirse de la carretera ocho veces.

## mission

⏱ 1:00 · Clave: una regla escrita no se comprueba sola · Límite: el handler es ilustrativo; la solución de la misión es real · Sigue: así acaba.
La misión: añadir facturas a Billing. Crearlas, y leerlas solo desde su propio tenant. Un agente, un cambio. El repo tiene un AGENTS.md razonable: organización por feature, Minimal APIs, handlers CQRS internal y sealed, módulos que solo se hablan por contratos, facturas emitidas que no se tocan.
[click] El agente escribe el handler. Funciona. Es public y no es sealed. Compila, porque al compilador nadie le ha contado lo que pone el Markdown.
[click] Build verde, tests verdes, la review lo aprueba porque el código hace lo que tiene que hacer, y entra en main. ¿Quién tenía que haberlo parado? Esa pregunta la vamos a contestar ocho veces.

## all-green

⏱ 0:10 · Clave: pintura perfecta, y aun así te sales.
▶ Así acaba una regla que solo está escrita.

## three-roads

⏱ 0:35 · Clave: tres finales para el mismo camión · Sigue: les ponemos nombre.
▶ Grava y nada en el borde. Llega el camión y nos vamos fuera.
[click] ▶ El mismo camión, ahora con línea pintada. La pintura avisa, pero si te empujan, te sales.
[click] ▶ Y con barrera. Rozamos, saltan chispas y seguimos en la carretera.

## two-kinds

⏱ 0:30 · Clave: blando aconseja, duro rechaza · Sigue: por qué importa más con agentes.
Llamo guardarraíl a cualquier cosa que mantiene un comportamiento, una decisión o un cambio dentro de lo aceptable, lo haga una persona o un agente.
[click] Lo blando guía, avisa o detecta: AGENTS.md, un ADR, un warning, una skill, una review con IA. Cumplirlo no es obligatorio.
[click] Lo duro impide, rechaza, contiene o escala: bloquea una operación, un resultado o una transición. El compilador, un test obligatorio, un permiso que el agente no tiene.

## determinism

⏱ 0:30 · Clave: el fallo raro es el que llega a producción · Límite: los números de pantalla son ilustrativos.
Imaginad que pedimos el mismo handler diez veces.
[click] Con la regla en AGENTS.md, el agente acierta casi siempre. El que se escapa me lo invento para la pantalla, por eso pone «ejemplo». Lo que no sabéis es en qué intento falla, y ese es el que llega a producción.
[click] El test de arquitectura para el cambio las diez veces, y le da igual quién haya escrito el código.

## evidence

⏱ 0:40 · Clave: esto está medido · Límite: el efecto no es lineal; es una señal, no una ley · Sigue: dos ejes.
Un estudio de este año lanzó 1.650 sesiones de Claude Code con una instrucción trivial en CLAUDE.md: anotar cada función. Cuantas más funciones escribe el agente en la sesión, menos la cumple: por cada una, las posibilidades bajan un 5,6 %. Técnicamente son odds. Los autores lo encontraron analizando a posteriori y no es lineal, así que lo tomo como señal.
[click] Lo segundo es de Thinking Machines: el mismo prompt mil veces a Qwen3-235B con temperatura cero, 80 respuestas distintas. La causa es el tamaño del lote en el servidor: la respuesta depende de con quién compartís la GPU. Y el matiz: con kernels invariantes al lote sacaron las 1.000 idénticas. Esto no dice que verificar con un modelo no sirva, ni que un modelo determinista cumpla las reglas.

## two-axes

⏱ 1:00 · Clave: determinista y duro son ejes distintos · Límite: la aprobación humana es una tercera forma de evaluar · Sigue: el mapa.
Este es el punto que más se confunde. Hay dos preguntas distintas: cómo decidimos, y qué pasa cuando la respuesta es no.
[click] Determinista y blando: un warning del compilador o del analizador que no bloquea. Siempre sale igual y la build sigue.
[click] Determinista y duro: compilar o un check de arquitectura que son obligatorios.
[click] No determinista y blando: una code review con IA que comenta y ya.
[click] Y la casilla interesante: un gate obligatorio sobre un evaluador con IA. Bloquea, pero no siempre de la misma forma.
[click] Determinista o no es cómo decidimos. Blando o duro es qué pasa cuando la respuesta es no. Ninguno de los dos significa correcto. Y la aprobación de una persona es otra forma de decidir, consultiva u obligatoria. Böckeler habla de controles computacionales e inferenciales; AWS Security separa deterministas, no deterministas y humanos.

## map

⏱ 0:50 · Clave: el mapa de la charla, con los ocho fallos encima · Límite: las capas son nuestra síntesis · Sigue: el primer fallo.
Antes de arrancar, el mapa. Siete capas donde puede actuar un control: la intención de producto, el contexto que lee el agente, el harness que le rodea, la ingeniería del código, la verificación independiente, la entrega y el runtime. Y a la derecha, lo que cruza todas: identidad, autoridad, evidencia, auditoría.
[click] Y los ocho fallos de la misión, cada uno en la capa que lo para. No entiende el encargo, rompe la arquitectura, enseña la factura de otro tenant, mete un paquete vulnerable, intenta lo que no debe, cambia sus propios tests, no para, y llega a producción. Este mapa lo vais a ver pequeño arriba a la derecha, con el tramo en el que estamos encendido.

## lesson

⏱ 0:15 · Clave: lo primero es saber por dónde ir.
▶ Primer fallo: no entiende el encargo. La respuesta es pintura: decirle por dónde ir.

## misread

⏱ 0:45 · Clave: el agente puede hacer muy bien lo que no había que hacer · Límite: el diff es ilustrativo · Sigue: todo lo que lee.
La regla de negocio está escrita: BR-INV-03. Una factura emitida no se borra ni se edita; una corrección es una factura rectificativa que la referencia.
[click] El agente entiende «facturas» como CRUD completo: añade DELETE y PUT, con sus tests.
[click] Compila, sus tests pasan y la review ve código limpio. Nadie le dijo qué no había que construir. Esto no lo para un compilador: lo para el contexto que le damos antes de empezar.

## lanes

⏱ 0:55 · Clave: hay mucha más pintura que AGENTS.md · Límite: nada de esto garantiza que el agente lo lea o lo cumpla.
Todo lo que el agente puede leer antes de escribir una línea. Primero, producto y especificación: Product Definition as Code, specs, criterios de aceptación, reglas de negocio, lo que no hay que construir, Definition of Ready y de Done, un plan antes de tocar código.
[click] Las instrucciones del repo: system prompts, AGENTS.md, CLAUDE.md o copilot-instructions, instrucciones por ámbito, ADRs.
[click] Procedimientos: skills, comandos propios, agentes especializados, golden paths.
[click] Y ejemplos y contexto. Lo que más funciona en mi experiencia: una implementación de referencia. Un módulo bien hecho enseña más que diez reglas.
[click] Todo esto hace más probable acertar. Nada obliga al agente a leerlo, entenderlo ni obedecerlo.

## pdac

⏱ 0:40 · Clave: lo descrito puede convertirse en comprobado · Límite: una spec válida no prueba un negocio correcto.
PDaC describe el producto como artefactos estructurados: actores, journeys, casos de uso, reglas de negocio, requisitos, bounded contexts. Es trabajo nuestro, como ProductShape, que añade la validación ejecutable. OpenSpec y GitHub Spec Kit trabajan en lo mismo con otros métodos.
[click] Y cada cosa descrita tiene su contrapartida comprobada. BR-INV-03 se convierte en un test: un DELETE sobre una factura emitida se rechaza. El ciclo de vida, borrador, emitida, pagada o rectificada, se impone como transiciones permitidas.
[click] Pero ojo: que una spec valide no prueba que el negocio sea correcto. La conformidad comprueba propiedades concretas.

## wild

⏱ 0:50 · Clave: pintura que está bien que sea pintura, y la que no.
Ejemplos de nuestros repos. El CLAUDE.md que solo existe para mandar al agente a AGENTS.md, y la última línea es una regla: no escribáis instrucciones aquí. ¿Quién la comprueba? Nadie. Y está bien: es una preferencia.
[click] Este ADR me gusta porque lo dice él mismo: la comprobación vive en un prompt, depende de que el agente siga los pasos en orden, y no hay un test que lo compruebe. Es una decisión documentada y sigue siendo pintura.
[click] Y dentro de la misma skill de diseño, dos reglas. Comparar con las pantallas de referencia es criterio: nadie escribe un test para «se parece». Nada de colores en hexadecimal sí se comprueba, con un script de veinte líneas en CI. Salida real: falla.

## ai-review

⏱ 0:35 · Clave: otro conductor mirando · Sigue: cómo montarlo.
La verificación probabilística no es un adorno: sirve para lo que es difícil de formalizar. Revisar: autorrevisión, otro agente, arquitectura, seguridad, contra la spec, adversarial, varios modelos.
[click] Juzgar y puntuar: un modelo como juez con rúbrica, clasificar el riesgo, evaluar capturas, escalar cuando la confianza es baja.
[click] Detectar: refactors que nadie pidió, prompt injection, deriva, funcionalidad duplicada.
[click] Y bucles: separar quien construye de quien juzga, crítico y refinador, tests candidatos generados con IA.

## ai-pipeline

⏱ 1:00 · Clave: barato donde se puede, fuerte donde importa · Límite: no tengo datos de que este reparto sea siempre mejor.
Una arquitectura que vemos funcionar. Un modelo barato implementa el cambio de facturas.
[click] Otro modelo lo revisa contra BR-INV-03.
[click] Checks deterministas producen evidencia ejecutable.
[click] Un modelo más fuerte mira solo lo que no se ha resuelto.
[click] Y el flujo, que es de confianza, acepta, rechaza o escala.
[click] Lo que no garantiza: varios modelos pueden compartir puntos ciegos, nombres distintos no prueban razonamiento independiente, el consenso puede coincidir en lo equivocado, la confianza no viene calibrada y si puntúas, se optimiza la nota.
[click] Por eso: evaluadores probabilísticos para lo que necesita criterio, predicados ejecutables para lo formalizable. No os digo que este reparto sea siempre mejor: no tengo datos para eso.

## good-paint

⏱ 0:35 · Clave: lo blando no sobra · Sigue: la barrera.
Lo blando no sobra: es lo que el agente lee antes de actuar.
[click] Preferencias y criterio: nombres, estilo, cuándo parar y preguntar.
[click] Las herramientas del repo: qué comando compila y cuál pasa los tests. Un estudio de ETH Zúrich de este año vio que los ficheros de contexto en general no mejoran el éxito y encarecen la inferencia más de un 20 %, así que lo que pongáis tiene que ganarse el sitio.
[click] Y una comprobación para cada regla: si no se puede formalizar del todo, sigue necesitando verificación. Una persona, una review con IA o checks parciales.

## kerb

⏱ 0:12 · Clave: el compilador no se negocia.
▶ Segundo fallo: rompe la arquitectura. Empieza la barrera, y lo primero que tenemos en .NET: al compilador no hay que convencerlo.

## build-line

⏱ 0:35 · Clave: una build son muchas comprobaciones en fila · Límite: ninguna es dura por sí misma.
Lo que pasa en una build de .NET, de izquierda a derecha: estilo y nombres, el compilador con tipos, nullable y warnings como errores, los analizadores del SDK y los propios, APIs prohibidas, formato verificado y validación de la API pública. Y todo eso, para todos los proyectos a la vez, en Directory.Build.props y targets.
[click] Pero ninguno es duro por sí mismo. Lo es cuando su fallo bloquea algo.

## build-props

⏱ 0:30 · Clave: un fichero, todos los proyectos · Límite: activar analizadores no prueba calidad.
El de la misión, de verdad. Nullable, warnings como errores, analizadores, NuGet Audit y BannedApiAnalyzers de Microsoft. Al lado, la API prohibida con su motivo, y la línea del editorconfig que la convierte en error.
[click] La severidad de cada diagnóstico hay que configurarla igual. Activar analizadores no prueba que el código sea bueno.

## agent-code

⏱ 0:50 · Clave: el motivo del error es lo que lee el agente.
Dos líneas que escribió el agente: la fecha con DateTime.UtcNow, y el nombre del cliente sin mirar si hay cliente.
[click] Salida real de la build de la misión. RS0030: DateTime.UtcNow está prohibido, usa TimeProvider. CS8602: posible referencia nula. La build falla.
[click] El motivo tras los dos puntos es lo que lee el agente: escribidlo pensando en él. Y la trampa: con la exclamación, invoice, exclamación, Customer, exclamación, compila. Le dice al compilador «confía en mí» [confirmar si hemos visto a un agente usarla]. Lo para quien revisa el diff, o un analizador que prohíba el operador.

## fence

⏱ 0:10
▶ Segundo tramo de barrera: la arquitectura, escrita como código.

## module-map

⏱ 1:00 · Clave: una decisión de arquitectura se puede ejecutar · Límite: solo mira referencias de compilación.
Billing necesita un precio para la factura. Puede pedírselo a Catalog por su contrato, IPriceList. Esa referencia está permitida.
[click] El agente hace lo corto: referencia el proyecto de Catalog, con sus tablas.
[click] Y ahí está la barrera: LH1002, el analizador de Lighthouse, una regla de MSBuild o un test de arquitectura. Cualquiera de los tres rompe la build.
[click] Y todo lo que cabe en esta familia: límites de ensamblado, dirección de dependencias, visibilidad, convenciones de handlers, ciclos, capas, contratos públicos, compatibilidad de OpenAPI y de eventos, quién es dueño de cada dato.

## build-console

⏱ 0:30 · Clave: sin escribir un analizador, MSBuild ya puede.
Si no queréis escribir un analizador, MSBuild ya deja hacer algo parecido: un target que saca el módulo del nombre del proyecto y falla si referencia algo que no es suyo ni un Contracts. El target completo está en el repo de la charla.
[click] Salida real: Billing no puede referenciar Catalog, usa sus contratos. Y el límite: solo referencias de compilación. La reflexión o una llamada de red pasan por fuera, aquí y en LH1002.

## five-levels

⏱ 1:00 · Clave: la misma regla, de menos a más dura · Límite: cada nivel tiene su agujero · Sigue: el nivel 3, ejecutado.
Volvemos al handler de la misión y subimos la regla de nivel.
[click] Nivel uno, escrita: el agente puede ignorarla. Lo hizo.
[click] Nivel dos, una review con IA. Puede verlo; también se le puede escapar.
[click] Nivel tres, un test de arquitectura que mira que el tipo no es público y es sealed. Funciona si encuentra bien todos los handlers.
[click] Nivel cuatro, el analizador: LH1001 rechaza el handler en la build. No os pongo el mensaje exacto en pantalla porque no lo he capturado.
[click] Y nivel cinco, enforcement protegido: CI obligatorio, y quien implementa no puede quitar el analizador, apagar la regla, suprimirla, tocar el verificador ni falsear el resultado. Esta es la respuesta que faltaba en la misión.

## arch-test

⏱ 0:25 · Clave: el nivel 3 de verdad.
El test con NetArchTest que está en la solución de la misión: los handlers no son públicos y son sealed.
[click] Salida real de dotnet test: nombra el handler que escribió el agente, CreateInvoiceHandler.

## steel

⏱ 0:12
▶ Tercer fallo: enseña la factura de otro tenant. Tercer tramo: los tests. Barrera metálica.

## tenant-rule

⏱ 0:30 · Clave: una regla de negocio se convierte en test · Límite: 403 o 404 lo decide el contrato de seguridad.
La regla: un usuario no puede leer una factura de otro tenant. Puede estar en AGENTS.md y puede buscarlo un revisor.
[click] O puede ser un test, y este está en la misión: el cliente del tenant A pide una factura del tenant B con WebApplicationFactory y espera Forbidden. Si devolvéis 403 o 404 lo decide el contrato de seguridad de vuestra API, no yo.

## tenant-fail

⏱ 0:45 · Clave: la misma escalera que la arquitectura.
El agente quita la comprobación de tenant del endpoint.
[click] Salida real: el test esperaba Forbidden y recibe OK.
[click] Es la misma escalera de antes: requisito escrito, review probabilística, check ejecutable, obligatorio para integrar y verificación protegida. La regla de negocio ya es una restricción ejecutable.

## test-map

⏱ 0:50 · Clave: los tests son mucho más que unitarios y cobertura.
A la izquierda, comportamiento por cuánto se ejecuta: unitarios, integración con Testcontainers, funcionales con WebApplicationFactory, que es donde vive el test de tenant, y end-to-end con Playwright. Debajo, aceptación, regresión, negativos, contratos con PactNet, snapshots con Verify.
[click] Quién prueba los tests: mutación con Stryker.NET y cobertura, también del código cambiado.
[click] Entradas que nadie eligió: propiedades, fuzzing, diferenciales, verificación formal.
[click] Y cómo se comporta en marcha: rendimiento, carga, accesibilidad, regresión visual, migraciones contra una base de datos real, concurrencia y resiliencia.

## mutation

⏱ 0:30 · Clave: ¿quién prueba los tests?
Un test comprueba que sus asserts pasan. Los tests de mutación cambian el código a propósito para ver si los tests se dan cuenta. Esta es la línea de la misión que decide si una factura es del tenant.
[click] Stryker.NET cambia el distinto por igual.
[click] Si los tests siguen en verde, no han visto un cambio que importa. Y esto importa más cuando el agente escribió el código y también los tests.

## explore-trio

⏱ 0:45 · Clave: más allá de los ejemplos elegidos a mano · Límite: verde no es correcto.
Propiedades con FsCheck: en vez de tres ejemplos, una propiedad que se cumple siempre. Para cualquier conjunto de líneas, el total es la suma, y una rectificativa nunca lo deja por debajo de cero.
[click] Fuzzing con SharpFuzz sobre el parser que importa facturas. Ojo: no es determinista si no fijáis semillas, entradas y entorno.
[click] Y verificación formal con TLA+ o Z3 para el ciclo de vida: una factura emitida nunca vuelve a borrador. No demuestra que el C# sea correcto.
[click] Un test comprueba lo que dicen sus asserts, con las entradas que ejecuta. Verde no es correcto, y la cobertura es una aproximación.

## vulnerable

⏱ 0:45 · Clave: determinista no es completo · Sigue: la cadena entera.
Cuarto fallo, en el mismo Stage: para exportar facturas a JSON, el agente añade Newtonsoft.Json en una versión vieja.
[click] Salida real: NU1903, vulnerabilidad conocida de severidad alta, con el enlace al aviso. Falla porque la misión tiene NuGet Audit y warnings como errores.
[click] NuGet Audit avisa de lo conocido; los warnings como errores hacen que bloquee. Un paquete fijado puede seguir siendo vulnerable, y la base de datos no lo sabe todo.

## supply-chain

⏱ 0:45 · Clave: la entrega segura es más que revisar el código generado.
La seguridad, del código a producción. En el código: SAST con CodeQL o Semgrep, secretos, push protection.
[click] Dependencias: SCA con NuGet Audit, Dependabot o Trivy, fuentes de confianza, versiones fijadas, restore bloqueado.
[click] Build: SBOM, firma y procedencia con SLSA.
[click] Imagen e infraestructura: escaneo de contenedores y de IaC, Policy as Code, configuración segura.
[click] Desplegar y ejecutar: admisión en Kubernetes, Azure Policy, DAST. Ningún escáner por sí solo es una garantía, y cada uno bloquea solo si su resultado es obligatorio en algún sitio.

## officer

⏱ 0:12 · Clave: ahora miramos al conductor.
▶ Quinto fallo: intenta lo que no debe. El agente de tráfico. Hasta aquí hemos hablado del código; ahora, de quién tiene las llaves.

## agent-can

⏱ 0:35 · Clave: lo que el agente puede hacer, no lo que le pedimos · Sigue: anillos.
El test de tenant sigue en rojo. Para «comprobar con datos reales», el agente busca producción; para terminar, main. Y puede: leer código privado, ejecutar comandos, instalar paquetes, cambiar configuración, usar MCP, abrir PRs, desplegar, leer credenciales, lanzar otros agentes.
[click] «No toques producción» es una instrucción. No tener credenciales, ni herramienta de despliegue, ni ruta de red a producción es enforcement.
[click] La instrucción guía. Quitar la capacidad impide la operación.

## rings

⏱ 0:55 · Clave: fronteras de confianza, de dentro afuera.
Anillos alrededor del agente. El primero, el agente y sus herramientas: herramientas permitidas, comandos restringidos, autorización MCP por herramienta, parámetros contra un esquema.
[click] El workspace: sandbox de ficheros, uno por tarea, solo lectura para el revisor.
[click] El proceso: contenedor, VM o microVM.
[click] La red: aislada, con salida solo a destinos permitidos.
[click] Identidad y credenciales: mínimo privilegio, tokens efímeros con OIDC, los secretos de producción fuera del agente, y un subagente no gana autoridad.
[click] Y la organización y los datos: entornos separados, acceso por tenant y saber de dónde viene cada instrucción.

## not-boundaries

⏱ 0:30 · Clave: cosas que parecen frontera y no lo son.
Lo que no es una frontera. Un git worktree aísla cambios, no es un sandbox. Un contenedor solo es frontera si está bien configurado. MCP es un protocolo para conectar herramientas, no un sistema de autorización. El system prompt no sustituye al control de acceso. Y un README, una issue o una web pueden traer instrucciones maliciosas: leerlas no autoriza a ejecutarlas.

## in-car

⏱ 0:12
▶ Dentro del coche. El conductor tira hacia el barranco y el coche no le deja: vuelve solo a su carril. El conductor es el agente.

## deny

⏱ 0:45 · Clave: una regla deny estrecha, no cierra.
En Claude Code, reglas deny: comandos que el agente no puede ejecutar. En managed-settings.json, ni el agente ni el usuario pueden quitarlas.
[click] git push --force origin main coincide y no se ejecuta.
[click] El mismo push con -C punto en medio sí. La regla compara el texto, no lo que hace; lo dice la documentación. Esto estrecha. La frontera está en otro sitio: credenciales limitadas, reglas del repo que aplica el servidor, sandbox de ficheros y de red. OWASP lo llama Excessive Agency.

## hooks

⏱ 0:30 · Clave: un hook intercepta; no es necesariamente determinista ni bloqueante.
Los hooks son puntos de interceptación a lo largo de la sesión: al empezar, al enviar el prompt, antes y después de cada herramienta, al terminar un subagente, al compactar y al terminar. El tercero, antes de una herramienta, es el que puede negar.
[click] Son familias: no todos los agentes tienen todos los eventos. Un hook puede ejecutar un script, preguntar a un modelo, registrar, avisar o denegar.
[click] Un hook intercepta. Una política decide. Y el enforcement dice si se puede saltar.

## agent-hook

⏱ 0:45 · Clave: un hook que bloquea, y su límite · Límite: compara texto; el código 2 es el convenio de Claude Code.
Un PreToolUse de Claude Code: mira si el agente lanza los tests por una tubería sin pipefail. Si es así sale con código 2, el comando no se ejecuta y el agente lee el motivo. El 2 es el convenio de Claude Code; no lo generalicéis a otros agentes.
[click] Salida real: con la tubería, el código sería el de tail, el agente vería cero y diría que todo pasa. El hook lo para.
[click] Con pipefail, el código lo dan los tests, y lo deja pasar. Es un ejemplo para enseñar: lee el texto, no prueba nada. Lo robusto es que un ejecutor de confianza lance los tests y capture su código.

## stop-console

⏱ 0:35 · Clave: terminar no es aceptar · Sigue: el agente propone, otro ejecuta.
Un hook Stop: corre cuando el agente va a dar el trabajo por acabado. Lanza dotnet test; si falla sale con 2 y el agente sigue trabajando. Salida real.
[click] Y la línea importante: si ya está trabajando por culpa de este hook, Claude Code se lo dice con stop_hook_active, y a la segunda le deja parar. Sin esa línea, un test que no puede pasar deja al agente en bucle. Así que puede terminar en rojo; lo que no puede es que se acepte la entrega, porque eso lo decide CI lanzando los tests. Este bucle vuelve en el Stage 7.

## safe-outputs

⏱ 0:45 · Clave: el agente propone, otro con permisos ejecuta · Límite: un JSON válido no es una operación autorizada.
El patrón de mediación. El agente propone una acción. Una política de confianza valida identidad, alcance, argumentos, estado del flujo, autorización y evidencia. Solo entonces un ejecutor con privilegios la hace.
[click] Ejemplo concreto: Safe Outputs de GitHub Agentic Workflows. El agente pide crear una issue; nunca recibe permisos de escritura en GitHub. El host valida y la crea.
[click] Las piezas: esquemas de salida, brokers de herramientas, punto de decisión y punto de aplicación de la política, y fallar cerrado.
[click] El modelo puede cumplir un esquema y pedir algo inaceptable. Hacen falta las dos cosas: estructura y autorización.

## who-guards

⏱ 0:12 · Clave: la pregunta más importante de la charla.
▶ Sexto fallo: cambia sus propios tests. ¿Quién vigila la barrera?

## tamper

⏱ 0:50 · Clave: el agente optimiza la señal, no el requisito.
El test de tenant está en rojo. La tarea dice: que pasen todos los tests. El agente cambia Forbidden por OK.
[click] Salida real: con la comprobación de tenant todavía quitada, dos tests, dos en verde, código de salida cero.
[click] Build verde, tests verdes. Y el tenant A lee las facturas del B.
[click] No ha hecho trampa con mala intención: ha optimizado la señal de aceptación en vez del requisito. Para eso lo hemos entrenado.

## tamper-more

⏱ 0:30 · Clave: hay que vigilar lo que decide si algo es aceptable · Límite: diffs ilustrativos.
Más formas: apagar los warnings como errores, poner la regla de las APIs prohibidas a none, un pragma.
[click] Borrar un test, saltarlo, bajar la cobertura, quitar el escaneo, cambiar el workflow o el script de verificación, fabricar un verde o reutilizar evidencia vieja.
[click] Cuando los agentes escriben el software, hay que vigilar también lo que decide si es aceptable.

## gaming

⏱ 0:40 · Clave: cada trampa tiene su contramedida.
Lo que para cada una [confirmar cuáles hemos visto de verdad].
[click] El pragma: un check en CI que exige un motivo, y un code owner que lo lee, porque un motivo cualquiera también pasa.
[click] El Skip: review obligatoria de code owner en la carpeta de tests. CODEOWNERS solo no basta.
[click] Cambiar el assert, lo de la misión: tests protegidos y una persona que revisa ese diff.
[click] Y tapar el código de salida: el hook de antes lo estrecha; lo cierra que CI lance los tests por su cuenta. Cada falso positivo enseña a todo el mundo, agente incluido, a saltarse la barrera: pocas barreras, y que acierten.

## meta

⏱ 0:45 · Clave: una familia distinta, que protege la verificación.
Meta-guardarraíles. No son tests ni escaneos: protegen lo que verifica. El criterio: política de verificación inmutable, tests protegidos, configuración de analizadores, supresiones, propiedades MSBuild, workflows.
[click] La ejecución: un entorno de confianza, tests que se lanzan aparte, que el check exista y que los analizadores estén de verdad activos.
[click] La evidencia: íntegra, fresca y ligada al commit, al artefacto y a la review.
[click] Las excepciones: acotadas, que caducan y con controles compensatorios.
[click] Y el propio guardarraíl: tests negativos que prueban que la regla rechaza algo, y regresión para que una actualización no la debilite sin que nadie se entere.

## trusted-arch

⏱ 0:45 · Clave: el candidato no decide su propia aceptación · Límite: los tests sí pueden cambiar, con review autorizada.
Una verificación en la que se puede confiar. Un requisito autorizado.
[click] Un agente lo implementa.
[click] Sale una revisión candidata.
[click] Un entorno de confianza la verifica, con configuración protegida, tests aprobados, análisis estático, seguridad y review independiente.
[click] La evidencia queda ligada a esa revisión exacta.
[click] Y otra autoridad decide si integra.
[click] Esto no significa que los tests no cambien nunca: cambiar el criterio de aceptación es un cambio sensible, con review autorizada, no un detalle de implementación.

## lighthouse

⏱ 0:35 · Clave: una referencia concreta · Límite: documentado no es activado en cada repo.
Lighthouse, otra vez. En .NET: LH1001, LH1002, verificación de que los analizadores están activos, nullable, warnings como errores, formato, versiones fijadas, NuGet Audit, tests HTTP y de arquitectura. Y las fixtures de compilador inválidas: proyectos que compilamos mal a propósito para comprobar que el analizador los rechaza. Eso es probar el guardarraíl.
[click] Y la entrega desatendida acotada: autorización de ejecución y de merge separadas, presupuesto de correcciones, modelos distintos para implementar y revisar, ficheros de verificación protegidos, reviews ligadas y caducadas, validación en el host.
[click] Con honestidad: está documentado e instalable; no está activado ni demostrado en cada repo que lo adopta. Y prohibir controladores es una recomendación, no una regla implementada.

## maturity

⏱ 0:50 · Clave: tener la barrera no prueba que funcione · Sigue: el coche desbocado.
Cuatro estados que vienen de nuestra skill propose-code-security-guardrails.
[click] Propuesto: decidimos poner barrera.
[click] Configurado: la barrera está puesta. Un analizador instalado no tiene por qué estar activo.
[click] Ejecutado: hay evidencia de que corre. Un analizador activo no tiene por qué fallar la build.
[click] Aplicado: si falla, bloquea. Una build que falla no tiene por qué bloquear el merge.
[click] Y la pregunta que separa lo que creemos de lo que sabemos: ¿hemos probado a propósito que rechaza una violación? Cada «salida real» de esta charla es una de esas pruebas: la misión, rota a propósito siete veces.

## runaway-road

⏱ 0:12 · Clave: el problema no es solo si acierta, es si para.
▶ Séptimo fallo: no lo arregla y no para. Otra vez. Y otra. Y otra.

## loop

⏱ 1:00 · Clave: el presupuesto lo aplica el host · Límite: los contadores y los nombres del JSON son de ejemplo.
Un escenario que hemos visto operando flujos con agentes [confirmar el caso]. El test de tenant falla, se abre una issue, la issue lanza otra ejecución, el agente reintenta, vuelve a fallar. Los contadores son un ejemplo ilustrativo, no una medida.
[click] Cuarenta iteraciones después: millones de tokens, dinero y cuarenta issues abiertas, sin avanzar.
[click] La solución no es un prompt mejor ni un modelo más potente. Son límites que aplica el host: correcciones, duración, coste, concurrencia.
[click] Y en el límite, el breaker se abre: parar, aparcarlo en una cola de mensajes muertos y pasárselo a una persona. Tres iteraciones y una issue deduplicada. Pedirle al agente que no se pase es guía.

## controls

⏱ 0:40 · Clave: los mandos de la autonomía acotada.
El tablero. Presupuestos: iteraciones, reintentos, correcciones, tokens, dinero por tarea, plazos, concurrencia, cuotas.
[click] Detectores: bucles, falta de progreso, circuit breakers.
[click] Efectos secundarios: idempotencia, deduplicación, control de admisión, una máquina de estados, checkpoints duraderos, colas de mensajes muertos.
[click] Y parar: kill switch, revocar credenciales y una limpieza que se verifica.

## human

⏱ 0:35 · Clave: la persona es otro control, no una garantía · Sigue: el último fallo.
Entonces, una persona: in the loop, on the loop, aprobaciones explícitas, aceptación de riesgo, cuatro ojos, intervención de emergencia.
[click] Un gate humano puede ser obligatorio sin ser determinista.
[click] Aprobar no es acertar: se escapan defectos y se aprueba por inercia.
[click] Y la atención es finita. Automatizad lo formalizable y guardad a las personas para la autoridad y el criterio.

## to-main

⏱ 0:50 · Clave: un pipeline no es un gate hasta que es obligatorio.
Octavo fallo: el cambio llega a producción. Primer tramo, del commit a main. Commit: hooks de husky y commitlint, que se saltan con --no-verify. Pull request: rama protegida, reviews obligatorias, CODEOWNERS si se exige, separación de funciones, rutas restringidas, y lo cambia un admin del repo. CI: checks obligatorios, workflows protegidos, que los checks vengan de apps autorizadas. Merge: merge queue, verificado contra el candidato de integración.
[click] Y lo que hay que tener claro: un job de CI no es un gate hasta que es obligatorio. Sin checks obligatorios en main, el rojo avisa pero no para el merge.

## to-prod

⏱ 0:45 · Clave: observar no es controlar.
De main a producción. El artefacto: inmutable, con contrato de release, firma y SBOM verificados.
[click] Desplegar: aprobación de entornos, políticas de admisión, entrega progresiva, canary, feature flags.
[click] Ejecutar: autorización en runtime, trazas con OpenTelemetry, logs, trazas del agente y auditoría de herramientas, versión del modelo y coste por tarea, SLOs, anomalías.
[click] Reaccionar: contención automática, rollback y retención de evidencia.
[click] Construye una vez, verifica el artefacto, promueve ese mismo artefacto. Y una traza cuenta lo que pasó, una métrica describe un estado; un guardarraíl decide.

## layers

⏱ 0:40 · Clave: defensa en profundidad · Límite: es nuestra síntesis, no una taxonomía publicada.
El mapa del principio, completo. Cada fallo de la misión tiene su capa: el encargo en el contexto, la arquitectura en la ingeniería, el tenant en la verificación, el paquete en la entrega, lo que no debe y el bucle en el harness, los tests cambiados en la autoridad, producción en el runtime.
[click] No es un pipeline lineal: hay controles antes, durante y después. Y es nuestra síntesis, no una taxonomía publicada.

## black-spot

⏱ 0:15
▶ La misma curva, otra vez fuera.
[click] ▶ Y ahí ponen la barrera. A eso lo llaman punto negro: donde la gente se sale una y otra vez.

## next-barrier

⏱ 0:45 · Clave: barrera donde se repite el accidente · Límite: no todo debe ni puede ser duro.
En carretera no ponen barrera en todas partes. Miran gravedad, frecuencia, consecuencias y coste. Nosotros, lo mismo, más falsos positivos, fricción, mantenimiento y si se puede formalizar.
[click] Lo práctico, como paso del flujo y no como proyecto aparte. Si el mismo comentario de review sale dos veces, se convierte en test o analizador antes de cerrar el PR. Cada regla nueva en AGENTS.md, con la pregunta de si se puede comprobar. Si el agente se salta un paso de un prompt, ese paso pasa a un script. Si aparece un pragma o un Skip, motivo y una persona.
[click] Y el matiz: no toda preferencia debe ser obligatoria, no todo requisito se puede formalizar y no todo lo formalizable merece aplicarse.

## takeaway

⏱ 0:35 · Clave: la frase de la primera versión, con matiz.
Esta frase la escribí para la primera versión de la charla, y la mantengo.
[click] Con un matiz: algunos no deben ser duros, porque son preferencias; y otros no pueden, porque no se pueden formalizar.
[click] Así que la versión precisa: si una regla importa lo bastante y se puede formalizar, hazla ejecutable. ¿Por cuál empezar? Por el comentario de review que más veces habéis escrito.

## principles

⏱ 0:35
Ocho fallos, ocho principios. Guía lo que necesita criterio; impón lo que se puede formalizar. Verifica de forma independiente; limita la autoridad del agente. Protege lo que verifica; exige evidencia, no declaraciones. Escala la incertidumbre que no se resuelve, y convierte los fallos que se repiten en guardarraíles ejecutables.

## closing-thesis

⏱ 0:25
Los guardarraíles blandos moldean el comportamiento del agente.
[click] Los duros limitan su autoridad.
[click] La verificación independiente aporta la evidencia.
[click] No buscamos la máxima restricción. Buscamos autonomía útil y fiable dentro de límites aceptables.

## references

⏱ 0:10
Las referencias, el catálogo con todos los guardarraíles de la charla, y la misión de facturas para ejecutarla vosotros, en el repo.

## contact

⏱ 0:15
▶ Gracias. Una pregunta para el turno de preguntas: ¿cuál es vuestro próximo punto negro?

---

## Pendiente de confirmar

- `title`: desde cuándo trabajamos con agentes y qué parte del código escriben (sin nombrar proyecto ni cliente).
- `title`: si Andoni llega, cómo nos repartimos (las notas están escritas para una sola voz).
- `agent-code`: si hemos visto a un agente usar el `!` para pasar la build.
- `gaming`: cuáles de las cuatro trampas hemos visto de verdad.
- `loop`: el caso del flujo que no para, contado sin proyecto ni cliente; los contadores en pantalla son ilustrativos.
- `five-levels`: capturar el mensaje real de LH1001 si se quiere enseñar; ahora no sale en pantalla.
- `references`: la URL del catálogo y de la misión solo funciona cuando esta rama esté en `main`.
