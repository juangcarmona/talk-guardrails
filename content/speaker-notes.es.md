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

## guidance
⏱ 3:20 · Recorre las cuatro filas. Enseña dónde escribirías una regla compartida del repo, qué pondrías en un skill y por qué mantendrías el ADR junto al módulo que lo implementa. Un skill puede aportar procedimiento, comandos y ejemplos. El agente interpreta cuándo usarlo y cómo seguirlo. La validación ejecutable del sistema de diseño se puede invocar aparte.
[click] Baja al producto. «Cancelar un pedido» deja abierta una decisión que cambia el comportamiento. La especificación dice cuándo se permite, un ejemplo de aceptación lo hace concreto, y el test puede probarlo. Explica qué gana un agente cuando recibe solo el contexto de la tarea, incluido un ejemplo real del repo. OpenSpec y producto como código sirven para mantener ese conocimiento revisable.

## written
⏱ 2:00 · Lee la regla de AGENTS.md. Si el agente entiende «deja persistencia en infraestructura», debería mantener el controlador separado de EF Core. Dale al público unos segundos para pensar qué comprobaría el build normal.
[click] El ejemplo de OrdersController está en el repo. Señala la referencia a OrdersDbContext y el using de EF Core. Ambos son válidos para el compilador cuando tiene esas referencias. La infracción está en la arquitectura elegida por el equipo.
[click] Pregunta qué tendría que observar una comprobación para detectar el problema. Conserva este ejemplo durante el bloque, con el contexto necesario para interpretar cada salida.

## soft-to-hard
⏱ 0:40 · Si importa mantener EF Core fuera del controlador, convierte la regla en una comprobación que pueda fallar. Decide dónde debe exigirse que pase y quién puede cambiar esa comprobación. Volveremos a los veredictos con el runner de confianza. Ahora vamos a ver el test.

## as-test
⏱ 3:20 · Lee el test de arriba abajo. Inspecciona el ensamblado de la API, acota el namespace de los controladores y busca dependencias de EF Core. Señala que estamos comprobando una propiedad específica del código compilado. NetArchTest y ArchUnitNET permiten expresar más reglas sobre capas, namespaces y dependencias.
[click] Dibuja la relación de la salida con el código anterior. xUnit lista OrdersController como infractor. La salida se capturó en la solución de ejemplo. Supón que la corrección pasa el acceso a la capa adecuada y vuelve a correr ese test. Un test puede detectar el acoplamiento que se diseñó para buscar.
[click] Sigue el resultado hasta su efecto. Si un desarrollador puede omitir el check al integrar, un test rojo por sí solo no protege la rama. Haz que el check sea requerido donde se hace el merge.

## in-build
⏱ 3:15 · En el PDF original, CA1848 se quedaba como warning y MOD002 era error. Aquí enseñamos el mismo cambio de severidad con una regla sencilla que cualquiera puede ver. BannedSymbols.txt veta DateTime.Now y sugiere TimeProvider. Explica por qué ayuda a controlar el reloj en pruebas. La configuración de warning es ilustrativa.
[click] Cambia a error y señala RS0030 en la salida real. El analizador evalúa el símbolo en C# y el build falla por la severidad configurada. Discute a qué proyectos se aplica el .editorconfig. La compilación local da feedback rápido, y un build requerido protege la integración.
[click] Conecta Nullable y CS8602, TreatWarningsAsErrors y DiagnosticAnalyzer para cuando las reglas disponibles no cubren la convención del equipo. Promueve el diagnóstico específico que te interesa y revisa cómo gestionas las supresiones.

## msbuild
⏱ 2:20 · Cambia de superficie. Un enlace de proyecto puede estar prohibido por arquitectura antes de analizar el código que lo usa. El ejemplo añade a Orders.Api una referencia a Billing.Infrastructure.
[click] Lee la salida capturada de Directory.Build.targets. El target inspecciona ProjectReference y dispara Error si el prefijo del módulo no coincide. Un módulo real puede exponer proyectos de contratos que deba permitir la regla. La demo inspecciona la referencia declarada que aparece en el proyecto.
[click] Contrasta con NetArchTest y da una regla de elección. Si te importa la referencia entre proyectos, puedes cambiar el grafo y protegerlo en build. Si te importa qué tipos usa un controlador, comprueba los tipos. Ambas capas se pueden combinar.

## checks
⏱ 2:05 · Lee la primera columna y pide que el público elija el sitio antes de mirar a la derecha. Un compilador no conoce cuándo se puede cancelar un pedido. Un test de dominio expresa ese invariante y un test de integración con Testcontainers comprueba que el resultado coincide con el entorno de persistencia. Stryker.NET responde a una pregunta distinta: cuánto falla la suite cuando cambiamos el programa deliberadamente. Si el tiempo se acorta, quédate con el ejemplo de cancelación.

## commit-ci
⏱ 4:00 · Distingue la máquina local del servidor. Husky puede invocar dotnet format o commitlint. Esa ejecución puede impedir este commit local, pero hay otros clientes y otras vías para generar commits. En CI puedes ejecutar el mismo comando contra el candidato a merge.
[click] Recupera el skill de diseño. Pide usar tokens, da ejemplos y muestra el procedimiento. La condición medible es dónde se permiten colores sueltos. El PDF original cuenta que la guía de diseño se convirtió en un script. La reunión entre ambas capas es el código de salida.
[click] Sigue el efecto hasta GitHub. Automatizar la ejecución de un script aporta feedback. Configurar el check como obligatorio para esa rama cambia la consecuencia. Lo mismo con OpenSpec cuando hay un formato verificable, y con revisión de propietarios cuando hace falta criterio. Identifica quién puede cambiar los checks o aplicar una excepción.

## delivery
⏱ 3:00 · Empieza en restore. Un lockfile fija la resolución esperada en modo bloqueado y NuGet Audit informa de vulnerabilidades conocidas. En el artefacto, un SBOM describe componentes y una firma da una forma de verificar identidad e integridad. Explica con un ejemplo dónde se toma la decisión de despliegue. En ejecución, un canary, un umbral de errores y un rollback limitan el efecto de un fallo que se escapó.
[click] Pide clasificar un SBOM. Generarlo aporta evidencia. Rechazar un paquete o una imagen por una política explícita es otra operación. Aplica la misma distinción a alertas de OpenTelemetry y a un rollback configurado.

## hook
⏱ 3:00 · Dibuja la frontera de la llamada de herramienta. El agente propone, el host recibe y el hook se dispara en un punto configurado. Menciona que los eventos y el formato de respuesta dependen de la plataforma.
[click] La salida viene de ejecutar el script con la entrada que recibe PreToolUse. Este hook rechaza el patrón mostrado para evitar una lectura falsa del código de salida. El exit 2 se refiere a esta integración de Claude Code. La comprobación de patrones tiene una cobertura limitada.
[click] Conecta con el ejemplo de xUnit. Para aceptar un cambio, el ejecutor de confianza puede correr dotnet test directamente, guardar el resultado y atribuirlo al commit que realmente verificó.

## authority
⏱ 2:00 · Traza las tres fronteras. El sandbox gobierna lo que el proceso puede leer, escribir o alcanzar. Las credenciales y el servicio gobiernan qué operaciones remotas se aceptan. La aprobación y el presupuesto gobiernan si el agente puede seguir por sí solo y cuántos intentos tiene. Pon como ejemplo una identidad que puede proponer un cambio pero requiere una autorización externa para integrarlo. Un check de CI protege la transición que le han asignado.

## evidence
⏱ 2:00 · Un Stop hook puede pedir otra corrección tras un fallo. El límite de reintentos debe permitir terminar con estado fallido. Terminar y aceptar tienen responsables distintos.
[click] Imagina que cambian los tests junto con el código. A veces corregir el test es legítimo. La evidencia requiere revisar ese cambio, proteger el flujo de verificación y ejecutar sobre el commit que se va a integrar.
[click] El mismo commit debe llegar a la revisión y al check. Si cambia, se vuelve a verificar. Para el despliegue se puede aplicar el mismo vínculo al artefacto.

## takeaway
⏱ 0:40 · Vuelve a la curva y al punto negro. ¿Qué fallo se repite en vuestro repo?
[click] Escribe cómo observarlo, quién debe poder dar el paso y qué resultado tiene que bloquearlo. Algunas reglas seguirán siendo guía, y los casos que requieren criterio pueden resolverse con revisión.

## contact
⏱ 1:20 · Cierra con el mirador y deja visible la pregunta. A partir de 40:00, cinco minutos de preguntas. Si el público necesita ejemplos, vuelve a la matriz o al mapa de compilación y tests.
