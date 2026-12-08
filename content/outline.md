# OutRun en NetCoreConf Barcelona

El coche muestra qué cambia entre una señal y una barrera. Las demos llevan esa distinción a las reglas de un repo .NET, la build, los commits, CI y las llamadas a herramientas del agente.

## Guion

| Tiempo | Hoja | Escena | Qué mostrar |
| ---: | --- | --- | --- |
| 00:00–00:40 | Portada | event-cover | Presentación y pregunta de entrada |
| 00:40–01:10 | Patrocinadores | sponsors | Agradecimiento |
| 01:10–02:00 | Arranque | title | Vibe coding, pulsa M |
| 02:00–04:00 | La misma curva tres veces | three-roads | Grava, pintura y acero |
| 04:00–04:30 | Qué son los guardarraíles | definition | Límites aceptables |
| 04:30–05:30 | Blandos y duros | two-kinds | Orientar o bloquear |
| 05:30–07:00 | Quién decide y qué pasa | axes | Modelo, persona y Roslyn |
| 07:00–09:00 | De pintura a barrera | written | Regla en AGENTS.md que el compilador no comprueba |
| 09:00–10:40 | ¿Acaso no sé programar? | confession | Confesión de Juan |
| 10:40–13:10 | Normas en un proyecto .NET | dotnet-kit | Configuración efectiva y checks compartidos |
| 13:10–15:30 | Warnings as errors, ya | warnings-as-errors | CS8602 en aviso y error, adopción gradual, caso oral de Sonar |
| 15:30–19:30 | Una regla nuestra, comprobada por Roslyn | in-build | CQS001 con el handler que la incumple |
| 19:30–22:15 | Un test de arquitectura lo detecta | as-test | xUnit y NetArchTest |
| 22:15–24:30 | MSBuild también puede decir que no | msbuild | Referencia prohibida en el grafo de proyectos |
| 24:30–28:00 | Un commit rechazado | commit-ci | Formato, lint-staged y commitlint |
| 28:00–33:00 | Del documento al check obligatorio | required-check | Tokens y OpenSpec con fallos y correcciones |
| 33:00–36:00 | Un hook puede rechazar una llamada | hook | PreToolUse y el código de salida |
| 36:00–38:00 | ¿Quién puede hacer qué? | evidence | Permisos, commit verificado y artefacto de entrega |
| 38:00–40:00 | ¿Dónde pondrías el próximo guardarraíl? | contact | Mirador y QR del catálogo |
| 40:00–45:00 | Preguntas | contact | Mantener la pregunta y el QR |

Las [notas ES](speaker-notes.es.md) y [EN](speaker-notes.md) siguen las revelaciones. Si vas justo de tiempo, reduce el comentario oral de Sonar, el recorrido del kit y la hoja de entrega. Deja tiempo para leer CQS001 y explicar la diferencia entre el rechazo del hook y el veredicto del runner.

Las 14 familias y los ejemplos ampliados están en el [catálogo](../catalog/) ([ES](../research/guardrails-catalog.es.md), [EN](../research/guardrails-catalog.md)). Las [demos reproducibles](../research/snippets/README.md) enlazan al código y a sus capturas.
