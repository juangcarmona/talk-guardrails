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
[click] Aparece una fila por clic. Cuenta el primer ejemplo de cada pareja; deja el segundo a la vista. Imaginad un LLM que revisa un diff y encuentra una consulta sospechosa. Un workflow publica su sugerencia como comentario. Otro interpreta ese mismo veredicto y se queda esperando revisión. El juicio puede variar. Quien pausa la ejecución es el workflow.
[click] Una PR cambia la CI. CODEOWNERS identifica al equipo de Plataforma para pedirle revisión. En una rama cuyo ruleset exige esa aprobación, el botón de merge queda bloqueado hasta que alguien autorizado apruebe.
[click] El compilador encuentra un posible nulo. Con un warning acabas de compilar; como error, esa build falla. Misma evaluación, consecuencia distinta. «Do good engineering, add AI». Si el viernes desplegábamos un ZIP a mano y no teníamos tests, el agente puede prepararlo más deprisa. ¿Cómo sabemos qué va dentro?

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
[click] Activamos TreatWarningsAsErrors en Directory.Build.props y volvemos a compilar. Misma línea, mismo CS8602. Arriba veis exit 0. Abajo, exit 1. Ahora el agente puede comprobar si el método admite null, corregirlo según ese contrato y repetir la build. Si un warning nos va a parar la build, ¿qué queremos que sea un warning en este proyecto?

## conventions
⏱ 0:15 · Ya hemos decidido qué pasa cuando aparece un warning. ¿Qué convenciones podemos forzar?
[click] Estos son los cuatro ficheros. Acabamos de usar los props para los warnings. Vamos a abrir .editorconfig.

## editorconfig
⏱ 1:15 · ¿Alguno tiene este fichero en un repo sin una sola línea de C#? Mirad el ejemplo de CSS. Los dos espacios vienen de la sección [*.css]. Un editor compatible puede aplicar esa sangría cuando escribo. Las secciones me permiten elegir convenciones distintas según el fichero.
[click] Ahora abrimos un .cs. Aquí el equipo prefiere el namespace de archivo. El analizador de C# entiende estas dos opciones y señala el namespace con llaves con IDE0161. ¿Qué hará nuestra build?
[click] Ahí está el fichero y la línea. En los props activamos EnforceCodeStyleInBuild para comprobar esta regla al compilar y TreatWarningsAsErrors para que ese warning pare la build.
[click] El agente puede declarar el namespace al principio, cerrarlo con punto y coma y quitar las llaves que envolvían los tipos. Volvemos a compilar. Y las versiones de los paquetes, ¿dónde las decide el equipo?

## central-version
⏱ 0:45 · Directory.Packages.props nos permite fijar la versión de xUnit en un sitio para todos estos proyectos. Tenemos activada la gestión central de versiones. El agente añade al proyecto de tests la misma versión. ¿Pasa?
[click] NuGet para el restore con NU1008. Fijaos en Version. Hemos declarado la versión dos veces.
[click] El agente conserva la referencia a xUnit y quita el atributo Version del proyecto. Repetimos la build y pasa. Vamos a mirar ahora las referencias entre proyectos.

## module-reference
⏱ 1:20 · Seguid las dos flechas desde Orders.Api. La primera va a su propia infraestructura. La segunda es el atajo que se ha colado en el .csproj. En la 9 buscábamos tipos que usaban EF Core. Aquí basta con declarar una referencia a un proyecto de otro módulo, aunque el código todavía no lo use.
[click] Leamos el target con esos nombres. MSBuild lo ejecuta antes de resolver los ProjectReference. De Orders.Api toma lo que precede al primer punto y lo guarda en _ArchModule: Orders. Después recorre los nombres de las referencias. Orders.Infrastructure empieza por «Orders.» y pasa el filtro de la política. Billing.Infrastructure acaba en la lista _ArchIllegalRef. Si esa lista tiene algún elemento, la tarea Error para la build.
[click] El mensaje identifica el módulo y la referencia rechazada. A mí este target me costaría más descubrirlo y mantenerlo que un test de arquitectura con nombre propio. Si mañana alguien renombra un proyecto, también tiene que revisar esta convención de prefijos.
[click] En la demo sobra la referencia y el agente puede quitarla. Hasta aquí hemos escrito la comprobación nosotros. ¿Qué reglas trae ya el analizador que usáis en vuestro equipo?

## sonar-in-build
⏱ 0:55 · Aquí entra tu anécdota de Sonar. El equipo puede usar otro analizador. En este repo lo incorporamos como paquete compartido y el agente recibe sus diagnósticos al ejecutar dotnet build. Mirad app.Run().
[click] S6966 señala la llamada y pide la alternativa asíncrona. La build falla.
[click] El agente cambia esa línea, espera RunAsync y recompila. ¿Qué hacemos cuando la convención la ha inventado nuestro equipo?

## in-build
⏱ 1:15 · En Lighthouse los handlers de comandos deben ser internal sealed. Enseña la declaración pública y deja que alguien diga qué le falta.
[click] LH1001 nombra el handler y pide los dos modificadores. Ahora la convención tiene una implementación ejecutable.
[click] Cambia la declaración y señala la build corregida. Con este mensaje el agente puede corregir el tipo y repetir el mismo comando.

## lighthouse-rehearsal
⏱ 1:15 · Imagina que en el próximo cambio de paquetes dejamos de cargar el analizador. ¿Cómo nos enteramos si todo el código bueno sigue compilando? Guardamos un módulo deliberadamente incorrecto.
[click] El módulo tiene dos defectos conocidos. Compilarlo debe fallar por LH1001 y LH1002. Un error ajeno, por sí solo, no satisface el ensayo.
[click] La salida de verify:dotnet es verde porque observó el rechazo esperado. Si la build inválida pasa o falta un diagnóstico, el verificador falla. Quien mantenga la regla puede revisar el registro del analizador antes de tocar el módulo de prueba.

## commit-ci
⏱ 3:00 · Hasta aquí hemos comprobado código. Git también tiene puntos donde intervenir. Husky instala los hooks en esta demo. En pre-commit, lint-staged selecciona los .cs preparados y lanza dotnet format sobre esos archivos. Señala la línea COMPLETED del commit aceptado.
[click] En commit-msg Git entrega la ruta del mensaje a commitlint. «orders» no trae tipo ni asunto según esta convención. El hook devuelve 1 y ese commit local no se crea. Esta es la regla que a mí se me olvidaba.
[click] El agente corrige el mensaje y Git crea el commit. Otros clientes pueden saltarse los hooks locales. En la PR, CI puede verificar el rango de commits entre base y head y la rama puede exigir ese check.

## required-check
⏱ 3:00 · Volvemos a la skill. El diseño pide tokens. Mirad el fondo del componente. El script de esta demo inspecciona literales hexadecimales en TS y TSX fuera de la carpeta de tokens. Podríais aplicar una regla equivalente a CSS con el analizador adecuado.
[click] OrderBadge.ts:1. Ahí está el #ffffff que la guía pedía evitar. El comando de CI devuelve 1.
[click] El agente sustituye el literal por tokens.surface. Mismo comando, exit 0. Dejad que se lean ambos estados.
[click] Para que el rojo anterior frene la integración, el ruleset de la rama tiene que exigir Guardrails. La captura es del script. La obligatoriedad es una decisión del equipo en el servidor.

## hook
⏱ 2:30 · En el hook de Git, Git estaba a punto de crear un commit. Aquí el agente está a punto de usar una herramienta. Propone dotnet test con tail para leer solo las últimas líneas. Sin pipefail, el estado del pipe es el de tail.
[click] El host consulta PreToolUse antes de lanzar el shell. Este hook reconoce ese patrón y devuelve 2. En esta integración el host deniega la llamada y el agente recibe el motivo. Todavía no se han ejecutado los tests.
[click] El agente puede solicitar dotnet test directamente. Para aceptar la PR, CI ejecuta los tests sobre el commit candidato y guarda su propio resultado. El hook solo cubre el patrón de texto mostrado.

## evidence
⏱ 3:30 · Un caso de la demo de facturas. La regla es que A no puede leer una factura de B. El verificador devuelve dos tests verdes. Dadles un momento. ¿Aprobaríais el cambio?
[click] En esta variante se ha quitado la comprobación del tenant y se ha cambiado lo esperado de Forbidden a OK. Lee el nombre del test en voz alta. El proceso comprobó exactamente lo que decía la aserción modificada.
[click] Una medida que podemos tomar: exigir revisión del propietario al cambiar estos tests y el workflow que los ejecuta. En el IDE puedo mirar el diff. En un comando supervisado puedo pedir aprobación. Para una software factory desatendida delimito permisos, fijo un máximo de intentos y asigno a alguien el caso pendiente. CI verifica el commit y entregamos el artefacto de esa ejecución.

## greenfield
⏱ 2:00 · Si el repo nace el lunes, elegid un límite del primer cambio y dejad un comando que cualquiera pueda ejecutar, también CI y el agente. Probadlo con un caso que deba fallar.
[click] Si lleváis años con el repo, abrid el historial de PR. ¿Qué comentario os habéis cansado de escribir? Guardad el ejemplo, ejecutad el check en un módulo y mirad si el mensaje ayuda a corregirlo. Cuando os fiéis de él, exigidlo donde deba bloquear.

## contact
⏱ 2:00 · Mientras el coche llega al mirador, deja la pregunta y el QR en pantalla. Elige un caso de la sala si sobra tiempo de charla. Este tramo absorbe hasta dos minutos de margen; al minuto 40 empiezan los cinco minutos de preguntas.
