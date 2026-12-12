# OutRun · Notas de escenario

Los tiempos cuentan desde el saludo. La palabra SALIR marca el minuto al que pasar a la escena siguiente. Cada clic indica lo que acaba de aparecer.

## event-cover
0:40 · SALIR 00:40
Transformación de la ingeniería → autonomía creciente → mecanismos ya conocidos → autonomía sin perder control → conexión con los proyectos del público
Buenas tardes a todos. Soy Juan García Carmona, arquitecto de software, y hoy quiero hablaros de algo que considero fundamental en este momento de transformación que estamos viviendo en la ingeniería del software. Estamos dando cada vez más autonomía a los agentes de código. Y quiero compartir con vosotros algunos mecanismos, muchos de ellos conocidos desde hace años, que nos permiten proporcionarles esa autonomía sin perder el control sobre el software que construimos. Mientras avanzamos en la charla, quiero que penséis también en vuestros propios proyectos, en vuestros repositorios y en los problemas que os estáis encontrando al trabajar con estos agentes.

## sponsors
0:30 · SALIR 01:10
Agradecimiento: organización, patrocinadores y personas. → Transformación: está cambiando nuestra profesión. → Comunidad: compartir experiencias y aprender unos de otros. → Reflexión: cómo hacemos ingeniería del software.
Antes de empezar, quiero dar las gracias a la organización, a los patrocinadores y a todas las personas que hacen posible eventos como este.
Creo que, precisamente ahora, que están cambiando tantas cosas en nuestra profesión, es más importante que nunca que tengamos espacios en los que compartir experiencias, aprender unos de otros y reflexionar juntos sobre cómo hacemos ingeniería del software.

## title
0:50 · SALIR 02:00
Llegar lejos en menos tiempo → M → agentes en paralelo → velocidad y control
Con el coche parado: «Voy a usar OutRun como metáfora. Aquí quiero llegar lo más lejos posible en el menor tiempo. Se parece bastante a lo que buscamos cuando aplicamos la IA al desarrollo de software: queremos llegar más lejos y entregar antes».
Pulsar M. En marcha, decirlo seguido: «Implementan funcionalidades, corrigen errores, ejecutan pruebas y entregan cambios. Podemos tener varios agentes trabajando a la vez. Cada vez les damos más autonomía. Cada vez vamos más deprisa».
La primera curva entra sola. Lanzar la pregunta mientras el coche se acerca, antes de la caída.
Transición · ¿Cómo mantenemos el control sin renunciar a esa velocidad?

## three-roads
2:00 · SALIR 04:00
GAME OVER → misma curva → más contexto → barrera
Esperar a que el coche caiga y aparezca GAME OVER. «Tarde o temprano, algo va a salir mal». Pausa. «¿Qué mecanismos tenemos para limitar las consecuencias cuando eso sucede? Vamos a tomar exactamente la misma curva. Lo único que voy a cambiar es la carretera». Ahora, primer clic.
[click] 1 · Señalar la línea y después la señal vertical. «La línea me dice dónde termina la carretera. La señal me avisa de que hay un escalón lateral. Tengo más información para decidir qué hacer cuando venga el camión».
Esperar a la caída. «Las señales pueden ayudarme a evitar el error, pero sigue dependiendo de que las interprete y reaccione a tiempo. Si sigo girando, cruzo la línea y me caigo igual. Vamos a probar una tercera vez». Ahora, segundo clic.
[click] 2 · «Misma curva, mismo camión, mismo volantazo». Dejar que se vea el roce. «He cometido el mismo error. Esta vez la barrera metálica me ha mantenido en la carretera. También me indica por dónde circular y, cuando llego al límite, interviene».
Transición · Con los agentes de código también podemos dar información o hacer cumplir una restricción. ¿Qué queremos proteger?

## definition
0:40 · SALIR 04:40
Mismo volantazo → otras consecuencias → qué protegemos → frase central → definición
Mirar a la sala: «¿Qué protege realmente un guardarraíl?» Recordar la última pasada. El conductor ha cometido el mismo error. Esta vez la barrera ha limitado sus consecuencias.
Llevarlo al repo: arquitectura y código · datos y seguridad · comportamiento del producto.
Frase central. «No necesitamos agentes infalibles». Pausa. «Necesitamos sistemas en los que los errores de nuestros agentes no tengan consecuencias inaceptables».
Cerrar con la definición. «Podemos definir un guardarraíl como un mecanismo que orienta o restringe el comportamiento de un agente para preservar determinadas propiedades y límites de nuestro sistema».
Transición · Dejar en el aire los dos verbos, «orienta o restringe». Avanzar a blandos y duros.

## two-kinds
2:50 · SALIR 07:30
Pintura → barrera → quién evalúa → qué pasa con un 82
Señalar el azul. «La señal me avisa del desnivel. Para que sirva de algo, tengo que verla y corregir el rumbo. Eso hacemos cuando le damos instrucciones al agente».
[click] 1 · Señalar el rojo. «La barrera también me guía, pero al llegar al borde interviene. En un repo, ¿qué paso quiero poder parar? Puede ser un comando que el agente intenta ejecutar o el merge de una PR».
[click] 2 · Modelo. «Ahora le paso a un modelo el diff y la regla de arquitectura. Le pregunto: “¿Ves algún cambio que se la salte?”. Si encuentra uno, puedo publicar su comentario y seguir, o dejar la PR en espera hasta que alguien lo revise».
[click] 3 · Persona. «Esto lo conocéis. Un compañero me recomienda un cambio y yo decido si lo incorporo. Si la rama exige su aprobación, la PR espera. Con QA podemos hacer lo mismo antes de una release».
[click] 4 · Regla. «El compilador detecta un posible nulo: CS8602. Puedo ignorarlo o hacer que rompa la build. Kerman me ponía otro ejemplo: si toco el test de facturas, un script puede avisar o exigir que alguien revise el cambio».
Dejar la tabla quieta. Señalar modelo/duro y regla/blando. «En Plain hemos debatido esto: ¿por qué damos por hecho que un modelo solo puede aconsejar y que una regla siempre tiene que bloquear?»
«Imaginad que el modelo puntúa el cambio. Con 90 o más seguimos. De 70 a menos de 90 pedimos revisión. Por debajo de 70 paramos. Hoy me da un 82. Mañana podría darme otra nota, pero cada vez que llegue un 82 la política pide revisión y el merge espera».
Pausa. «¿Quién ha puesto la nota? El modelo. ¿Quién ha decidido qué hacemos con un 82? Nosotros, al fijar los umbrales. ¿Quién lo hace cumplir? El workflow que impide fusionar».
Si hay tiempo, recordar el ZIP que seguimos desplegando a mano y que ahora el agente prepara más deprisa.
Cerrar: «Do good engineering, add AI. O, como lo diría yo: primero ingeniería, luego IA».
Transición · Cuando le pido un cambio al agente, ¿con qué información arranca?

## guidance
2:00 · SALIR 09:30
Issue 42 → solo el número → requisito recuperado → instrucciones que guían
«Vamos a empezar por los guardarraíles blandos. Imaginad que le digo a un agente de código: “Lee la issue 42”. ¿Qué sabe ahora mismo de esa issue?» Dejar un momento para que contesten.
Señalar «De inicio». «Tiene el prompt del sistema, mi petición y el historial de la conversación que conserva el arnés. Según la herramienta y cómo la tengamos configurada, también puede tener instrucciones del repo, descripciones de las herramientas disponibles y los nombres y descripciones de las skills que ha descubierto. Pero de la issue, fijaos, solo tiene el número». Clic.
[click] 1 · Señalar «Bajo demanda». «Si tiene acceso al gestor de tareas, puede pedirle la issue. El gestor le devuelve “rechazar pedidos vacíos”. Ahora sí tiene un requisito con el que trabajar».
«Con el código pasa igual. Puede abrir un fichero o consultar CodeGraph si lo tiene disponible. Si necesita entender una decisión de arquitectura, puede leer el ADR. Si encuentra una skill para escribir controladores, puede cargar la receta completa. Y si el diseño está en una spec, puede ir a consultarla».
«Eso es preparar el contexto: decidimos qué entra de inicio y qué puede ir a buscar el agente según la tarea. Ahí viven muchos de nuestros guardarraíles blandos: el patrón que usamos para un controlador, una convención del equipo o una decisión de diseño. Le dan criterio para implementar el cambio».
Transición · Vamos a ver qué sucede cuando le damos una de esas instrucciones: «Deja la persistencia en infraestructura».

## written
1:30 · SALIR 11:00
Regla escrita → contexto creciente → gorro de desarrollador → DbContext → build verde
Señalar AGENTS.md. «Deja la persistencia en infraestructura». Luego vienen más peticiones, ficheros, comandos y resultados de tests. Al crecer el contexto, el agente puede perder de vista esa regla.
Plain Concepts · spec-driven development · semilla de la plataforma agéntica. Abrí la solución por casualidad: vertical slices, proyectos y carpetas en su sitio. «¿Cómo habrán hecho esto?» Al abrir ficheros: modelos juntos, un mapeo con un atajo. Tiré del hilo: clases de dominio en infraestructura, capas mezcladas. «Ahí me volví a poner el gorro de desarrollador, que últimamente llevo menos tiempo puesto». Pasar al ejemplo del controlador.
[click] 1 · Señalar el constructor de OrdersController: recibe OrdersDbContext. Bajar a FirstOrDefaultAsync: el propio controlador consulta los pedidos. «Se lo habíamos pedido por escrito. ¿Qué creéis que va a decir la build?» Pausa y clic.
[click] 2 · Build succeeded, exit 0. Para el compilador, ese código es válido. Un atajo así pasa desapercibido. Se acumulan unos cuantos y acabamos con la bola de barro.
Transición · ¿Cómo detectamos ese atajo sin esperar a que alguien abra el fichero por casualidad?

## as-test
3:00 · SALIR 14:00
Decisión en AGENTS.md → test ejecutable → nombre del infractor → pedido o 404 → CI obligatoria
Solo el título. «Ya sabemos qué decisión queremos respetar. ¿Cómo la comprobamos cada vez que cambia el código?» Pasar al test.
[click] 1 · xUnit + NetArchTest. Seguir el test con el dedo: en el ensamblado de OrdersController, seleccionar los tipos del namespace Orders.Api.Controllers. Ninguno debe depender de Microsoft.EntityFrameworkCore. «Si se cumple la regla de AGENTS.md, ¿cuántos nombres habrá en la lista?» Cero: Assert.Empty.
[click] 2 · Misma build, ya compilada. Ejecutar dotnet test Shop.sln --no-build. Leer la salida: Assert.Empty falla y la lista contiene Orders.Api.Controllers.OrdersController. Exit 1. El agente tiene las dos pistas: qué regla se incumplió y qué controlador abrir.
[click] 3 · Señalar la respuesta azul. Mover la consulta a infraestructura, recompilar y volver a probar. «Podría hacer desaparecer el error quitando la consulta. ¿Qué pasaría entonces con el endpoint?» Comprobar ambos casos: si existe, devuelve el pedido. Si falta, un 404.
Antes, el agente tenía que acordarse de la instrucción. Ahora puede ejecutar el test y corregir el cambio a partir del resultado. Si CI exige ese test en verde para integrar, el fallo bloquea el merge.
Transición · Vamos a algo que ya tenéis en vuestros proyectos. ¿Cuántos warnings tiene vuestra build?

## dotnet-kit
3:00 · SALIR 17:00
Encuesta → verde con warning → mismo diagnóstico en rojo → coste de parar
«Vamos a hacer una pequeña encuesta. ¿Quién tiene cero warnings en la build? ¿Quién tiene más de diez? ¿Y quién tendría que abrir ahora mismo el log para saberlo?» Dar tiempo a las manos.
«Si ya hay varios cientos, ¿cómo os enteráis mañana de que ha aparecido uno nuevo? Y si al agente le pido “déjame la build en verde”, ¿qué le estoy pidiendo exactamente?» Clic.
[click] 1 · Azul. Señalar primero el interrogante de string? y luego el punto de label.Length. «El parámetro puede ser null y aquí le estoy pidiendo su longitud». Señalar warning CS8602 y exit 0. «¿Qué le queda por hacer al agente si solo le he pedido que compile? Según ese criterio, ya ha terminado».
[click] 2 · Rojo. Señalar TreatWarningsAsErrors en Directory.Build.props y comparar las dos salidas. Mismo código, misma línea, mismo CS8602. Antes, warning y exit 0. Ahora, error y exit 1. El aviso se ha convertido en una barrera para la build.
«Ahora el agente tiene que mirar el contrato de Length. ¿Qué debería pasar si llega null?» Si se admite, tratar ese caso. Si no se admite, revisar el contrato y las llamadas. Corregir y recompilar.
Cierre: podemos elegir qué diagnósticos deben bloquear y dejar excepciones. «¿Cuánto tiempo añade la comprobación a cada build? ¿Cuántos falsos positivos genera? ¿Cuántas veces va a interrumpirnos por algo que aceptaríamos en revisión?» Hacerla obligatoria es una decisión del equipo.
Transición · ¿Qué convenciones y qué propiedades queremos proteger en este proyecto?

## conventions
0:15 · SALIR 17:15
Reglas → build → paquetes → pasos
«¿Qué convenciones podemos forzar? En .NET tenemos dónde dejar por escrito esas decisiones». Clic.
[click] 1 · Recorrer las filas con el puntero: .editorconfig para reglas y severidad, Directory.Build.props para ajustes comunes, Directory.Packages.props para versiones y Directory.Build.targets para pasos de la build.
Transición · Vamos a ver ejemplos. Empiezo por .editorconfig.

## editorconfig
1:15 · SALIR 18:30
Normas ajenas → acuerdo del equipo → IDE0161 → corrección del agente
«Yo odiaba EditorConfig. Y StyleCop también. Llegaba a un proyecto con mis manías de código limpio, de SOLID, y las normas que me imponían eran las de otro. Ahora llevo varios proyectos en paralelo, quizá demasiados. ¿Voy a discutir en cada PR algo que ya hemos decidido como equipo?»
Señalar arriba CSS: sangría de dos espacios. Abajo C#: namespace de fichero. Comparar esa regla con la llave de OrderStyle.cs. «¿Qué dirá la build?»
[click] 1 · Señalar OrderStyle.cs(1,1) y el error IDE0161. EnforceCodeStyleInBuild hace que el analizador compruebe el estilo al compilar. Con TreatWarningsAsErrors, ese aviso detiene la build: exit 1.
Apunte oral si hay tiempo: para exigir la sangría de CSS en CI, hace falta una herramienta o un script que la compruebe. Para las convenciones de los documentos podemos usar markdownlint con sus propias reglas. También importa cómo escribimos el Markdown que leerá el agente.
[click] 2 · Voz del agente: «Tengo el fichero, la línea y la regla. Declaro namespace Orders.Api; al principio, quito las llaves del namespace y vuelvo a compilar». La preferencia del equipo ya está en el repo y se puede comprobar en cada cambio.
Transición · ¿Y si lo que queremos decidir una sola vez es la versión de un paquete?

## central-version
0:45 · SALIR 19:15
Cinco proyectos → una versión → restore → quitar Version
«Si tenemos cinco proyectos de tests y mañana actualizamos xUnit, ¿en cuántos sitios queremos tocar la versión?» Señalar Directory.Packages.props y la referencia local: el agente ha copiado exactamente el mismo número. «¿Pasa?»
[click] 1 · Señalar NU1008. NuGet se detiene durante el restore: con gestión centralizada, la versión se declara en Directory.Packages.props. El número coincide, pero la declaración está en dos sitios.
[click] 2 · El agente quita Version del .csproj y conserva el PackageReference. Seguimos usando xUnit y ahora podemos actualizarlo para toda la solución en un solo sitio.
Transición · Además de paquetes, nuestros proyectos se referencian entre sí. ¿Hasta dónde queremos permitirlo?

## module-reference
1:15 · SALIR 20:30
Pedido facturado → ruta HTTP → atajo → frontera → misma funcionalidad
«Nos piden mostrar si un pedido ya se ha facturado». Recorrer el diagrama con el dedo: Orders pregunta a Billing.Api por HTTP y Billing accede a sus datos.
[click] 1 · Señalar InvoiceStore. El agente importa Billing.Infrastructure, consulta el almacén directamente y añade el ProjectReference. Puede acertar con el sí o el no y aun así saltarse la frontera.
[click] 2 · Directory.Build.targets. Antes de compilar el C#, MSBuild revisa las referencias del proyecto. La convención de nombres identifica a qué módulo pertenece cada proyecto. Leer la referencia rechazada: Billing.Infrastructure. En la 9 buscábamos dependencias entre tipos; aquí miramos referencias entre proyectos.
[click] 3 · «¿Qué pasa si solo borro la referencia?» Queda una llamada a InvoiceStore. El agente tiene que conservar la respuesta: consultar Billing.Api por HTTP y entonces retirar la dependencia directa.
Transición · ¿Y si ya tenemos una regla en CI y queremos el diagnóstico antes de abrir la PR?

## sonar-in-build
1:15 · SALIR 21:45
Producto y arquitectura → scaffolding → SonarCloud → feedback local
Proyecto nuevo con agentes. «Definimos el producto, luego la arquitectura. Llevábamos dos o tres PR de puro scaffolding. Conectamos CI con SonarCloud y ya nos fallaban reglas del perfil. ¡Y eso que todavía estábamos montando el esqueleto!»
[click] 1 · AGENTS.md. Escribimos que los cambios debían cumplir las reglas de Sonar del proyecto. El agente podía leerlo, pero el primer diagnóstico aún llegaba después de abrir la PR.
[click] 2 · Seguir la pantalla de arriba abajo: SonarAnalyzer.CSharp aporta el analizador, .editorconfig configura S6966 como warning y en Program.cs tenemos app.Run(). Traemos a la build las reglas de C# del perfil que se pueden ejecutar localmente.
[click] 3 · «Await RunAsync instead». Con TreatWarningsAsErrors, ese aviso termina en exit 1. El agente ya tiene el diagnóstico en su máquina.
[click] 4 · Cambiar a await app.RunAsync() y recompilar. SonarCloud conserva el resto de sus comprobaciones. Esta corrección ya se puede verificar antes de la PR.
Transición · ¿Y cuando la regla solo existe en nuestro equipo?

## in-build
1:00 · SALIR 22:45
Decisión propia → inspeccionar el tipo → LH1001 → corregir
«En Lighthouse, un proyecto con el que experimento en casa, quiero que los handlers queden dentro del módulo. De ahí salen los dos modificadores: internal para limitar el acceso y sealed para impedir que alguien herede del handler».
[click] 1 · Señalar public en SubmitOrderHandler. Para C# es válido. Roslyn nos dice qué interfaces implementa el tipo y cuáles son sus modificadores. Con eso reconocemos un handler y comprobamos nuestra regla.
[click] 2 · Señalar LH1001 y su mensaje. «Ese identificador lo hemos elegido nosotros. Ahora el agente sabe qué decisión del equipo se ha saltado y en qué clase».
[click] 3 · El agente declara el handler internal sealed, recompila y obtiene exit 0. Mencionar de palabra LH1002: Catalog llega a Billing por sus contratos.
Transición · ¿Cómo sé que mañana sigue funcionando el propio analizador?

## lighthouse-rehearsal
1:15 · SALIR 24:00
Analizador bajo prueba → dos cebos → dos errores → verificación verde
«El analizador también es software. Puede tener un error, dejar de cargarse o recibir un cambio de un agente». Señalar los defectos plantados en la muestra: handler público y referencia de Catalog a Billing sin pasar por Billing.Contracts. Aquí interesa dejarlos tal cual.
[click] 1 · Leer LH1001 junto al handler y LH1002 junto a la referencia. Build de Catalog, exit 1. «¿Me bastaría con ese uno para saber que la barrera funciona? Un punto y coma olvidado también rompería la build».
[click] 2 · Señalar ahora el exit 0. En el repositorio de Lighthouse, npm run verify:dotnet compila un módulo inválido equivalente. Exige que se rechace y que aparezcan los dos diagnósticos. Si desaparece LH1002, el handler seguirá rompiendo la build, pero la verificación detectará que hemos perdido una protección.
Transición · La barrera sigue ahí. El agente ya quiere hacer commit.

## commit-ci
3:00 · SALIR 27:00
Un intento de commit → ficheros preparados → mensaje → hash → alcance local
«La build pasa y los tests también. Ahora el agente quiere guardar el cambio. ¿Quién puede intervenir antes de que exista el commit?» Git ofrece dos momentos distintos. En este repo configuramos los hooks con Husky.
[click] 1 · Primer intento: git commit -m "orders". En pre-commit, lint-staged selecciona los ficheros C# preparados. dotnet format aplica el formato a SubmitOrderHandler.cs. Señalar COMPLETED: Git continúa. Si falla esta tarea, el commit se detiene aquí.
[click] 2 · Sigue siendo el mismo intento. commit-msg comprueba «orders» con commitlint. «¿Qué hemos hecho con los pedidos: añadir una funcionalidad, corregir un error, refactorizar?» Conventional Commits pide tipo y asunto. Faltan ambos, exit 1. Git aún no ha creado el commit.
[click] 3 · «feat: add order handler». El agente aprovecha el diagnóstico y corrige el mensaje por su cuenta. Vuelven a ejecutarse los hooks. Señalar el hash: esta vez sí hay commit.
El límite es local. Cuando los hooks se ejecutan, su fallo impide el commit. En otra máquina pueden faltar o se pueden omitir.
Transición · ¿Dónde hacemos cumplir la regla a todo el equipo al integrar?

## required-check
3:00 · SALIR 30:00
Blanco correcto → token ausente → check rojo → ruleset → merge
Pasar del backend al frontend. «Diseño pide un fondo blanco y el agente pone #ffffff en OrderBadge.ts. Hoy se ve perfecto. ¿Qué pasará mañana si cambia el color de las superficies?» Ese blanco seguirá ahí. Por eso el sistema de diseño tiene tokens.
[click] 1 · CI busca colores hexadecimales en TS y TSX fuera de la carpeta de tokens. Señala OrderBadge.ts, línea 1. Exit 1, Guardrails en rojo. «¿Podemos fusionar esta PR?» Pausa. Dejar que contesten antes de avanzar.
[click] 2 · «Depende de la rama». Un ruleset activo que se aplique a main exige que pase el check Guardrails. Recuperar la 6: el script detecta el color y la política de la rama impide el merge mientras falle.
[click] 3 · El agente importa tokens.surface. Hoy sigue siendo blanco. Cuando diseño cambie el token, el componente heredará el cambio. El script devuelve 0 y CI vuelve a comprobar la PR. Si el resto del job pasa, este check deja de bloquear.
Transición · Tenemos todos esos controles. Veamos dos formas de tener un verde y estar equivocándonos.

## hook
2:30 · SALIR 32:30
Cinco líneas → exit de tail → hook antes de Bash → exit del test
«Esto nos pasó en un proyecto. Creo recordar que un agente añadió tail -5 para ver el final de un log larguísimo. Tiene sentido si solo quieres leer el resumen. El problema es que el comando se quedó ahí. Creo que estuvimos una semana o más pensando que los tests pasaban».
[click] 1 · Separar los dos resultados con el dedo. dotnet test falla y devuelve 1. tail entrega las cinco líneas que le pedimos y devuelve 0. En Bash sin pipefail prevalece el último código: el log puede decir «Failed» y el paso seguir verde.
[click] 2 · Volver al momento anterior a la ejecución. PreToolUse inspecciona el comando, devuelve 2 y este arnés bloquea la llamada a Bash. El agente recibe el motivo. Todavía no se ha ejecutado ningún test: ese 2 es del hook.
[click] 3 · El mensaje sugiere pipefail. Aquí el agente ejecuta dotnet test directamente sobre la solución compilada. Reaparece OrdersController, el de la 9: este exit 1 sí viene del test.
Transición · Ya sabemos de dónde sale el resultado. Si mañana vemos dos tests en verde, ¿qué nos habrán demostrado?

## evidence
3:30 · SALIR 36:00
Refactor → dos verdes → 403 a 200 → responsable → autoridad
«Le pido al agente que refactorice la consulta de facturas. Puede reorganizar el código. Cada cliente tiene que seguir viendo exactamente las mismas facturas que antes: las suyas». El agente abre una PR.
[click] 1 · Dos ejecutados, dos en verde. «¿Quién aprobaría esta PR? ¿Quién quiere ver el diff antes de aprobarla?» Esperar las manos con el resultado en pantalla. Solo después, clic.
[click] 2 · Leer el nombre: TenantA_CannotRead_TenantB_Invoice. Señalar la aserción, 403 Forbidden → 200 OK. Se ha perdido la comprobación de acceso y el endpoint entrega a A la factura de B. El agente puede haber interpretado el fallo como una expectativa desactualizada y haber cambiado el test. Ahora pasa precisamente cuando se rompe el aislamiento.
«¿En qué momento de aquel refactor le autorizamos a cambiar esa regla?» Pausa. Recordar el fichero crítico de Kerman.
[click] 3 · La ruta permite detectar que se ha tocado el test. CODEOWNERS pide revisión a quien responde de la regla de acceso. Si basta con solicitarla, la PR aún se puede fusionar.
[click] 4 · main exige la aprobación de ese responsable. Los dos tests siguen verdes y el merge espera. Si la regla sigue vigente, restauramos la comprobación de acceso, volvemos a esperar un 403 y repetimos los tests.
«Le hemos dado autonomía para resolver el refactor. ¿Quién tiene autoridad para cambiar qué facturas puede ver un cliente?» Esa decisión corresponde a la persona responsable del sistema.
Transición · Sigamos esa misma factura por el ciclo de vida completo.

## roadmap
3:00 · SALIR 39:00
Factura → criterio → frontera → desarrollo → entrega y operación
Producto. «¿Quién puede ver esta factura?» La spec recoge la regla. Una skill indica dónde leerla y cómo proponer cambios. Si cambia el alcance, podemos exigir aprobación. Seguir una sola factura, una frase por parada. Llegar a la PR a las 38:00.
[click] 1 · Backlog. La plantilla pide el criterio «¿Qué ocurre si A pide la factura de B?». Un workflow puede impedir el paso a Ready si falta. Que haya texto se comprueba enseguida; su calidad requiere criterio.
[click] 2 · Arquitectura y diseño. arc42 sitúa los módulos y el ADR explica la decisión. Una frontera verificable puede convertirse en test o analizador.
[click] 3 · Zoom, contexto. Dar al agente el ticket, las instrucciones del repo y el criterio de aceptación. Durante el refactor, cada cliente debe seguir viendo solo sus facturas.
[click] 4 · Desarrollo. Skills e instrucciones específicas guían la arquitectura, el diseño y los estándares al escribir el cambio.
[click] 5 · Tooling. Recordar el tail: el hook puede impedir una llamada. La política de reintentos limita cuántas veces puede insistir el agente.
[click] 6 · Build and test. Warnings como errores, tests de arquitectura, analizadores y tests funcionales. Si falla una comprobación, el agente recibe el diagnóstico y vuelve al código.
[click] 7 · Commits. Husky: pre-commit revisa el cambio preparado y commit-msg comprueba el mensaje.
[click] 8 · 38:00. Volvemos al mapa general. En la PR, CI repite las comprobaciones. Checks obligatorios y aprobación del responsable si se ha tocado el test del 403.
[click] 9 · Despliegue. Primero, smoke tests en preproducción. Después, visto bueno para producción. Si falta uno de esos dos gates, el despliegue espera.
[click] 10 · Operación y mantenimiento. Una alerta nos avisa de que suben los errores. Un umbral configurado puede frenar el despliegue progresivo. Del incidente puede salir un test de regresión o una nueva regla.
Transición · Pensad ahora en un fallo recurrente de vuestro proyecto. Avanzar al mirador.

## contact
1:00 · SALIR 40:00 · PREGUNTAS HASTA 45:00
Último fallo → propiedad → detección → intervención
«Recordad la última vez que un agente os entregó un cambio que parecía correcto y luego os dio un problema». Pausa. «¿Qué propiedad queríais proteger? ¿Cómo habríais detectado el fallo? ¿En qué momento habría convenido intervenir?»
«¿Habría bastado con una instrucción mejor, con un aviso, o necesitabais una barrera?» Volver a la carretera: «No se trata de conducir más despacio. Se trata de construir carreteras por las que podamos circular más deprisa sin asumir consecuencias inaceptables».
Señalar el QR del catálogo. Dejar el mirador en pantalla durante las preguntas.
Transición · ¿Dónde pondríais vosotros el próximo guardarraíl? Muchas gracias.
