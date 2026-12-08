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
| 04:30–06:30 | Tipos de guardarraíles | two-kinds | Blandos, duros y evaluación por modelo, persona o regla fija |
| 06:30–09:30 | ¿Podemos fiarnos de AGENTS.md? | written | Instrucciones, controlador, build verde y pregunta al público |
| 09:30–11:15 | Directory.Build.props | dotnet-kit | Nulos, avisos, nivel de análisis y estilo en build |
| 11:15–13:00 | .editorconfig | editorconfig | Namespace de archivo y fallo IDE0161 |
| 13:00–15:30 | Reglas de Sonar en la build | sonar-in-build | Paquete global, S6966 y ajuste de severidad |
| 15:30–18:30 | Un handler público rompe la build | in-build | Lighthouse aplica con LH1001 la regla escrita en AGENTS.md |
| 18:30–19:30 | ¿Quién vigila la barrera? | lighthouse-rehearsal | El verificador exige que ambos diagnósticos rechacen la build |
| 19:30–22:15 | Test de arquitectura | as-test | El controlador compila y NetArchTest detecta su dependencia de EF Core |
| 22:15–24:30 | MSBuild y las referencias entre proyectos | msbuild | El target rechaza un ProjectReference aunque esté sin usar |
| 24:30–28:00 | Un commit rechazado | commit-ci | commit-msg en local y commitlint sobre los commits de la PR en CI |
| 28:00–30:30 | Tokens de diseño en CI | required-check | El script señala un color hexadecimal literal |
| 30:30–33:00 | OpenSpec valida la especificación del cambio | openspec-check | Validación de un requisito sin escenario |
| 33:00–36:00 | Un hook puede rechazar una llamada | hook | PreToolUse y el código de salida |
| 36:00–37:00 | ¿Quién puede hacer qué? | evidence | Permisos, commit verificado y artefacto de entrega |
| 37:00–38:00 | Greenfield desde el primer día | greenfield | Qué activar en un repo nuevo |
| 38:00–39:00 | Por dónde empezar en brownfield | brownfield | Un primer check a partir de un fallo real |
| 39:00–40:00 | ¿Dónde pondrías el próximo guardarraíl? | contact | Mirador y QR del catálogo |
| 40:00–45:00 | Preguntas | contact | Mantener la pregunta y el QR |

Las [notas ES](speaker-notes.es.md) y [EN](speaker-notes.md) siguen las revelaciones. Si vas justo de tiempo, acorta el comentario oral de Sonar y la hoja de entrega. Deja tiempo para leer los diagnósticos de Lighthouse y para explicar cómo el verificador comprueba ambos.

Las 14 familias y los ejemplos ampliados están en el [catálogo](../catalog/) ([ES](../research/guardrails-catalog.es.md), [EN](../research/guardrails-catalog.md)). Las [demos reproducibles](../research/snippets/README.md) enlazan al código y a sus capturas.
