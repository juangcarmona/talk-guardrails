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
⏱ 2:00 · Empieza con los guardarraíles blandos: nos indican por dónde ir. La señalización orienta, pero podemos cruzar la línea.
[click] Añade los guardarraíles duros: nos mantienen dentro de los límites. El control impide continuar por el camino prohibido.
[click] Compara ambos con una evaluación del modelo. Puede sugerir un cambio o pedir que se detenga el flujo. En el segundo caso, el flujo tiene que aplicar el bloqueo; una petición escrita por el modelo no lo detiene por sí sola. Su evaluación no es determinista.
[click] Añade el criterio humano: una recomendación del revisor orienta; una aprobación obligatoria condiciona la integración.
[click] Añade la regla determinista: el compilador o Roslyn pueden emitir un warning que permite seguir, o un error que hace fallar la build local o en CI. Que exista bloqueo y que la evaluación sea determinista son ejes distintos. La antigua nota amarilla aludía a configurar la severidad de un mismo diagnóstico; ese detalle se puede explicar aquí oralmente, sin otro rótulo.

## written
⏱ 3:00 · Fiabilidad de los guardarraíles blandos. Lee el AGENTS.md: la persistencia se queda en infraestructura. Cuenta ejemplos propios de instrucciones que el agente no respetó.
[click] Señala el using de EF Core y el contexto que entra en OrdersController. La regla del equipo se ha incumplido.
[click] La build pasa. El compilador tiene todas las referencias que necesita. La salida solo certifica que compiló.
[click] Pregunta al público: «¿Os ha pasado?». Deja espacio para ejemplos y comentarios. Después pasa directamente a guardarraíles duros y las normas de un proyecto .NET. La anécdota personal sobre normas de estilo queda para el comentario oral.

## dotnet-kit
⏱ 1:45 · Directory.Build.props comparte configuración entre los proyectos bajo ese directorio. Nullable activa el análisis de nulos. TreatWarningsAsErrors hace fallar la compilación con avisos del compilador, incluidos los de sus analizadores. AnalysisLevel selecciona el conjunto de reglas recomendado del SDK. EnforceCodeStyleInBuild lleva las reglas de estilo compatibles a la build. Si quieres contar la anécdota de StyleCop, hazlo aquí.
[click] Señala las cuatro propiedades efectivas de Orders.Api. La configuración de Lighthouse también activa la auditoría NuGet, genera lockfiles y expone LighthouseModule al analizador con CompilerVisibleProperty.

## editorconfig
⏱ 1:45 · El archivo fija la convención y la severidad de cada diagnóstico. El ejemplo pide namespaces de archivo con IDE0161 y alineados con la carpeta con IDE0130.
[click] La build falla en la primera línea de OrderStyle.cs. El mensaje de IDE0161 pide convertir el bloque a namespace Orders.Api seguido de punto y coma. IDE0130 está configurado, pero este ejemplo dispara IDE0161.

## sonar-in-build
⏱ 2:30 · La referencia global instala SonarAnalyzer.CSharp 10.38.0.16364 en los proyectos de la solución. Roslyn ejecuta el analizador al compilar con dotnet build en local y en CI. Un IDE compatible puede mostrar los diagnósticos durante la edición.
[click] El ejemplo llama a app.Run(). ASP.NET Core ofrece RunAsync, que se puede esperar desde el programa principal.
[click] Lee S6966 con fichero y línea. La build termina con código 1. Usa severity = error o none en .editorconfig según la política de cada regla. Configura parámetros de reglas en SonarLint.xml, incluido como AdditionalFiles. WarningsNotAsErrors excluye un diagnóstico de la promoción global si todavía tiene severidad warning. Documenta el responsable y la fecha de caducidad de cada excepción. En un proyecto se incorporaron estas reglas desde el principio. La frase «desde el tercer PR se mantuvo en A» queda pendiente de confirmar con Juan. La calificación A la calcula el servidor Sonar con su análisis y métricas. El paquete ejecuta las reglas en la build y ayuda a impedir que entren esas incidencias.

## in-build
⏱ 3:00 · Presenta Lighthouse. En el módulo de ejemplo, LighthouseModule activa el analizador, referenciado como Analyzer. LH1002 compara referencias entre ensamblados y detecta la implementación de Billing aunque ningún tipo se use. El proyecto debería depender de Billing.Contracts.
[click] Lee los dos diagnósticos reales. LH1001 retoma la convención de AGENTS.md que pedía handlers internal sealed. LH1002 solo inspecciona referencias entre ensamblados. Quedan fuera los tipos expuestos, la reflexión y la inyección de dependencias en ejecución. La regla de no exponer entidades de dominio está documentada y sigue pendiente de automatizar.

## lighthouse-rehearsal
⏱ 1:00 · El workflow .NET ejecuta verify:dotnet. El script compila un módulo preparado para incumplir ambas reglas.
[click] La ejecución local del script confirma que rechaza la build. El verificador exige código distinto de cero y ambos IDs, así que un fallo ajeno a la regla no basta.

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
