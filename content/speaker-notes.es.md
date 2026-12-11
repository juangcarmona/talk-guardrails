# Notas del ponente

40 minutos de charla y 5 de preguntas.

## event-cover
⏱ 0:40 · ¿Qué guardarraíles tiene ya vuestro repo? Pensad en el último cambio que se quedó esperando en una PR. Guardad ese ejemplo.

## sponsors
⏱ 0:30 · Agradece a NetCoreConf y a los patrocinadores. Avanza al coche.

## title
⏱ 0:50 · Con el coche parado: «Le pido un cambio al agente. Dos minutos después tengo un diff y una build verde. ¿Qué sé ya de ese cambio?». Pulsa M, deja que arranque y sigue hasta la curva.

## three-roads
⏱ 2:00 · Deja entrar el camión. Espera al golpe antes de hablar. «La vamos a tomar otra vez. Lo único que vamos a cambiar es la carretera».
[click] Señala la línea y la señal triangular con el coche inclinado. Es la P-30 de escalón lateral: a la derecha hay un desnivel. Un STOP también da una orden muy clara. El conductor puede seguir de largo. Deja que se vea la caída.
[click] Mismo camión, mismo volantazo. Ahora se oyen casi las chispas. La valla te indica dónde acaba el carril y te contiene cuando llegas a él.

## definition
⏱ 0:40 · En el repo también hay un límite: lo que el equipo acepta que entre. Una instrucción ayuda a mantenerse dentro. Una protección puede intervenir al cruzarlo. Vamos a poner nombre a las dos cosas.

## two-kinds
⏱ 2:50 · Blandos. La pintura y la señal me dan suficiente información para corregir el rumbo. ¿Quién tiene que reaccionar? El que conduce.
[click] Duros. Cuando alcanzo el acero, la barrera interviene. En software conviene precisar el paso: compilar, crear el commit, integrar o ejecutar un comando.
[click] El agente puede leer dos veces el mismo diff y discrepar consigo mismo. Encuentra una consulta sospechosa. Un workflow publica su comentario y podemos seguir. Otro deja la PR pendiente de revisión en cuanto recibe ese veredicto. ¿Quién ha hecho el juicio? ¿Quién ha parado el merge?
[click] Una persona revisa el mismo cambio y aplica su criterio. Si CODEOWNERS le pide una revisión, puede comentar. Si la rama exige su aprobación, la PR espera. Lo mismo pasa con el visto bueno de QA antes de una release.
[click] Con el mismo código y la misma configuración, el compilador detecta el mismo posible nulo. CS8602 puede avisarme todas las veces y dejarme compilar todas las veces. Si cambio la severidad, ese diagnóstico detiene la build. Kerman me ponía otro ejemplo. Un script mira las rutas del diff. Si alguien toca el test de acceso a facturas, puede avisar en la PR o exigir que lo revise su responsable antes del merge. El script reconoce el fichero. ¿Qué ha cambiado dentro? Guardad esa pregunta para la 21. «Do good engineering, add AI». Si el viernes desplegábamos un ZIP a mano y no teníamos tests, el agente puede prepararlo más deprisa. ¿Cómo sabemos qué va dentro?

## guidance
⏱ 2:00 · «Lee la issue #42». Al empezar, el modelo tiene el prompt del sistema, mi petición y el historial que conserva el arnés. Según la configuración, también recibe instrucciones del repo, descripciones de tools y metadatos de las skills descubiertas, como nombre y descripción. De la issue, por ahora, tiene el número.
[click] Si tiene acceso al gestor, puede consultar la issue. El gestor devuelve «Rechazar pedidos vacíos» y ese requisito entra en el contexto. Igual con el código: puede abrir un archivo o consultar CodeGraph si está conectado y tiene permiso. Abrirá un ADR pertinente si existe, las instrucciones completas de una skill cuando la seleccione o la spec si trabajamos con SDD y la tarea lo pide. Pasemos a una instrucción concreta del repo: dejar EF Core fuera del controlador.

## written
⏱ 1:30 · Le damos una regla al agente. Luego seguimos hablando, abre ficheros, ejecuta comandos… El contexto crece y a veces pierde de vista aquella regla. En Plain teníamos un proyecto hecho con spec-driven development. Fue un poco la semilla de lo que hoy es nuestra plataforma agéntica. Un día entré a mirarlo por casualidad. Abrías la solución y tenía muy buena pinta: los proyectos, las carpetas, todo organizado por vertical slices. Luego abrí los ficheros. En uno había varias clases de modelo juntas; en otro me encontré un mapeo que tomaba un atajo. Eso, mirando el árbol de carpetas, se me había pasado. Tuve que ponerme el gorro de desarrollador, que cada vez llevo menos tiempo puesto. Os pongo un ejemplo que seguro que os suena. En este repo le hemos pedido al agente que deje la persistencia en infraestructura.
[click] Mirad qué recibe el controlador por el constructor: OrdersDbContext. Y unas líneas más abajo ya está consultando los pedidos. ¿Qué creéis que va a decir la build?
[click] Compila. Ya sabíamos qué atajo queríamos evitar y se lo habíamos dejado por escrito. La próxima vez que ocurra, ¿cómo nos enteramos sin tener que abrir el controlador por casualidad?

## as-test
⏱ 3:00 · Acabamos de ver que el controlador compila. ¿Cómo hacemos que el próximo atajo se vea en cuanto alguien ejecute los tests?
[click] Para este test de arquitectura he usado NetArchTest. Mirad las dos líneas del medio. La primera selecciona los tipos de Orders.Api.Controllers. La segunda dice que ninguno debe depender de EF Core. Por eso esperamos una lista vacía.
[click] Ejecutamos dotnet test sobre la misma build. ¿Qué hay en la lista? OrdersController. Ese es el dato que recibe el agente para saber qué fichero abrir.
[click] En azul veis un posible siguiente paso del agente. Abre el Get de OrdersController, mueve la consulta a db.Orders a infraestructura y vuelve a ejecutar dotnet test con compilación. Antes de aceptar el cambio, comprobaría que el endpoint sigue devolviendo el pedido si existe y un 404 si falta.

## dotnet-kit
⏱ 3:00 · A mano alzada. ¿Quién tiene cero warnings? ¿Quién tiene más de cien? ¿Y quién tendría que abrir el log para saberlo? Deja tiempo para que levanten la mano. Si mañana aparece uno más, ¿cómo os enteráis?
[click] Mirad el interrogante de string?. Le he dicho al compilador que label puede ser null y en esa misma línea le pido su longitud. Con el análisis de nulabilidad activo, me avisa con CS8602. Mirad el exit 0. Si al agente le he pedido que deje la build verde, ya la tiene verde.
[click] Activamos TreatWarningsAsErrors en Directory.Build.props y volvemos a compilar. Misma línea, mismo CS8602. Arriba veis exit 0. Abajo, exit 1. Ahora el agente puede comprobar si el método admite null, corregirlo según ese contrato y repetir la build. Antes de hacer obligatoria una regla, ¿cuánto tiempo añade a cada build? ¿Cuántas veces nos pararía por algo que aceptaríamos en revisión? Si un warning nos va a parar la build, ¿qué queremos que sea un warning en este proyecto?

## conventions
⏱ 0:15 · Ya hemos decidido qué pasa cuando aparece un warning. ¿Qué convenciones podemos forzar?
[click] Empezamos por .editorconfig. Aquí elegimos las reglas y su severidad. Vamos a ver un ejemplo.

## editorconfig
⏱ 1:15 · Yo odiaba EditorConfig. Y StyleCop también. Ahora llevo varios proyectos en paralelo y no quiero discutir en cada PR lo que ya decidimos como equipo. Lo escribo una vez y cada herramienta sabe qué convención le toca comprobar. Mirad los dos bloques del fichero: arriba CSS, abajo C#.
[click] Aquí comprobamos C#. El analizador marca esas llaves con IDE0161. Con EnforceCodeStyleInBuild y TreatWarningsAsErrors, el aviso acaba en error al compilar. Para la sangría de CSS podríamos poner en CI un comprobador que lea .editorconfig y hacer que su comando falle si encuentra diferencias. Cada lenguaje necesita quien ejecute la comprobación.
[click] El agente recibe el fichero, la línea y la regla. Puede cambiar la declaración y recompilar. ¿Y si lo que queremos compartir entre proyectos es la versión de un paquete?

## central-version
⏱ 0:45 · Si mañana actualizamos xUnit, ¿cuántos proyectos queremos editar? Uno puede tener cinco proyectos de tests y decidir la versión en un solo sitio. Aquí usamos Directory.Packages.props con gestión central de versiones. El agente copia esa misma versión al proyecto. ¿Pasa?
[click] NU1008 detiene el restore. Las dos versiones coinciden. NuGet señala el atributo Version porque la solución ya tiene un sitio para fijarlo.
[click] El proyecto conserva la referencia a xUnit. Al quitar el atributo local, usa la versión de Directory.Packages.props y la build pasa. Ahora imaginad una tarea concreta de negocio.

## module-reference
⏱ 1:15 · En la pantalla de pedidos nos piden saber si un pedido ya se ha facturado. Seguid el camino azul. Orders pregunta a Billing por HTTP y Billing consulta sus facturas. ¿Qué atajo podría tomar el agente?
[click] Esta es la implementación que propone. Para devolver el mismo sí o no, importa Billing.Infrastructure, llama directamente a InvoiceStore y añade el ProjectReference que necesita para compilar. La cruz del diagrama marca justo ese salto.
[click] En la 9 buscábamos tipos con una dependencia. Aquí MSBuild inspecciona las referencias del proyecto antes de compilar el C#. El target obtiene Orders del nombre Orders.Api y guarda las referencias ajenas a la familia Orders.* en la lista _ArchIllegalRef. Billing.Infrastructure entra en esa lista y la tarea Error para la build. Un cambio en esta convención de nombres puede pasar más desapercibido que un cambio en un test de arquitectura.
[click] Si solo quito el ProjectReference, dejo una llamada a InvoiceStore que ya no compila. El agente tiene que conservar la consulta: cambia la llamada por un GET a Billing.Api y entonces puede retirar la dependencia. El target comprueba esa frontera entre proyectos. ¿Y si ya tenemos reglas en CI y queremos que el agente las compruebe antes de abrir la PR?

## sonar-in-build
⏱ 1:15 · En un proyecto que arrancamos de cero con agentes, primero definimos el producto, luego la arquitectura y nos pusimos a construir. Llevábamos dos o tres PR de puro scaffolding. Conectamos la integración continua con SonarCloud y ya empezaron a fallar. Todavía estábamos montando el esqueleto y las reglas del perfil ya nos pillaban cosas.
[click] En las instrucciones del repo y en las decisiones de arquitectura dejamos por escrito que los cambios tenían que cumplir las reglas de Sonar del proyecto. Eso orienta al agente. Seguíamos queriendo que se enterara del fallo antes de abrir la PR.
[click] Tomamos el perfil que usábamos en SonarCloud como referencia y llevamos las reglas de C# a la build. Os enseño cómo se ve con una sola regla en esta demo. El paquete aporta el analizador. En .editorconfig elegimos S6966 como warning. Mirad app.Run().
[click] En la misma máquina del agente, dotnet build dice «Await RunAsync instead» y devuelve 1. Es el TreatWarningsAsErrors que ya habéis visto.
[click] El agente puede hacer el cambio y comprobarlo en el acto. ¿Y cuando la regla que nos interesa solo existe en nuestro equipo?

## in-build
⏱ 1:00 · La de RunAsync ya venía escrita. ¿Y si quiero que la build entienda una decisión que hemos tomado nosotros? En un framework que estoy probando en casa, los handlers se quedan dentro del módulo. No quiero que otro proyecto los use directamente ni que nadie herede de ellos.
[click] Mirad SubmitOrderHandler. Para C# esto es perfectamente válido. En nuestro analizador, Roslyn nos da el tipo y sus interfaces. La primera línea selecciona las clases que implementan una interfaz de handler. La segunda deja pasar las que son internal y sealed. Esta es pública, así que el analizador señala la declaración.
[click] Ahí está LH1001. El identificador y el mensaje los hemos escrito nosotros. El agente recibe el nombre del tipo, el fichero y los dos modificadores que le faltan.
[click] Cambia la declaración, repite dotnet build y pasa. Tenemos otra regla del mismo analizador: Catalog puede referenciar Billing.Contracts, pero apuntar directamente a Billing dispara LH1002. Con esas dos reglas, ¿cómo sabríamos que siguen funcionando si mañana se deja de cargar el analizador?

## lighthouse-rehearsal
⏱ 1:15 · En la 16 arreglamos el handler. Aquí lo dejamos público a propósito. Mirad la segunda línea: Catalog apunta directamente a Billing y se salta Billing.Contracts. Son dos decisiones que nuestro analizador debería detectar. Antes de compilar, ¿qué dos errores esperamos?
[click] LH1001 señala el handler: tiene que ser internal sealed. LH1002 señala la referencia: para cruzar de módulo hay que pasar por los contratos. La build devuelve 1. Si solo mirásemos ese 1, nos valdría hasta un punto y coma olvidado.
[click] El verificador exige que la build falle y que aparezcan los dos diagnósticos. Aquí los ha encontrado: la prueba pasa. Si mañana desaparece LH1002, la build puede seguir fallando por el handler y la prueba se pondrá roja. Entonces le pediría al agente que averigüe por qué ha dejado de saltar LH1002 y repita la prueba. Estos dos defectos se quedan en el módulo de prueba.

## commit-ci
⏱ 3:00 · El handler ya compila, el analizador funciona y el agente quiere guardar el cambio. ¿Quién decide ahora si se puede crear el commit? Git nos da dos momentos para intervenir. En este repo los hooks se instalan con Husky.
[click] El agente intenta hacer un commit con el mensaje «orders». Primero entra pre-commit. lint-staged selecciona los .cs preparados y dotnet format aplica el formato a esos ficheros. Aquí solo entra SubmitOrderHandler.cs. COMPLETED: Git puede seguir hasta el mensaje. Si falla la tarea, el commit se detiene aquí.
[click] Mismo intento. Ahora Git pasa a commit-msg la ruta del fichero que contiene «orders». commitlint espera un mensaje del tipo «feat: add order handler». ¿Qué tipo de cambio es «orders»? ¿Qué hemos hecho con los pedidos? Faltan el tipo y el asunto. El hook devuelve 1 y Git no crea el commit.
[click] El agente vuelve a intentarlo con «feat: add order handler». Se ejecutan los hooks de nuevo, aparece el hash y ahora sí hay commit. Los dos hooks son guardarraíles duros para esta operación local. Cuando se ejecutan, un fallo bloquea el commit. Para exigir una regla a todo el equipo al integrar, ¿dónde la pondríais? Pasamos a CI.

## required-check
⏱ 3:00 · El hook nos ha dejado crear el commit. Ahora abrimos una PR. Mirad el fondo de este componente: blanco, tal como pide diseño. ¿Qué pasará el día que diseño cambie el color de las superficies? Ese #ffffff escrito a mano se quedará blanco. Por eso la guía pide usar el token.
[click] Al abrir o actualizar la PR, el job Guardrails ejecuta este script. Busca colores hexadecimales en los TS y TSX de la interfaz, fuera de la carpeta de tokens. Marca OrderBadge.ts, línea 1, y devuelve 1. La pregunta para el público: con ese check en rojo, ¿se puede fusionar todavía?
[click] Depende de la rama de destino. Para impedir el merge en main, en un ruleset activo que se aplique a main exigimos que pase Guardrails. El workflow ejecuta la comprobación y el ruleset le da esa consecuencia. Señala la barrera roja mientras el diagnóstico sigue en pantalla.
[click] El agente encuentra tokens.surface, lo importa y lo usa para el fondo. Hoy ese token también vale #ffffff. Si diseño lo cambia mañana, el componente seguirá el cambio. El mismo script devuelve 0. Al subir la corrección, CI vuelve a comprobar la PR. Si el resto del job pasa, este check deja de bloquear el merge.

## hook
⏱ 2:30 · Venimos de exigir un check verde para fusionar. ¿Y si llevamos días fiándonos del verde equivocado? Creo recordar que en un proyecto el agente añadió ese «tail menos cinco» para ver cómo habían acabado los tests. Tiene sentido: el log es largo y el resumen suele estar al final. El comando se quedó ahí. Creo que estuvimos una semana o más pensando que todo pasaba.
[click] Mirad los dos números. El test ha fallado y devuelve 1. ¿Y tail? Le pedimos cinco líneas, nos da cinco líneas y devuelve 0. En Bash, sin pipefail, ese último cero es el que recibe quien lanzó el comando. En el texto puede poner «Failed!» y el paso seguir en verde.
[click] Volvemos a la petición, antes de arrancar Bash. El arnés pasa el comando al hook PreToolUse. Este hook reconoce el patrón y devuelve 2. El arnés bloquea la llamada y entrega el motivo al agente. Ese 2 es del hook: todavía no hay resultado de los tests.
[click] El mensaje sugiere pipefail. Aquí el agente elige algo más sencillo: pide dotnet test directamente sobre la solución ya compilada. Volvemos al controlador de la nueve. Ahora el 1 sí viene de los tests y tenemos el nombre del controlador para investigar. Para enlazar con la siguiente: «Ya sabemos de dónde sale el resultado. Si mañana vemos dos tests en verde, ¿qué nos habrán demostrado?».

## evidence
⏱ 3:30 · Imaginad que le pedimos al agente que refactorice la consulta de facturas. Puede reorganizar el código. Los clientes deberían poder seguir viendo exactamente las mismas facturas. El agente nos abre una PR.
[click] Señala el resultado: dos tests ejecutados, dos en verde. ¿Quién aprobaría esta PR? ¿Quién quiere ver el diff? Espera a que levanten la mano.
[click] Leed el nombre: A no puede leer la factura de B. Antes el test esperaba un 403. Durante el refactor se pierde la comprobación del tenant y el endpoint devuelve 200. Imaginad que el agente interpreta el fallo como un test desactualizado y cambia el valor esperado a OK. Ahora A recibe la factura de B y el test pasa precisamente por eso. ¿En qué momento del refactor autorizamos ese cambio?
[click] ¿Os acordáis de la regla por ruta de la 6? Ha señalado justo el fichero donde acabamos de ver el 403 convertido en 200. ¿Quién responde en vuestro proyecto de qué facturas puede ver cada cliente? En CODEOWNERS asignamos este fichero de tests a esa persona. Si la PR cambia la aserción, le llega una petición de revisión. Mientras sea opcional, se puede fusionar sin su visto bueno.
[click] Ahora main exige su aprobación. Los dos tests siguen verdes y el merge espera. La persona responsable puede preguntar: «Pedimos un refactor. ¿Quién autorizó cambiar lo que puede leer un cliente?». Si la regla sigue vigente, pide restaurar la comprobación de acceso y el 403 esperado, y volver a ejecutar los tests.

## roadmap
⏱ 3:00 · Volvamos a las facturas. ¿Dónde habríamos podido pillar lo del 403? Empecemos en producto. La spec dice quién puede ver cada factura. Una skill le enseña al agente dónde leerla y cómo proponer un cambio. Podemos exigir que la persona responsable apruebe los cambios de alcance antes de integrar la spec.
[click] En el backlog, la plantilla pregunta «¿Qué pasa si intento abrir una factura de otro cliente?». Podemos exigir a cualquiera que rellene los criterios y reservar a un rol el paso a Ready. Comprobar que hay texto es fácil. Juzgar si el criterio sirve lleva una revisión. Eso forma parte de nuestra Definition of Ready si así lo acordamos.
[click] ¿Dónde busca el agente la arquitectura? Si usamos arc42, la vista de módulos vive en la documentación de arquitectura y los ADR recogen decisiones concretas. Podemos indicar ambas rutas en las instrucciones. Si acordamos que Orders solo accede a Billing por sus contratos, ya sabemos escribir el test que lo comprueba.
[click] Contexto. ¿Qué queremos cambiar? Le damos el número de ticket y le pedimos que lea el criterio de aceptación. Sigue las instrucciones del repo. En este refactor, el cliente debe seguir viendo solo sus facturas.
[click] Desarrollo. Las skills y las instrucciones específicas también forman parte del contexto. Recogen nuestras decisiones de arquitectura y diseño y los estándares del equipo. Al escribir la consulta, ¿en qué capa la ponemos?
[click] Tooling. ¿Os acordáis del tail? El hook bloqueó ese comando y explicó por qué. El agente corrigió la llamada. También podemos limitar los reintentos para que el agente pare si insiste con el mismo error.
[click] Build and test. Un warning puede dejar la build en verde. Con warnings as errors, ese mismo diagnóstico la detiene. Si falla el test de arquitectura, movemos la consulta y volvemos a probar.
[click] Commits. En la demo usamos Husky para instalar los hooks de Git. También se pueden configurar directamente. pre-commit comprueba el formato y commit-msg revisa el mensaje. Si rechaza «orders», corregimos el mensaje y repetimos el commit.
[click] Abrimos la pull request. CI repite las comprobaciones. Para integrar exigimos los checks en verde y, si cambia el test de acceso, la aprobación de quien responde por esa regla. Volvemos al 403 de hace un momento.
[click] Tras el merge vienen los gates de despliegue. En preproducción, un smoke test comprueba que la API responde a una petición básica. Si falla, paramos ahí. Si pasa, queda el segundo gate de este ejemplo. ¿Quién autoriza el paso a producción?
[click] Con tráfico real, una alerta nos avisa de que suben los errores. Si el despliegue progresivo está configurado para detenerse al superar ese umbral, la siguiente tanda de usuarios espera. Del incidente puede salir un test de regresión o una tarea de mantenimiento. Avanza al mirador.

## contact
⏱ 1:00 · «Pensad en la última vez que un agente os dejó un cambio que parecía bueno. ¿Qué os habría ayudado ahí? ¿Bastaba con que os avisara o tenía que parar?». Deja que miren la carretera y cierra con la pregunta de la pantalla. El QR lleva al catálogo. Deja el mirador proyectado durante los cinco minutos de preguntas.
