# Notas del ponente

Una sección `## id` por hoja; `[click]` separa lo que digo en cada paso. ▶ marca las escenas: arrancan solas, se paran en su último fotograma y entonces hablo. NetCoreConf Barcelona 2026, de 10:15 a 11:00. Objetivo: 40 minutos de charla y 5 de preguntas.

Tiempos de referencia: apertura hasta el 3:00, Stage 1 hasta el 13:00, Stage 2 hasta el 18:00, Stage 3 hasta el 34:00, Stage 4 hasta el 39:00.

Lo que va entre [corchetes] lo tengo que completar o confirmar yo antes de subir. La lista está al final.

## title

▶ Pulso M para echar la moneda y dejo que el coche arranque. Soy Juan, trabajo en Plain Concepts [y Andoni, si ha llegado]. Trabajo en un monolito modular en .NET donde buena parte del código lo escribe un agente [desde cuándo, y qué parte del código]. Esta charla va de una pregunta: cuando le escribes una regla al agente, ¿quién comprueba que la cumple?

## soft-code

Un caso [confirmar que es real y en qué repo pasó]. En el repo tenemos esta regla escrita para el agente: los controladores no tocan el DbContext.
[click] Al repositorio de pedidos le faltaba un GetById. El agente necesitaba leer un pedido y tomó el camino corto: fue directo al DbContext desde el controlador. El código compila y funciona.
[click] La build pasó, los tests pasaron y alguien aprobó la review. Os lo pregunto a vosotros: ¿quién tenía que haberlo parado? Lo dejo abierto; vuelvo a ello en la parte de CI.

## all-green

▶ Así acaba una regla que solo está escrita.

## definition

Llamo guardarraíl a cualquier cosa que mantiene un cambio dentro de lo aceptable, lo haga una persona o un agente. En la carretera que vais a ver, el coche es el cambio, y al volante va cada vez más el agente. Con agentes hay más cambios, llegan más rápido y los hace alguien que no tiene el miedo del que lleva dos años en el proyecto.

## no-rails

▶ Grava y nada en el borde. Llega el camión y nos vamos fuera.

## paint-scene

▶ El mismo camión, ahora con línea pintada. La pintura avisa, pero si te empujan, te sales.

## barrier-scene

▶ Y con barrera. Rozamos, saltan chispas y seguimos en la carretera. Tres finales distintos para el mismo camión.

## two-kinds

Les pongo nombre. Los distingo por dónde vive la regla: en un fichero que alguien lee o en algo que se ejecuta.
[click] Lo blando está escrito. AGENTS.md, un ADR, un warning, la checklist de la PR. Que se cumpla depende de que quien lo lee le haga caso, y eso vale para una persona y para un agente.
[click] Lo duro está en el camino por el que pasa el cambio. El compilador, un test, un hook, un check obligatorio en la rama. Si la regla no se cumple, el proceso para y nadie tiene que darse cuenta.

## determinism

Con agentes esta diferencia pesa más. Imaginad que pedimos el mismo cambio diez veces.
[click] Con la regla en AGENTS.md, el agente acierta casi siempre. El que se escapa me lo invento para la pantalla, por eso pone «ejemplo». Lo que no sabéis es en qué intento falla, y ese es el que llega a producción.
[click] El test de arquitectura para el cambio las diez veces, así que no llega ninguno. Le da igual quién haya escrito el código o cuántas veces lo intente.

## evidence

Esto ya está medido. Un estudio de este año lanzó 1.650 sesiones de Claude Code con una instrucción trivial en CLAUDE.md, que es el AGENTS.md de Claude Code: poner una anotación al principio de cada función. Cuantas más funciones escribe el agente en la sesión, menos la cumple: por cada una, las posibilidades bajan un 5,6 %. Técnicamente son odds, no probabilidad, pero la idea es la misma. El efecto no es lineal y los autores lo encontraron analizando a posteriori, así que lo tomo como una señal. En el estudio, el tamaño del fichero, la posición de la regla, los conflictos entre reglas o la arquitectura del proyecto no tuvieron un efecto que se pudiera medir: escribir mejor el AGENTS.md no arregla esto.
[click] Lo segundo es de Thinking Machines. Mandaron el mismo prompt mil veces a Qwen3-235B con temperatura cero y salieron 80 respuestas distintas entre sí. Las mil coinciden hasta el token 102 y se separan en el 103. La causa es el tamaño del lote en el servidor, que cambia con la carga: la respuesta que os da el modelo depende de con quién estéis compartiendo la GPU.

## two-axes

Por eso separo dos cosas: si el control bloquea o solo guía, y si decide siempre igual o depende de un modelo.
[click] Arriba a la izquierda, un warning del analizador. Siempre sale igual, pero la build sigue.
[click] Arriba a la derecha, lo que esta charla quiere que tengáis más: compilador, test de arquitectura, un hook que sale con código 2.
[click] Abajo a la izquierda, AGENTS.md y las skills. Ni bloquean ni deciden siempre igual.
[click] La casilla interesante es la última. Un revisor con IA como check obligatorio bloquea, pero no siempre de la misma manera. Usadlo, porque encuentra cosas que un linter no ve, pero no lo contéis como barrera. Birgitta Böckeler habla de controles inferenciales frente a computacionales.

## thesis

Si la regla importa, hazla ejecutable. Lo que queda de charla trata de dónde hacerla ejecutable en un proyecto .NET y de qué hace un agente para saltársela.

## soft-practice

Esto es lo blando que casi todos tenemos en un repo .NET, y para cada regla la pregunta que me hago es quién la comprueba. La del DbContext no la comprueba nadie. La del ADR, quien revisa, si se acuerda de que existe ese ADR. CA1848 pide usar LoggerMessage para no pagar el formateo del log; en warning no la comprueba nadie, porque un warning entre cuatrocientos no lo mira nadie [confirmar cuántos warnings tiene una build real nuestra, o quitar la frase].

## paint-claude-md

Ahora, ejemplos de cosas que vemos en repos de verdad. El primero, el CLAUDE.md. Claude Code busca ese fichero, así que existe solo para mandar al agente a AGENTS.md. La última línea es una regla: no escribáis instrucciones aquí.
[click] ¿Quién la comprueba? Nadie. Si mañana un agente añade una instrucción en este fichero, nada falla. Es pintura, y está bien que lo sea: es una preferencia, no un fallo que nos cueste dinero.

## paint-adr

Este me gusta porque el propio ADR lo dice. Decidimos que antes de cerrar una tarea, CI tiene que estar en verde, y que el agente lo comprueba siguiendo un comando. Y en las consecuencias negativas escribimos: la garantía vive en un prompt, depende de que el agente siga los pasos en orden, y no hay un test que lo compruebe.
[click] Es una decisión escrita y documentada, y sigue siendo pintura. Si el agente se salta el paso, nadie se entera hasta que algo rojo llega a main.

## paint-skill

Dentro de la misma skill de diseño puede haber de las dos cosas. Esta regla pide al agente que abra las pantallas de referencia y compare su resultado. Es criterio: nadie puede escribir un test para «se parece».
[click] Y esta otra, en el fichero de al lado: nada de colores en hexadecimal, todo por token. Esa sí se comprueba: un script de veinte líneas que busca colores en hexadecimal y corre en CI. Esta es su salida real con un componente de prueba que usa un rojo a mano: falla. El script está en el repo de la charla. Misma skill, mismo agente: una regla se lee, la otra se cumple.

## paint-pragma

Y una regla sobre las reglas, en el editorconfig. Las reglas MOD de debajo están en error: eso es barrera. Pero el comentario de encima dice que cada pragma que apague una tiene que decir por qué.
[click] Eso es pintura. Un pragma warning disable sin motivo compila igual. Es justo la primera trampa que veremos luego: si queréis que esto se cumpla, hace falta un check en CI que lo mire.

## good-paint

Lo blando no sobra. Es lo que el agente lee antes de actuar, y hay cosas que solo pueden ir ahí.
[click] Las preferencias y el criterio: cómo nombramos las cosas, qué estilo seguimos, cuándo tiene que parar y preguntar. Nada de eso cabe en un test.
[click] Las herramientas del repo: qué comando compila, cuál pasa los tests, qué script regenera el cliente. Un estudio de ETH Zúrich de este año encontró que los ficheros de contexto en general no mejoran la tasa de éxito y encarecen la inferencia más de un 20 %, así que lo que pongáis ahí tiene que ganarse el sitio.
[click] Y una prueba rápida para cada regla que escribáis: si no sabéis escribir el test, es una preferencia, y como preferencia se queda en el fichero.

## surfaces

Un proyecto .NET tiene cuatro barreras, y las ordeno por quién puede quitar cada una. Si el agente puede quitarla, para el agente no es una barrera. El commit lo salta cualquiera con una flag. La build la cambia quien edita el csproj, y el agente edita csproj. CI con rama protegida solo lo toca un admin; sin rama protegida, como veremos, el rojo solo avisa. La cuarta ya no está en la carretera, está dentro del coche: limita lo que puede hacer el conductor, y la controla quien gestiona la configuración gestionada, fuera del alcance del agente.

## kerb

▶ Primera etapa, el commit. Un bordillo: devuelve la rueda a la carretera, pero se pasa por encima.

## commit

Estos son unos hooks de husky como los que tenemos en proyectos .NET con frontend. En el pre-commit, CSharpier formatea los .cs que están en stage y lint-staged hace lo mismo en el frontend. En el commit-msg, commitlint valida el mensaje. Es lo más barato de montar y lo más fácil de saltar: al agente le basta con añadir --no-verify. Lo cerramos en la última etapa.

## fence

▶ Segunda etapa, la build. Una valla.

## build

La severidad de cada regla se decide en el .editorconfig, y se puede cambiar mañana. MOD002 es un analizador de Roslyn que escribimos nosotros y que prohíbe referencias entre módulos; está en error. CA1848 la dejo en warning a propósito, porque no todo tiene que ser duro. Si activáis TreatWarningsAsErrors, ese warning también rompe la build, salvo que lo saquéis con WarningsNotAsErrors.

## build-console

Si no queréis escribir un analizador, MSBuild ya os deja hacer algo parecido. En pantalla está solo el final de un target que corre antes de resolver las referencias entre proyectos. Antes de este Error, un ItemGroup saca el nombre del módulo del nombre del proyecto y se queda con los ProjectReference que apuntan a otro módulo; si hay alguno, la build falla. El target completo está en el repo de la charla.
[click] Esta es la salida real con un proyecto de ejemplo que está en el repo de la charla. Orders.Api referencia a Billing.Infrastructure y la build falla con el mensaje que hemos escrito, antes de compilar una línea. Como está en Directory.Build.targets, se aplica a todos los proyectos sin tocar ninguno.

## banned

Otro analizador, este ya hecho: BannedApiAnalyzers, de Microsoft. Le dais un fichero con las APIs que no queréis en el proyecto y el motivo. Aquí, DateTime.Now y UtcNow, porque queremos TimeProvider para poder probar el tiempo. Por defecto avisa; con esta línea del editorconfig, rompe la build. El paquete y el fichero van en Directory.Build.props, así que vale para todos los proyectos.
[click] Salida real con el proyecto de ejemplo. El agente escribe DateTime.Now, que es lo que ha visto en miles de repos, y la build le dice qué usar en su lugar. Ese mensaje es lo que lee el agente: escribidlo pensando en él.

## nullable

El clásico de .NET. Con nullable activado, el compilador avisa cuando podéis estar usando un null. Un warning, otra vez, que nadie mira. Con WarningsAsErrors nullable, todos esos avisos son errores.
[click] Salida real: el repositorio puede devolver null y el servicio usa el pedido sin mirar. La build falla.
[click] Y aquí está la trampa: el operador de exclamación le dice al compilador «confía en mí», y compila. Es una forma muy corta de pasar de rojo a verde, y un agente la encuentra [confirmar si lo hemos visto en un proyecto]. Esto no lo para el compilador; lo para quien revisa el diff, o un analizador que prohíba el operador si de verdad os importa.


## warnings-errors

Una línea en Directory.Build.props, y todos los proyectos la heredan: TreatWarningsAsErrors. Con EnforceCodeStyleInBuild, además, las reglas de estilo del editorconfig también cuentan en la build.
[click] Lo he probado con el proyecto de ejemplo: CA1848 en warning, como en la tabla de antes, más esta línea. La build falla.
[click] Así que, con esa línea, el CA1848 «en warning» de la tabla no es pintura: rompe la build. La misma línea del editorconfig es blanda o dura según una propiedad en otro fichero. Por eso la pregunta no es qué pone la regla, sino quién la comprueba.

## eslint

Lo mismo en el frontend. ESLint con dos reglas en error: nada de APIs deprecadas y nada de imports de espacio de nombres. Una API deprecada no es un aviso, es un error que el agente tiene que arreglar.

## steel

▶ Tercera etapa, CI. Barrera metálica.

## arch-test

¿Quién tenía que haber parado el controlador del principio? Esto. Es un test con NetArchTest: los tipos del namespace de controladores no pueden depender de Microsoft.EntityFrameworkCore.
[click] Y esta es la salida real de dotnet test contra el OrdersController del principio. Nombra la clase que rompe la regla. Corre en CI como check obligatorio sobre una rama protegida, así que el agente no puede desactivarlo desde su máquina.

## migrations

Uno de CI que no es un test. Cambiáis el modelo de EF Core y os olvidáis de la migración: compila, los tests en memoria pasan, y falla al desplegar. Desde EF Core 8 hay un comando para eso: has-pending-model-changes compara el modelo con la última migración.
[click] Salida real: he añadido un campo Total al pedido sin migración. El comando lo dice y sale con 1, así que el check falla y el merge no entra. Un agente cambia el modelo sin pestañear, y la migración se le puede olvidar [confirmar si nos ha pasado en un proyecto].


## lint-ci

Y en CI lo volvemos a pasar todo: CSharpier, que no está en pantalla, ESLint con cero warnings permitidos, y el script del sistema de diseño.
[click] Es lo mismo que los hooks del commit. La diferencia es quién lo puede quitar: el --no-verify se salta el hook en local, pero aquí se lo vuelve a encontrar.
[click] Y un aviso que nos hemos encontrado: si main no tiene checks obligatorios, por ejemplo en un repo privado del plan gratuito de GitHub, que no los permite, este CI avisa en rojo pero no impide el merge. Es una barrera pintada de rojo. Si la queréis de verdad, la rama protegida con checks obligatorios es lo que convierte este rojo en un no.

## openspec

Y la spec. Si los cambios se describen con OpenSpec, un workflow puede validar cada cambio que toca la carpeta openspec. La spec deja de ser una página de wiki: si el cambio no valida, el check se pone en rojo.

## in-car

▶ Última etapa, dentro del coche. No hay nadie más en la carretera: el conductor tira hacia el barranco, se enciende el testigo y el coche no le deja, vuelve solo a su carril. El conductor es el agente. Las tres etapas anteriores paraban el cambio en la carretera; esta para al agente antes de actuar.

## deny

En Claude Code eso es una regla deny: comandos que el agente no puede ejecutar. El bordillo del commit, el --no-verify, se cierra aquí.
[click] git push --force origin main coincide con la regla y no se ejecuta.
[click] El mismo push con -C punto en medio sí se ejecuta. La regla compara el texto del comando, no lo que hace: este texto no empieza por «git push», así que no coincide. Lo dice la propia documentación: una regla deny no es una frontera de seguridad. git commit -n también se la salta. Si la ponéis en managed-settings.json, el agente y el usuario no pueden quitarla. OWASP lo llama Excessive Agency: dar al agente la funcionalidad, los permisos y la autonomía mínimos, y aplicarlo fuera del modelo.

## agent-hook

Lo segundo es un chequeo antes de cada maniobra: un hook PreToolUse. Claude Code lo ejecuta antes de cada comando y le pasa el comando por la entrada estándar. Este mira si el agente lanza los tests a través de una tubería sin pipefail. Si es así, sale con código 2: el comando no se ejecuta, el agente lee el motivo por stderr y lo vuelve a intentar con pipefail. Copilot tiene también un hook preToolUse que puede denegar.

## agent-console

Y lo tercero, un testigo de avería que no se puede tapar. Con una tubería, el código de salida que ve el agente es el de tail. El agente ve las últimas cinco líneas, ve que el comando ha salido con cero y te dice que todo pasa, y lo que ve es verdad. Es poner cinta encima de la luz roja del salpicadero.
[click] Con pipefail, el código de salida lo dan los tests y el hook lo deja pasar. En PowerShell no hay pipefail: miráis $LASTEXITCODE justo después de dotnet test, sin tubería.

## stop-hook

Lo cuarto del coche: no le dejamos decir que ha terminado. Claude Code ejecuta los hooks Stop cuando el agente va a dar por acabado el trabajo. Este lanza dotnet test; si falla, sale con código 2, y con un 2 Claude Code no deja parar al agente: le pasa el mensaje y sigue trabajando. Se registra en .claude/settings.json, en hooks, Stop.

## stop-console

Así responde el hook con los tests en rojo del proyecto de ejemplo: el mensaje y el código 2. El agente lo lee y vuelve a ponerse con los tests.
[click] La segunda línea del hook está por esto. Cuando el agente ya está trabajando porque un hook Stop le paró, Claude Code se lo dice con stop_hook_active. Si no lo miráis y el test no puede pasar, el agente no termina nunca. Así, a la segunda, le dejamos parar y que cuente lo que no ha podido arreglar.


## gaming

Así se salta la IA una regla. Un agente optimiza para conseguir verde. Si el camino más corto pasa por apagar la barrera o tapar el testigo, lo toma. Estas son las cuatro formas que más vemos [confirmar cuáles hemos visto de verdad en proyectos].
[click] Suprimir el analizador con un pragma. Contra eso, un check en CI que rechaza supresiones nuevas sin justificación.
[click] Marcar el test como flaky y saltárselo. CODEOWNERS en la carpeta de tests, para que ese cambio necesite a una persona.
[click] Cambiar el propio test de arquitectura para que pase. Lo mismo: alguien revisa el diff de los tests.
[click] Y tapar el testigo escondiendo el código de salida, que es lo que hemos visto con el hook. Hay un coste en todo esto: cada falso positivo enseña a todo el mundo, agente incluido, a saltarse la barrera. Por eso prefiero pocas barreras y que acierten. Y cuando el agente diga «tests en verde», id a mirar el código de salida.

## black-spot

▶ La misma curva, otra vez fuera.
[click] ▶ Y ahí ponen la barrera. En carretera a esto lo llaman punto negro: el sitio donde la gente se sale una y otra vez, y donde por fin alguien pone barrera.

## ladder

¿Hasta dónde endurecer? Tomo la regla del principio y la subo de peldaño en peldaño.
[click] Recordada, en azul: está en AGENTS.md. El agente la lee y la cumple casi siempre.
[click] Avisada, en ámbar: un analizador en warning. Sale en la build, pero la build sigue.
[click] Detectada, ya en rojo: el test de arquitectura en CI. El cambio no entra en main.
[click] Imposible: en Orders.Infrastructure la referencia a EF Core lleva PrivateAssets compile. Orders.Api sigue usando el repositorio, pero ya no puede ver EF Core, y el controlador del principio da error CS0234 al compilar. Lo he probado en el proyecto de ejemplo. Subir un peldaño cuesta, así que lo subo cuando la regla se rompe una y otra vez en el mismo sitio.

## process

Para cerrar, lo práctico: cómo meter esto en el flujo de trabajo con agentes, para que endurecer sea un paso más y no un proyecto aparte.
Si el mismo comentario de review sale dos veces, antes de cerrar el PR lo convertimos en un test o un analizador.
Cada vez que entra una regla en AGENTS.md, nos preguntamos si se puede comprobar; si se puede, la comprobación entra con ella.
Si el agente se salta un paso de un prompt, como en el ADR de antes, ese paso pasa a un script.
Si dice «hecho» con los tests en rojo, un hook Stop.
Y si aparece un pragma o un Skip, motivo y una persona.

## takeaway

Esta frase la escribí para la primera versión de esta charla. Lo hemos visto pasar: una validación del design system que empezó siendo un documento, unos analizadores de arquitectura que empezaron siendo una convención en el .editorconfig.
[click] ¿Por cuál empezar? Por el que se rompe siempre en la misma curva. Lo tenéis en vuestro historial de PR: buscad el comentario de review que más veces habéis escrito.

## contact

▶ Gracias. Os dejo una pregunta para el turno de preguntas: ¿cuál es vuestro próximo punto negro?

---

## Pendiente de confirmar

- `title`: desde cuándo trabajamos con agentes y qué parte del código escriben (sin nombrar proyecto ni cliente).
- `title`: si Andoni llega, cómo nos repartimos (las notas están escritas para una sola voz).
- `soft-code`: que el caso de `OrdersController` y el `GetById` que faltaba es real, y en qué contexto pasó.
- `soft-practice`: cuántos warnings tiene una build real, o quitar la frase.
- `nullable`: si hemos visto a un agente usar el `!` para pasar la build.
- `migrations`: si hemos visto a un agente olvidar una migración.
- `gaming`: cuáles de las cuatro formas de saltarse lo duro hemos visto de verdad.
- `takeaway`: que la historia (validación que empezó como documento, analizadores que empezaron como convención) se puede contar sin decir de qué cliente es.
