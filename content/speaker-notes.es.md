# Notas del ponente

40 minutos de charla y 5 de preguntas. Cada [click] coincide con una revelación.

## event-cover
⏱ 0:40 · Abre con la pregunta del Roundtable: ¿qué guardarraíles tiene ya vuestro repositorio? Pensad en la última vez que os falló un build, alguien os dejó un comentario en una PR o GitHub os pidió una aprobación. Hoy vamos a ver qué protege cada uno cuando los cambios los escribe un agente.

## sponsors
⏱ 0:30 · Agradece a NetCoreConf y a los patrocinadores. Avanza a la escena del coche para arrancar.

## title
⏱ 0:50 · Con el coche parado: «Cada vez hay más gente desarrollando software con IA sin formación previa ni prácticas de ingeniería. Es lo que llamamos *vibe coding*.» Pulsa M: «Le describes lo que quieres al agente y, en minutos, tienes algo que parece funcionar.» El coche sigue por la misma carretera al aparecer el rótulo. Continúa hablando.

## three-roads
⏱ 2:00 · «Luego llega el primer cambio serio. Si no hay tests ni revisión, es fácil romper lo que ya funcionaba y enterarse tarde.» Deja que aparezca el camión y que el coche caiga. Haz una pausa. «Probemos esa misma curva con algo que nos indique por dónde ir.»
[click] Segunda pasada. Con pintura y señalización ya sabemos por dónde deberíamos ir. La línea sigue siendo cruzable. Con un agente, una instrucción concreta cambia lo que suele hacer, pero el resultado puede variar.
[click] Tercera pasada. El coche se desvía de nuevo y el acero lo contiene. La barrera también guía, mediante el límite físico. La protección vale para ese lado y ese tramo. En software también importa dónde instalamos nuestro control.

## definition
⏱ 0:30 · Vuelve a lo que acabamos de ver. El equipo decide qué cambios quedan dentro de los límites aceptables. Un guardarraíl puede orientar al agente para que se mantenga dentro, o intervenir cuando un cambio se sale.

## two-kinds
⏱ 1:00 · Pide al público un ejemplo de cada lado. Una convención de nombres ayuda a orientarse. Una operación que el servidor rechaza tiene una consecuencia distinta.
[click] La misma regla puede emitir un aviso o provocar un error según dónde y cómo configuremos su ejecución. Esto también permite endurecer una regla existente de forma gradual.

## axes
⏱ 1:30 · Recorre las evaluaciones de menor a mayor formalización. En cada fila pregunta cómo se decide y qué hace el workflow con la respuesta.
[click] Empieza con el modelo. Puede sugerir un cambio, o el workflow puede detenerse si el modelo lo pide. El criterio del modelo puede variar. La detención la ejecuta el workflow.
[click] Una persona también puede sugerir un cambio. En otro flujo, su aprobación es obligatoria para el merge.
[click] Termina con una regla explícita. Si Roslyn emite un aviso, el build sigue. Como error, hace fallar el build. Si ese build es obligatorio, el cambio tampoco se integra.
[click] Un modelo puede provocar un bloqueo. Una regla determinista puede quedarse en un aviso. Elige cómo evaluar la regla y qué consecuencia tendrá el resultado.

## written
⏱ 2:00 · Lee el AGENTS.md: la persistencia se queda en infraestructura. Un skill puede explicar el procedimiento y un ADR explicar el porqué.
[click] Señala el using de EF Core y el contexto que entra en OrdersController. La regla del equipo se ha incumplido.
[click] La build pasa. El compilador tiene todas las referencias que necesita. La salida solo certifica que compiló.
[click] Lección: cuando una regla importe lo suficiente, escribe la comprobación y decide dónde debe bloquear.

## confession
⏱ 1:40 · «Yo siempre he odiado que me impongan normas. Llevas cinco, diez o quince años programando, tienes tus manías y las de los demás te molestan. ¿Acaso no sé programar? Con un agente escribiendo código, empecé a ver para qué servían esas normas. Le ponen carriles. El agente no se ofende si falla la build. Puede leer el error y corregirse. Y a mí también me salvan. Siempre se me olvida el formato del mensaje de commit». Lección: un error concreto indica dónde corregir.

## dotnet-kit
⏱ 2:30 · Directory.Build.props activa nullable, convierte warnings en errores, selecciona el nivel de análisis y aplica las reglas de estilo en build. Es el punto común de la solución.
[click] En .editorconfig pon por escrito lo que debería comprobarse: namespaces de archivo, namespace alineado con la carpeta, interfaces con I. La severidad decide qué diagnóstico falla.
[click] BannedSymbols.txt veta DateTime.Now. El mensaje pide usar TimeProvider y le da al agente una alternativa concreta.
[click] Para las reglas propias del equipo, registra un analizador Roslyn y configura su ID en .editorconfig. Veremos CQS001 en acción.
[click] Para dependencias de capas, NetArchTest inspecciona el ensamblado. El test también tiene que ejecutarse.
[click] Directory.Packages.props centraliza las versiones de paquetes; global.json fija el SDK con rollForward desactivado.
[click] Husky invoca el formateo de lo preparado para commit y commitlint revisa el mensaje. CI repite el control sobre los commits del PR.
[click] El workflow ejecuta build, tests y dotnet format --verify-no-changes. Exige el check Guardrails en la protección de rama.
[click] Lee el SDK y las propiedades efectivas de MSBuild. Lección: comprueba la configuración que realmente hereda el proyecto.

## warnings-as-errors
⏱ 2:20 · En el greenfield, Sonar avisaba en CI y corregirlo exigía retrabajo. Decidimos actuar en cuanto aparecieran avisos. Incorporamos al build las reglas del paquete SonarAnalyzer.CSharp que podíamos aplicar: añade el paquete, configura la severidad de los diagnósticos y exige la build. El servidor sigue haciendo comprobaciones propias.
[click] Señala la línea que escribió el agente: label puede ser null y se dereferencia.
[click] Con TreatWarningsAsErrors=false, CS8602 aparece y el comando termina con exit 0.
[click] Con el ajuste activo, la misma línea y el mismo CS8602 producen exit 1. El código de salida cambia la consecuencia.
[click] Empieza por proyecto o sube regla a regla. WarningsNotAsErrors conserva el aviso mientras haya una excepción temporal con responsable y fecha. Lección: el agente recibe fichero, línea y diagnóstico.

## in-build
⏱ 4:00 · Una convención del equipo decía que los handlers debían ser internal y sealed. CQS001 lleva esa convención de la wiki y .editorconfig a un DiagnosticAnalyzer que ejecuta el compilador.
[click] Lee la comprobación: busca el símbolo de ICommandHandler y compara la definición original de la interfaz. Comprueba visibilidad y que la clase esté sellada. El handler público incumple la regla; .editorconfig fija CQS001 como error.
[click] Lee la salida: fichero, línea, identificador y nombre del handler. La corrección es cambiarlo a internal sealed. Enseña dónde aplicarías esta técnica a una regla que aún vive en una wiki.
[click] MOD001–MOD005 son ejemplos de la misma familia: límites de implementación, visibilidad de entidades y ubicación de controladores. Lección: da a cada convención un diagnóstico y una corrección que se puedan leer.

## as-test
⏱ 2:45 · Volvemos al controlador. La build verde no comprobaba la regla. NetArchTest inspecciona el ensamblado de la API, restringe el namespace y busca dependencias de EF Core.
[click] xUnit devuelve el tipo infractor. En la copia corregida se separa la persistencia y el test pasa. Pregunta en qué workflow se exige ese test.
[click] Usa arquitectura para dependencias, integración para comportamiento y mutación para evaluar los propios tests. Lección: un test protege el merge cuando pasar ese test es obligatorio.

## msbuild
⏱ 2:15 · Orders intenta referenciar Billing.Infrastructure. Enseña el enlace del proyecto y el target que compara el prefijo del módulo antes de resolver referencias.
[click] Lee el rechazo de MSBuild. Nombra el módulo que intenta el enlace y la implementación que debe evitar.
[click] Reorienta al agente hacia un contrato permitido. Lección: protege el grafo de proyectos en build y las dependencias de tipos con el test de arquitectura.

## commit-ci
⏱ 3:30 · Conventional Commits fue la regla que a mí se me olvidaba. «orders» no cuenta qué clase de cambio se está haciendo.
[click] Lee los dos hooks. Pre-commit usa lint-staged para pasar a dotnet format los ficheros preparados. Commit-msg entrega a commitlint el fichero del mensaje.
[click] En las dos ejecuciones, dotnet format termina. Commitlint rechaza «orders» por tipo y asunto vacíos, y acepta «feat: add order handler».
[click] Repite commitlint en CI sobre los commits del PR. Lección: el agente puede reparar el mensaje al primer intento y el servidor puede exigir el mismo resultado.

## required-check
⏱ 5:00 · La guía pedía usar tokens. Muestra el color directo junto a la versión que usa tokens.surface. El skill da al agente contexto y el comando que debe ejecutar.
[click] Lee el archivo y la línea del fallo. Corrige el color, vuelve a ejecutar el mismo comando y comprueba el exit 0. Lección del script: una regla del documento puede señalar exactamente dónde corregir.
[click] Pasa a OpenSpec. El delta añade un requisito de validación y le falta un escenario. Enseña la corrección con WHEN y THEN.
[click] Muestra el check que falla, el detalle del escenario y el check verde después de corregir. Lección de OpenSpec: valida el documento de cambio; el comportamiento se prueba aparte.
[click] El script de diseño fue un documento y los analizadores fueron convenciones de .editorconfig. CI ejecuta los comandos y la protección de rama exige el resultado. Lección: decide dónde se vuelve obligatorio lo que antes se pedía por escrito.

## hook
⏱ 3:00 · El agente propone ejecutar un comando. PreToolUse permite al host interceptarlo. Queremos que el resultado de los tests conserve el código de salida del test runner.
[click] Enseña la salida al alimentar el hook con la llamada. En esta integración, exit 2 deniega el patrón seleccionado. El diagnóstico indica por qué el resultado del pipe puede engañar.
[click] El filtro se limita a ese patrón. Para verificar de verdad, el runner de confianza ejecuta los tests directamente. Lección: protege el veredicto además del código.

## evidence
⏱ 2:00 · Tres preguntas. Acota con sandbox y permisos lo que el agente puede hacer. Verifica el commit exacto con un runner de confianza y protege tests y workflow. Verifica qué artefacto llega a producción y cuándo se puede seguir o revertir. Lección: que el agente termine y que aceptemos su trabajo son decisiones distintas. El catálogo desarrolla el alcance, los controles de entrega y las excepciones.

## contact
⏱ 2:00 · Deja que el coche llegue al mirador. Pregunta dónde pondrían el próximo guardarraíl. Pide elegir un fallo que se repita, cómo detectarlo y en qué punto bloquear. Abre el catálogo para ver la lista y los ejemplos reproducibles. Al llegar a 40:00, deja el QR y la pregunta en pantalla durante los cinco minutos de preguntas.
