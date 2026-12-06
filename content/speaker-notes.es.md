# Notas del ponente

Una sección `## scene-id` por hoja; `[click]` separa lo que se dice en cada paso. ▶ marca las escenas: arrancan solas al llegar, se quedan quietas en su último fotograma y entonces se habla. Primer borrador para NetCoreConf Barcelona 2026 (45 min, 10:15–11:00): hay que pasarlo en voz alta y recortar.

Tiempos orientativos: apertura y acto I hasta el minuto 12; acto II hasta el 20; acto III hasta el 38; cierre y preguntas, el resto.

## title

▶ Presentación. Quiénes somos (Juan, y Andoni si ha llegado). Pulsa M para echar la moneda: el coche arranca y se para a los pocos segundos. La idea de la charla en una frase: trabajando con agentes, pedirle las cosas a la IA no basta; hay que obligarla a trabajar como queremos.

## no-rails

▶ Una pista de grava, sin nada en el borde. Viene un camión, nos apartamos y nos vamos al barranco. GAME OVER. Así trabaja un agente al que solo le hemos dado un prompt: cuando algo le empuja, no hay nada que lo sujete.

## definition

Un guardarraíl es todo lo que evita que un cambio se salga de la carretera. Da igual que el cambio lo haga una persona o un agente. Hay dos maneras de hacerlo, y las vamos a ver en la carretera.

## paint-scene

▶ Ahora hay pintura y paneles en las curvas. El camión vuelve a invadir el carril, pisamos la línea y esta vez nos salvamos. La pintura avisa, pero no sujeta: si el coche se va, se va.

## barrier-scene

▶ Ahora hay bionda. El camión nos empuja, rozamos la barrera, saltan chispas y volvemos a la carretera. La barrera no pregunta y no depende de que el conductor esté atento.

## two-kinds

Ponemos nombre a lo que acabamos de ver.
[click] Blando: la regla está escrita y alguien tiene que decidir cumplirla. Documentación, ADR, AGENTS.md, warnings, checklists.
[click] Duro: si rompes la regla, la herramienta se para. Compilador, analizadores, hooks, checks de CI, políticas del harness. Nadie tiene que darse cuenta.

## determinism

¿Por qué importa tanto con agentes? Por el determinismo. Hacemos el mismo cambio diez veces.
[click] Con la regla en AGENTS.md, el agente la cumple casi siempre. Pongamos nueve de diez. La décima llega a producción, y no sabes cuál será.
[click] Con un test de arquitectura, falla las diez veces. Misma entrada, misma respuesta. Le da igual quién escriba el código.

## thesis

Esta es la idea de la charla. Con un agente, pedírselo no basta: hay que obligarle.
[click] Un prompt solo puede pedir. Una puerta puede negarse. El resto de la charla va de dónde poner esas puertas.

## soft-examples

Primero, lo que pedimos. Repasamos lo blando que casi todos tenemos en el repo.
[click] Las instrucciones del repositorio: AGENTS.md, CLAUDE.md, copilot-instructions.
[click] Los ADR y las specs: cuentan qué se decidió, pero nada comprueba que se siga cumpliendo.
[click] Las reglas en warning: salen en amarillo y la build sigue.
[click] Los prompts y las skills: funcionan si el agente las lee y se acuerda cuando toca.

## soft-practice

La pregunta que importa de cada regla es quién la comprueba. En la mayoría de los casos, nadie, o quien revisa si se acuerda o si tiene tiempo.
[click] Todo documentado, nada garantizado.

## soft-code

Un ejemplo real. La regla está en AGENTS.md: los controladores no tocan el DbContext.
[click] El agente escribe un controlador que lo toca, porque al repositorio le faltaba un método.
[click] Build verde, tests verdes, review aprobada, merge. La regla vivía en un fichero que nada ejecuta.

## all-green

▶ La carretera está perfectamente pintada, todo en verde, y aun así nos vamos al barranco. Pasamos a lo que sí sujeta.

## refuses

Lo duro: la regla pasa a formar parte del proceso. Si no se cumple, el proceso se para.
[click] No depende de que alguien se acuerde ni de que el modelo esté atento. Responde igual cada vez.

## surfaces

Hay cuatro sitios donde decir que no. Los vamos a recorrer en orden.
[click] En el commit: el commit no llega a crearse.
[click] En CI: el cambio no entra.
[click] En la build: no compila.
[click] Y en el harness del agente, que es lo nuevo: al agente se le para.
[click] Los tres primeros paran código. El cuarto para al agente: lo que hace y lo que dice que ha hecho.

## kerb

▶ Nivel 1: un bordillo. Es bajo, pero devuelve la rueda a la carretera.
[click] ▶ Nivel 2: una valla de madera. Aguanta más.

## commit-ci

[click] En el commit: formato, lint sin warnings, commitlint, detección de secretos. Es lo más fácil para empezar.
[click] En CI: tests, validación de arquitectura, conformidad con la spec y checks obligatorios con protección de rama.

## adoption-console

Un ejemplo de CI hecho en casa. En esta app un button a pelo está prohibido: se usa el del design system. Un script de veinte líneas recorre las plantillas y, si encuentra uno, sale con código 1 y CI se pone en rojo. La excepción existe, pero hay que marcarla a propósito. Este script empezó siendo un documento.

## steel

▶ Nivel 3: la bionda, la build. Aquí es donde nuestras builds de .NET pueden dar mucho más de lo que les pedimos.

## build

Tres cosas que se pueden activar mañana. TreatWarningsAsErrors: el warning blando de antes ahora para la build. Un analizador de Roslyn con severidad error, que rompe la build si un módulo cruza la frontera de otro. Y tests de arquitectura con NetArchTest, que no esperan a la revisión.

## build-console

Un paso más: un target de MSBuild que se ejecuta antes de resolver las referencias entre proyectos.
[click] Si un módulo referencia la infraestructura de otro, la build falla antes de compilar una sola línea.

## police

▶ Nivel 4: el harness del agente. Aquí no paramos el código, paramos al agente. El policía no discute: el coche se para.

## agent

Esto es lo que imponemos en el harness.
[click] Frescura: una verificación solo vale para el árbol exacto que se verificó. Si algo cambia, se vuelve a verificar.
[click] Veredictos honestos: un comando que falla no puede parecer que pasa. Lo vemos ahora en código.
[click] Límite de trabajo en curso: en el límite, el agente no puede empezar nada nuevo.
[click] Puerta de integración: el trabajo sin terminar no se puede integrar.

## agent-hook

Un hook PreToolUse de Claude Code. Se ejecuta antes de cada comando del agente. Si el agente lanza los tests a través de una tubería que esconde el código de salida, el hook sale con código 2.
[click] Con código 2 el comando no se ejecuta y el agente lee el motivo. Copilot y otros harness también tienen hooks.

## agent-console

Así se ve. El agente lanza dotnet test con un tail y el hook lo bloquea.
[click] La forma permitida usa pipefail, y entonces el veredicto lo da el propio test. Sin el hook, un rojo puede salir en verde y el agente te dice tan tranquilo que todo pasa.

## philosophy

La idea detrás de la etapa 4.
[click] Una regla que el agente no puede suspender no protege nada.
[click] Que el agente colabore no demuestra nada.
[click] Impón los límites y las pruebas. Las preferencias, déjalas como guía.

## black-spot

▶ Otra vez al barranco, en la misma curva. En carretera esto tiene nombre: punto negro.
[click] ▶ Y ahí es donde la autoridad de carreteras deja de pintar y pone bionda.

## takeaway

Cada guardarraíl blando es uno duro que nadie ha escrito todavía.
[click] ¿Por cuál empezar? Por el que se rompe una y otra vez en el mismo sitio.
[click] Y con agentes, pedírselo no basta: oblígales, y comprueba lo que dicen que han hecho.

## contact

▶ Fin del viaje: el coche aparca en el mirador. Gracias. Preguntas, batallitas, y vuestro próximo candidato de blando a duro.
