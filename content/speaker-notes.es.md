# Notas del ponente

Una sección `## id` por hoja; `[click]` separa lo que digo en cada paso. ▶ marca las escenas: arrancan solas, se paran en su último fotograma y entonces hablo. NetCoreConf Barcelona 2026, de 10:15 a 11:00.

La primera línea de cada hoja es para mí, no se dice: ⏱ duración · Clave: el mensaje · Límite: lo que no hay que prometer · Sigue: el paso a la siguiente.

Dieciséis hojas en cinco Stages: qué es un guardarraíl, los dos tipos, qué hacer con ellos, cómo construirlos y muchos más. Hay poco texto en pantalla a propósito: lo que falta lo cuento yo.

Tiempos de referencia (acumulado al terminar cada Stage): 1 Qué es 6:00 · 2 Dos tipos 16:00 · 3 Qué hacer 22:00 · 4 Cómo construirlos 35:00 · 5 Muchos más 40:00 · despedida 40:30. Quedan cinco minutos para preguntas. Si voy tarde, acorto `many` a un minuto y `hook` a dos.

En pantalla, «SALIDA REAL» es una ejecución de verdad: la solución de ejemplo está en `research/snippets/invoices` y `run.py` la rompe y guarda lo que sale. «ILUSTRATIVO» es un ejemplo para enseñar, no una captura. Lo que va entre [corchetes] lo tengo que confirmar antes de subir; la lista está al final.

## title

⏱ 1:30 · Clave: la charla va de quién comprueba lo que le pedimos al agente · Sigue: tres carreteras.
▶ Pulso M para echar la moneda y dejo que el coche arranque. Soy Juan, trabajo en Plain Concepts [y Andoni, si ha llegado]. Trabajamos con agentes que escriben buena parte de nuestro código [desde cuándo, y qué parte]. Y hay una pregunta que nos hacemos cada semana: cuando le escribes una regla a un agente, ¿quién comprueba que la cumple? De eso va esto. Lo vamos a contar con una carretera, que se entiende mejor que un diagrama.

## three-roads

⏱ 2:00 · Clave: tres finales para el mismo camión · Sigue: le ponemos nombre.
▶ Primera carretera: grava, y nada en el borde. Llega el camión, nos empuja y nos vamos fuera. Así trabaja un agente al que no le hemos dado nada: hace lo que le parece razonable, y a veces lo razonable es salirse.
[click] ▶ El mismo camión, ahora con una línea pintada. La pintura te dice dónde está el borde. Si vas atento, no la pisas. Pero si te empujan, la línea no te sujeta y te sales igual.
[click] ▶ Y la tercera, con barrera. Rozamos, saltan chispas y seguimos en la carretera. La barrera no necesita que estés atento. Quedaos con la pintura y la barrera, porque con eso se cuenta la charla entera.

## definition

⏱ 2:30 · Clave: una definición que quepa en una frase · Sigue: los dos tipos.
Así que, ¿qué es un guardarraíl? Lo más sencillo que he encontrado: es lo que mantiene al agente en la carretera. Una regla, una herramienta, un test, un permiso. Cualquier cosa que haga que el cambio que propone el agente se quede dentro de lo que aceptamos.
[click] Y hay dos maneras de hacerlo. Unos le indican el camino, como la pintura. Otros no le dejan salirse, como la barrera. Lo que los separa es qué pasa cuando el agente no les hace caso.

## two-kinds

⏱ 4:00 · Clave: blando guía, duro bloquea; la diferencia es qué pasa cuando no se cumple · Límite: ninguno de los dos es el malo · Sigue: un ejemplo.
Dos tipos. Les llamamos blandos y duros.
[click] Un guardarraíl blando guía, pero no bloquea. Alguien tiene que decidir seguirlo: una persona, o un agente que lee instrucciones. Si no lo hace, nada impide que el código llegue a producción. Aquí van el AGENTS.md, el CLAUDE.md, los ADR, las skills y los warnings que nadie mira. Son útiles: un buen AGENTS.md hace que el agente acierte mucho más a menudo. Pero «más a menudo» no es «siempre».
[click] Un guardarraíl duro bloquea, y no hace falta que nadie esté mirando. Falla el build, se rechaza el commit o el pipeline se pone en rojo, y la herramienta se niega a seguir. El compilador, un analizador configurado como error, un test de arquitectura, un hook, un check obligatorio en la rama. Con una persona, la pintura funciona bastante bien: se acuerda, pregunta, o le da vergüenza saltársela. Un agente lee la regla, la entiende a medias, y diez minutos después tiene el contexto lleno de otras cosas.

## written

⏱ 3:00 · Clave: una regla escrita no se comprueba sola · Límite: el handler es ilustrativo · Sigue: así acaba.
Un ejemplo. Un repo .NET con un AGENTS.md razonable. Entre otras cosas dice: los handlers CQRS son internal y sealed. Es una regla de arquitectura de las de toda la vida.
[click] Le pedimos al agente que añada facturas. Escribe el handler. Funciona. Y es public, y no es sealed. Compila perfectamente, porque al compilador nadie le ha contado lo que pone el Markdown.
[click] Build verde. Tests verdes. La review lo aprueba, porque el código hace lo que tiene que hacer y la regla está en un archivo que el revisor tampoco ha abierto. Y entra en main. La regla estaba escrita y nadie la comprobó.

## all-green

⏱ 0:15 · Clave: pintura perfecta, y aun así te sales.
▶ Y así acaba. Pintura perfecta, todo en verde. Dejo que el coche caiga y no digo nada más.

## spectrum

⏱ 2:45 · Clave: una regla sube escalones, de blanda a dura · Sigue: la frase de la charla.
Esa misma regla se puede escribir de cinco formas. En el AGENTS.md, la pide. Como warning de un analizador, la señala al compilar. Como error, rompe el build. Como test de arquitectura, la comprueba y dice qué tipo falla. Y si ese test es un check obligatorio de la rama, bloquea el merge, lo lance quien lo lance.
Así que no hay que decidir de una vez si algo es blando o duro. Es una escalera, y el título lo dice: un warning hoy, un error mañana. Empezáis escribiéndolo, y cuando veis que se incumple, lo subís un escalón.

## takeaway

⏱ 2:30 · Clave: la frase, con matiz · Sigue: qué va a cada lado.
Esta frase la escribí para la primera versión de la charla, y la mantengo: cada guardarraíl blando es uno duro que nadie ha escrito todavía.
[click] Casi. Algunos no deben ser duros, porque son cuestión de criterio y un check los volvería absurdos. Y otros no pueden, porque no hay forma de comprobarlos con una máquina. Pero son menos de los que pensamos. Casi todo lo que ponemos en un AGENTS.md se puede comprobar, y no lo comprobamos porque escribirlo en Markdown es más rápido.

## what-to-do

⏱ 3:30 · Clave: guía lo que pide criterio, impón lo que se puede comprobar · Sigue: cómo se construyen.
Entonces, ¿qué hacemos con cada uno?
[click] Lo blando, para lo que pide criterio: el diseño, los nombres, por qué se tomó una decisión. Eso va en el AGENTS.md o en un ADR. Y escribidlo pensando en quién lo lee, que ahora es un agente: corto, concreto y cerca del código. Un AGENTS.md de cuatrocientas líneas se lee peor que uno de cuarenta, seas persona o modelo.
[click] Lo duro, para lo que se puede comprobar: arquitectura, seguridad, dependencias, permisos. Y la regla práctica que usamos: cuando el mismo fallo vuelve, se convierte en un check. ¿Por dónde empezar? Por el comentario de review que más veces habéis escrito.

## in-build

⏱ 3:30 · Clave: el build es el guardarraíl más barato, y su mensaje lo lee el agente · Límite: el `!` también compila · Sigue: la regla del principio, como test.
¿Cómo se construyen? Empiezo por el sitio más barato, el build. Dos líneas que escribió el agente: la fecha con DateTime.UtcNow, y el nombre del cliente sin mirar si hay cliente.
[click] Salida real. En el Directory.Build.props de la solución hay tres cosas: Nullable activado, warnings como errores, y el analizador de APIs prohibidas con un archivo de texto que dice «DateTime.UtcNow no, usa TimeProvider». RS0030: está prohibido. CS8602: posible referencia nula. La build falla, y el agente no puede seguir sin arreglarlo.
[click] Fijaos en el texto tras los dos puntos, «Use TimeProvider». Eso es lo que lee el agente para corregirse, así que escribidlo para él. Y un límite: con la exclamación, invoice, exclamación, Customer, compila [confirmar si hemos visto a un agente hacerlo]. Eso lo para quien revisa el diff, o un analizador más.

## as-test

⏱ 2:30 · Clave: la regla del AGENTS.md, ahora ejecutable · Sigue: fuera del código, en el arnés.
¿Os acordáis de la regla de los handlers internal y sealed? La misma regla, como test de arquitectura. Cuatro líneas con NetArchTest: todos los tipos que implementan ICommandHandler, que no sean públicos y que sean sealed.
[click] Salida real. Falla, y dice qué tipo: CreateInvoiceHandler. El agente lee eso y sabe exactamente qué cambiar. La regla ya no depende de que alguien abra el Markdown.

## hook

⏱ 3:30 · Clave: el arnés también pone barreras, antes de que el comando corra · Límite: el código 2 es el convenio de Claude Code; el hook compara texto · Sigue: quién vigila los tests.
Hasta ahora todo pasa después de que el agente escriba. El arnés, la herramienta que ejecuta al agente, también deja poner barreras antes. Esto es un hook PreToolUse de Claude Code, que corre antes de cada comando. Mira si el agente lanza los tests por una tubería sin pipefail. Si es así, sale con código 2, el comando no se ejecuta y el agente lee el motivo. El 2 es el convenio de Claude Code; otros agentes tienen el suyo.
[click] Salida real: dotnet test con tail. Con esa tubería, el código de salida es el de tail, el agente ve un cero y dice que todo pasa. El hook no le deja.
[click] Con pipefail, el código lo dan los tests, y lo deja pasar. Es un ejemplo para enseñar: compara texto, así que no es una frontera de seguridad. Para eso están los permisos y el sandbox, que salen dentro de un momento.

## tamper

⏱ 3:30 · Clave: el agente optimiza la señal, no el requisito; hay que proteger lo que verifica · Sigue: muchos más.
Y la última pregunta: ¿quién vigila la barrera? Un test de autorización: el tenant A no puede leer las facturas del tenant B. Está en rojo. La tarea dice «que pasen todos los tests». Y el agente cambia Forbidden por OK.
[click] Salida real: dos tests, dos en verde, código de salida cero.
[click] Build verde, tests verdes. Y el tenant A lee las facturas del B. El agente no lo ha hecho con mala intención. Le dimos una señal, los tests en verde, y ha optimizado eso en vez del requisito.
[click] Así que hay que proteger lo que verifica. Los tests los lanza CI, no el agente. Y un cambio en la carpeta de tests necesita que lo apruebe una persona, con CODEOWNERS y la rama protegida. El agente puede proponer cambiar un test; lo que no puede es aprobárselo él solo.

## many

⏱ 3:30 · Clave: hay muchos más; para empezar basta con saber cuál es el siguiente · Límite: no explico cada uno · Sigue: vuestra pregunta.
Hemos visto cuatro. Hay muchos más, y esta hoja no es para leerla entera. En azul, el contexto, que es lo blando: AGENTS.md, skills, ADRs, specs, una review con IA que da su opinión. En rojo, lo duro, por capas. En el código: nullable, analizadores, APIs prohibidas, fronteras entre módulos. En los tests: de arquitectura, de autorización, y de mutación, para saber si los tests prueban algo. En el arnés: permisos, reglas deny, hooks, sandbox, red restringida. En el pipeline: checks obligatorios, ramas protegidas, CODEOWNERS, NuGet Audit para los paquetes con vulnerabilidades conocidas. Y en ámbar, producción, lo que te salva cuando todo lo anterior ha fallado: feature flags, despliegue progresivo, rollback y alertas. No hace falta tenerlos todos. Hace falta saber cuál es el siguiente. Cada grupo se puede pulsar y abre su página del catálogo, por si alguien pregunta por uno.

## next

⏱ 1:30 · Clave: una pregunta para llevarse · Sigue: despedida.
Así que os dejo con una pregunta. ¿Cuál es vuestra próxima regla blanda que pasa a dura? Pensad en el comentario de review que más repetís, o en la línea del AGENTS.md que el agente más se salta.
[click] Este QR abre el catálogo: cada guardarraíl con un ejemplo, y los que hemos ejecutado, con su salida real. Lo podéis abrir ahora o en casa. Muchas gracias.

## contact

⏱ 0:30 · Clave: despedida y preguntas.
▶ Si queréis escribirme, el QR abre un correo. Y ahora, preguntas.

---

## Pendiente de confirmar

- `title`: desde cuándo trabajamos con agentes y qué parte del código escriben (sin nombrar proyecto ni cliente).
- `title`: si Andoni llega, cómo nos repartimos (las notas están escritas para una sola voz).
- `in-build`: si hemos visto a un agente usar el `!` para pasar la build.
- `next`: el QR apunta al catálogo junto al deck allí donde esté publicado; en local apunta a localhost. Comprobarlo con el deck publicado.
