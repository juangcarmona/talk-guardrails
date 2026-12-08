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
⏱ 2:45 · Recupera el controlador de la build verde. NetArchTest examina los tipos compilados del namespace de controladores. La aserción exige que ninguno dependa de EF Core.
[click] Lee el nombre de OrdersController en el fallo de xUnit. Mueve el acceso a datos fuera del controlador. La copia corregida pasa el test. Si el equipo quiere que el fallo impida integrar, tiene que exigir en CI el check que ejecuta este test.

## msbuild
⏱ 2:15 · Señala el ProjectReference de Orders.Api. La demo solo permite referencias directas entre proyectos del mismo módulo. El target reúne las referencias que no cumplen esa regla y emite un error antes de resolver las referencias del proyecto.
[click] Lee el error con Orders y Billing.Infrastructure. En la demo solo se añadió la referencia, sin usar ningún tipo de Billing. Quitarla deshace el acoplamiento. Si los módulos necesitan comunicarse, el equipo debe definir qué contrato permite el diseño y reflejarlo en la regla.

## commit-ci
⏱ 3:30 · Conventional Commits fue la regla que a mí se me olvidaba. Git pasa a commit-msg la ruta del fichero con el mensaje. El hook entrega esa ruta a commitlint con --edit "$1". Un ejemplo válido es «feat: add order handler».
[click] Lee el fallo real de «orders». Commitlint marca tipo y asunto vacíos y el código 1 impide crear el commit local. CI usa la misma configuración para comprobar los mensajes entre la base y el head de la PR mediante --from y --to, con el historial necesario disponible. La protección de rama puede exigir ese check para integrar.

## required-check
⏱ 2:30 · La guía pedía usar tokens. Señala el hexadecimal en OrderBadge.ts y su reemplazo, tokens.surface. El comando de CI inspecciona el directorio ui.
[click] Lee el archivo y la línea que devuelve el script. Ese código 1 hace fallar Guardrails. La corrección devuelve 0. Para impedir el merge, configura Guardrails como check obligatorio.

## openspec-check
⏱ 2:30 · Ahora la regla está en la especificación. El delta añade un requisito y el ejemplo de la derecha aporta el escenario con WHEN y THEN.
[click] Lee el diagnóstico del cambio concreto. El workflow ejecuta openspec validate --changes --no-interactive y falla con ese requisito incompleto. El check cubre el documento. Los tests del servicio comprueban que realmente rechace pedidos vacíos.

## hook
⏱ 3:00 · El agente propone ejecutar un comando. PreToolUse permite al host interceptarlo. Queremos que el resultado de los tests conserve el código de salida del test runner.
[click] Enseña la salida al alimentar el hook con la llamada. En esta integración, exit 2 deniega el patrón seleccionado. El diagnóstico indica por qué el resultado del pipe puede engañar.
[click] El filtro se limita a ese patrón. Para verificar de verdad, el runner de confianza ejecuta los tests directamente. Lección: protege el veredicto además del código.

## evidence
⏱ 1:00 · Acota con sandbox y permisos lo que el agente puede hacer. Verifica el commit exacto con un runner de confianza. Decide qué artefacto llega a producción y cómo revertir.

## greenfield
⏱ 1:00 · Empieza con una build reproducible y un único comando que el equipo y CI puedan ejecutar. En .NET, usa global.json, .editorconfig y Directory.Build.props. Prueba un flujo crítico y un límite. En GitHub, CODEOWNERS pide revisión al equipo responsable, por ejemplo, cuando cambia .github/workflows/. Exige la aprobación del responsable en la protección de rama para que bloquee el merge. Define también quién revisa el propio archivo CODEOWNERS. Deja los comandos en AGENTS.md y separa las credenciales de entrega.

## brownfield
⏱ 1:00 · Captura un fallo recurrente y ejecuta el check en el paso que el equipo ya usa. Si hay mucha deuda, empieza con avisos, un módulo o las infracciones nuevas. Para CODEOWNERS, empieza con un módulo cuyo equipo pueda responder a las revisiones. Comprueba quién recibe las solicitudes y exige su aprobación cuando la revisión funcione. Pasa a bloquear con el check cuando sea fiable.

## contact
⏱ 1:00 · Deja que el coche llegue al mirador. Pregunta dónde pondrían el próximo guardarraíl. Pide un fallo concreto, cómo detectarlo y en qué punto bloquear. Deja el QR y la pregunta en pantalla durante los cinco minutos de preguntas.
