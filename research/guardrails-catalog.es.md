# Catálogo de guardarraíles

[Código y registros para repetir las demos](snippets/README.md)

La referencia que acompaña a la charla *OutRun: guardarraíles para agentes de código* (NetCoreConf Barcelona 2026). Las diapositivas enseñan estos inventarios de pasada; aquí está cada mecanismo, ejemplo y limitación en un solo sitio.

El código y la configuración que verás son **ilustrativos** salvo que se diga lo contrario: ejemplos didácticos, no ejecuciones capturadas. Las ejecuciones reales que salen en la charla están en [`research/snippets`](snippets/README.md).

## Cómo leerlo

Dos preguntas clasifican cualquier guardarraíl, y son independientes.

| | Blando: aconseja, informa | Duro: bloquea, rechaza, deniega |
|---|---|---|
| **Determinista** | Un warning del compilador o de un analizador que no rompe el build | Compilación obligatoria, un check de arquitectura obligatorio |
| **No determinista** | Una revisión de código con IA que solo comenta | Una puerta obligatoria sobre un evaluador de IA |

- La **evaluación** (determinista o no) es cómo se toma la decisión.
- La **aplicación** (blanda o dura) es lo que pasa cuando la respuesta es no.
- La aprobación humana es un tercer tipo de evaluación, y puede estar en un proceso consultivo o en uno obligatorio.

Consecuencias:

- Un warning determinista puede ser blando.
- Una decisión probabilística puede disparar un rechazo duro.
- Duro no significa correcto: un test obligatorio mal escrito bloquea lo que no debe.
- Determinista no significa completo.
- Un revisor de IA puede ser obligatorio y aun así equivocarse.
- Un error de compilación no protege nada si nadie exige que el build pase antes de integrar.

Una segunda división, ortogonal a la anterior (Böckeler): el **feedforward** actúa antes o durante la generación (instrucciones, especificaciones, implementaciones de referencia, skills, plantillas); el **feedback** evalúa lo que el agente hizo o intentó (compilar, tests, análisis estático, escaneos, revisión con IA). Algunos mecanismos hacen las dos cosas: un error de compilación rechaza el código y le dice al agente cómo arreglarlo.

Cada guardarraíl tiene además una **madurez**: propuesto, configurado, ejecutado, aplicado (ver la [familia 14](#14-meta-guardarraíles)).

La tesis:

> Los guardarraíles blandos moldean el comportamiento del agente.
> Los guardarraíles duros limitan la autoridad del agente.
> La verificación independiente aporta evidencia.

## Familias

1. [Instrucciones y contexto](#1-instrucciones-y-contexto)
2. [Producto y especificaciones](#2-producto-y-especificaciones)
3. [Evaluación probabilística](#3-evaluación-probabilística)
4. [Controles humanos](#4-controles-humanos)
5. [Lenguaje y compilador](#5-lenguaje-y-compilador)
6. [Arquitectura](#6-arquitectura)
7. [Testing y verificación funcional](#7-testing-y-verificación-funcional)
8. [Seguridad y cadena de suministro](#8-seguridad-y-cadena-de-suministro)
9. [Identidad, permisos y aislamiento](#9-identidad-permisos-y-aislamiento)
10. [Hooks y mediación de acciones](#10-hooks-y-mediación-de-acciones)
11. [Autonomía acotada](#11-autonomía-acotada)
12. [Git y entrega](#12-git-y-entrega)
13. [Runtime y observabilidad](#13-runtime-y-observabilidad)
14. [Meta-guardarraíles](#14-meta-guardarraíles)

---

## 1. Instrucciones y contexto

Casi todo blando, casi todo feedforward. Es mucho más probable que un agente llegue a una solución aceptable cuando el repositorio tiene instrucciones claras, ejemplos, decisiones y contexto relevante.

| Guardarraíl | Ejemplo concreto |
|---|---|
| System prompts | Definen el rol, las responsabilidades y las restricciones del agente. |
| Instrucciones del repositorio | AGENTS.md, CLAUDE.md, copilot-instructions.md. |
| Instrucciones con ámbito | Reglas específicas de backend, de frontend o de tests. |
| Skills | Un procedimiento reutilizable para implementar casos de uso CQRS. |
| Comandos personalizados | Un flujo estándar para preparar una PR. |
| Agentes personalizados | Agentes especializados en arquitectura, testing o seguridad. |
| Plantillas de prompt | Peticiones coherentes de funcionalidad, corrección de bugs y refactorización. |
| Ejemplos few-shot | Mostrar Minimal APIs correctas e incorrectas. |
| Implementaciones de referencia | Un módulo que funciona y fija un patrón. |
| Golden paths | Flujos de ingeniería y scaffolding recomendados. |
| Estándares de código | Nombres, formato y organización en C#. |
| Guías de arquitectura | DDD, modularidad y dirección de las dependencias. |
| ADRs | Registrar decisiones y su razonamiento arquitectónico. |
| Documentación como código | Versionar las guías junto al código fuente. |
| RAG y recuperación de contexto | Aportar la documentación relevante del framework y del proyecto. |
| Ingeniería de contexto | Seleccionar el conocimiento relevante para la tarea actual. |
| Lenguaje técnico controlado | Quitar ambigüedad innecesaria de los requisitos. |
| Memoria del agente | Conservar decisiones entre sesiones. |
| Compactación de contexto | Conservar las restricciones importantes en tareas largas. |

**Ejemplo (ilustrativo).** Un AGENTS.md que el agente puede seguir ignorando:

```markdown
# AGENTS.md

- Use feature-first organization.
- Implement endpoints using Minimal APIs.
- Keep CQRS handlers internal and sealed.
- Do not introduce dependencies between module implementations.
- Access sibling modules through explicit contracts.
- Add negative authorization tests for protected resources.
```

El agente escribe un handler público y sin sellar. Compila, el build sale en verde y se hace el merge, porque esa propiedad nunca se convirtió en un check ejecutable.

**Limitaciones**

- Ninguno de estos documentos garantiza que el agente vaya a leer, interpretar u obedecer todas las instrucciones.
- Una regla escrita en Markdown no es una regla del compilador. Una señal muy visible sigue siendo una señal.
- Se ha medido que el cumplimiento de las instrucciones de los ficheros de contexto empeora a medida que crece la sesión (1.650 sesiones de Claude Code; la probabilidad de cumplimiento bajó alrededor de un 5,6 % por cada función escrita; análisis a posteriori, no lineal). También se ha medido que, en general, los ficheros de contexto no mejoran el éxito en las tareas y suben el coste de inferencia más de un 20 % (ETH Zurich, 2026). Lo que pongas ahí tiene que ganarse el sitio.
- Buenos usos de la pintura: preferencias y criterio (nombres, estilo, cuándo parar y preguntar) y las herramientas del repo (qué comando compila, cuál lanza los tests). Un requisito que no se puede formalizar del todo sigue necesitando un mecanismo de verificación: criterio humano, evaluación probabilística, checks ejecutables parciales o una mezcla.

## 2. Producto y especificaciones

Un agente puede producir código técnicamente excelente que implementa la funcionalidad equivocada.

| Guardarraíl | Propósito concreto |
|---|---|
| Product Definition as Code | Mantener el conocimiento de producto versionado y estructurado. |
| Desarrollo guiado por especificaciones | Definir el comportamiento esperado antes de implementar. |
| Criterios de aceptación | Fijar las condiciones de aceptación. |
| Reglas de negocio | Preservar las invariantes del dominio. |
| No-objetivos | Evitar que el alcance crezca sin necesidad. |
| Definition of Ready | Detectar decisiones pendientes antes de implementar. |
| Definition of Done | Fijar las condiciones para dar algo por terminado. |
| Descomposición de tareas | Dividir el trabajo en incrementos verificables. |
| Planificación de la implementación | Decidir el enfoque antes de hacer cambios. |
| Definición del alcance | Delimitar las responsabilidades y los módulos afectados. |
| Supuestos explícitos | Sacar a la luz las decisiones que el agente toma de forma implícita. |
| Flujos de aclaración | Resolver las ambigüedades que importan. |
| Trazabilidad | Conectar los cambios con requisitos y decisiones de producto. |
| Análisis de impacto | Identificar el comportamiento que puede verse afectado. |
| Ciclo de vida del cambio | Fijar transiciones controladas entre estados del cambio. |

**Herramientas.** [PDaC](https://pdac.dev), [ProductShape](https://github.com/juangcarmona/productshape), OpenSpec, GitHub Spec Kit, ADRs, criterios de aceptación estructurados. No implementan el mismo método y no conviene mezclarlas.

PDaC representa el conocimiento de producto como artefactos estructurados: actores, recorridos, casos de uso, reglas de negocio, requisitos, restricciones y bounded contexts. ProductShape añade validación ejecutable y conformidad.

**De blando a ejecutable**

| Blando | Equivalente ejecutable |
|---|---|
| Describir una regla de negocio | Testear la regla de negocio. |
| Pedir referencias válidas | Validar identificadores y referencias. |
| Pedir trazabilidad | Rechazar enlaces obligatorios que falten o no sean válidos. |
| Describir lo que se espera del ciclo de vida | Aplicar las transiciones permitidas. |
| Pedir coherencia | Validar las invariantes formalizadas. |

**Limitaciones**

- Una especificación válida no prueba que el comportamiento de negocio sea correcto.
- La conformidad estructural y semántica establece propiedades concretas, no una corrección universal.

## 3. Evaluación probabilística

Valiosa para propiedades difíciles de formalizar. No es una distracción, y tampoco una garantía.

| Mecanismo | Ejemplo |
|---|---|
| Autorrevisión | Pedir al implementador que revise su propio diff. |
| Revisión de código independiente | Otro agente revisa el cambio. |
| Revisión de arquitectura | Valorar si una nueva abstracción está justificada. |
| Revisión de seguridad | Identificar posibles debilidades de autorización. |
| Revisión de la especificación | Comparar la implementación con la intención de producto. |
| Detección de scope creep | Identificar refactorizaciones que no vienen a cuento. |
| LLM-as-a-judge | Evaluar una solución contra una rúbrica definida. |
| Puntuación con modelos | Valorar mantenibilidad, seguridad o alineación con la especificación. |
| Revisión adversarial | Buscar contraejemplos y defectos ocultos. |
| Revisión con varios modelos | Comparar los juicios de modelos distintos. |
| Evaluación por consenso | Comparar varios veredictos independientes. |
| Bucle generador-evaluador | Separar implementación y evaluación. |
| Bucle crítico-refinador | Refinar un resultado a partir de la crítica. |
| Clasificación de riesgo | Valorar el impacto potencial de un cambio. |
| Detección de prompt injection | Identificar instrucciones sospechosas en entradas no fiables. |
| Detección de deriva semántica | Detectar divergencias entre implementación e intención. |
| Detección de duplicación semántica | Detectar funcionalidad equivalente implementada dos veces. |
| Evaluación visual | Valorar capturas de la UI contra los requisitos de diseño. |
| Escalado según confianza | Escalar conclusiones sin resolver o con poco respaldo. |
| Generación de tests asistida por IA | Generar casos de test candidatos y condiciones límite. |

**Una arquitectura típica**

1. Un modelo relativamente barato implementa un cambio.
2. Otro modelo evalúa el resultado.
3. Los checks deterministas aportan evidencia ejecutable.
4. Un modelo más potente evalúa los hallazgos difíciles o sin resolver.
5. El flujo de confianza acepta, rechaza o escala el candidato.

Así se puede controlar el coste y reservar el razonamiento más potente para las decisiones difíciles. No se afirma que ninguna estrategia de enrutado concreta sea mejor en general.

**Limitaciones**

- Varios modelos pueden compartir los mismos puntos ciegos.
- Que los modelos se llamen distinto no prueba que razonen de forma independiente.
- Los juicios de un LLM pueden ser incoherentes.
- El consenso puede converger en una respuesta incorrecta.
- La confianza que reporta un modelo no está necesariamente calibrada.
- Puntuar puede incentivar optimizar la puntuación en lugar del objetivo real.
- Un modelo puede pasar por alto defectos que quedan fuera del contexto que se le da.
- El mismo prompt con temperatura cero no es reproducible en general: Thinking Machines envió un prompt 1.000 veces a Qwen3-235B y obtuvo 80 respuestas distintas, por culpa del tamaño de lote del servidor; con kernels invariantes al lote, las 1.000 fueron idénticas. Ninguno de los dos resultados dice que la verificación con modelos sea inútil ni que la inferencia determinista siga las instrucciones.

Usa evaluadores probabilísticos para preguntas que requieren criterio. Usa predicados ejecutables para las propiedades que se pueden formalizar.

## 4. Controles humanos

- Human-in-the-loop.
- Human-on-the-loop.
- Aprobaciones explícitas.
- Responsabilidad sobre las decisiones de producto.
- Aprobación de arquitectura.
- Aprobación de seguridad.
- Aceptación del riesgo.
- Separación de funciones.
- Principio de los cuatro ojos.
- Aprobación de excepciones.
- Autorización para producción.
- Intervención de emergencia.

**Limitaciones**

- Una puerta humana puede ser obligatoria sin ser determinista.
- Que una persona apruebe no significa que sea correcto: la gente pasa por alto defectos, malinterpreta cambios y aprueba de forma mecánica.
- La atención humana es un recurso de ingeniería finito. Automatiza las condiciones formalizables; reserva a las personas para las decisiones que necesitan autoridad, responsabilidad o interpretación humana.

## 5. Lenguaje y compilador

El guardarraíl duro y determinista más familiar para quien trabaja con .NET. Al compilador no hace falta convencerlo.

| Guardarraíl | Implementación en .NET |
|---|---|
| Errores de compilación | Compilador de C#. |
| Tipado estático | Tipos y contratos explícitos. |
| Nullable reference types | Análisis de nulabilidad. |
| Warnings como errores | `TreatWarningsAsErrors`. |
| Analizadores del SDK | Diagnósticos CAxxxx. |
| Analizadores personalizados | `DiagnosticAnalyzer` de Roslyn. |
| Análisis semántico | Símbolos y modelos semánticos de Roslyn. |
| Estilo de código | `.editorconfig`. |
| Verificación de formato | `dotnet format`. |
| Reglas de nombres | Diagnósticos de nombres configurados. |
| APIs prohibidas | Analizadores de APIs prohibidas o reglas propias. |
| Límites de complejidad | SonarQube o métricas propias. |
| Umbrales de duplicación | Quality gates. |
| Validación de la API pública | `Microsoft.DotNet.ApiCompat.Tool`. |
| Compatibilidad de paquetes | `EnablePackageValidation`. |
| Política de build | `Directory.Build.props` y `Directory.Build.targets`. |

**Ejemplo: política de build centralizada (ilustrativo)**

```xml
<Project>
  <PropertyGroup>
    <Nullable>enable</Nullable>
    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
    <EnableNETAnalyzers>true</EnableNETAnalyzers>
    <EnforceCodeStyleInBuild>true</EnforceCodeStyleInBuild>
    <AnalysisLevel>10.0</AnalysisLevel>
  </PropertyGroup>
</Project>
```

```bash
dotnet restore --locked-mode
dotnet build --no-restore
dotnet format --verify-no-changes
dotnet test --no-build
```

Ejecútalos en este orden contra un proyecto y un SDK compatibles.

**Ejemplos con salida real** (en [`research/snippets`](snippets/README.md)):

- `BannedApiAnalyzers` rechaza `DateTime.Now` en favor de `TimeProvider` (RS0030 como error). El mensaje es lo que lee el agente, así que escríbelo para el agente.
- Warnings de nulabilidad como errores: un repositorio que puede devolver null y un servicio que lo desreferencia fallan con CS8602.

**Limitaciones**

- Los diagnósticos concretos y sus severidades hay que configurarlos igualmente.
- Activar analizadores no prueba la calidad global del código.
- El operador null-forgiving `!` le dice al compilador "fíate de mí" y compila. Lo para quien revisa el diff o un analizador que prohíba el operador.

## 6. Arquitectura

Muchas decisiones de arquitectura pueden convertirse en restricciones ejecutables.

| Guardarraíl de arquitectura | Ejemplo |
|---|---|
| Límites entre ensamblados | Proyectos Domain, Application e Infrastructure. |
| Dirección de las dependencias | Domain no puede referenciar Infrastructure. |
| Aislamiento de módulos | Billing no puede referenciar la implementación de Catalog. |
| Visibilidad | Tipos de implementación internos. |
| Convenciones de handlers | Los handlers CQRS son internal y sealed. |
| Tests de arquitectura | NetArchTest o ArchUnitNET. |
| Reglas de arquitectura semánticas | Analizadores de Roslyn propios. |
| Dependencias prohibidas | Domain no puede depender de ASP.NET Core. |
| Ciclos de dependencias | Rechazar dependencias cíclicas entre módulos. |
| Reglas de capas | Restringir el acceso directo a la persistencia. |
| Contratos públicos | Exponer solo los contratos de integración intencionados. |
| Fitness functions | Evaluar automáticamente propiedades de arquitectura. |
| Estructura del proyecto | Validar nombres, ubicaciones y referencias entre proyectos. |
| Compatibilidad del contrato de API | Detectar cambios que rompen el contrato OpenAPI. |
| Compatibilidad del esquema de eventos | Rechazar cambios incompatibles en los contratos de mensajes. |
| Propiedad de los datos | Proteger los esquemas propios de cada módulo y los límites de persistencia. |

**Ejemplo: Lighthouse** ([guardarraíles](https://github.com/juangcarmona/lighthouse/blob/e13d3f5434ae63a99724a9c54e4e63e1e3e68d09/src/dotnet/profile/guardrails.md))

- **LH1001.** Los handlers CQRS soportados (implementaciones de `ICommandHandler` e `IQueryHandler` de Lighthouse) deben ser internal y sealed.
- **LH1002.** Los módulos hermanos solo se pueden referenciar a través de sus ensamblados Contracts, dentro de la familia de nombres de módulo configurada.

```text
Billing
   ├── Catalog.Contracts     ALLOWED
   └── Catalog               REJECTED
```

```xml
<!-- rechazado (ruta ilustrativa) -->
<ProjectReference Include="../Catalog/Catalog.csproj" />
<!-- permitido (ruta ilustrativa) -->
<ProjectReference Include="../Catalog.Contracts/Catalog.Contracts.csproj" />
```

**Otros ejemplos con salida real:** un target de MSBuild que falla cuando un proyecto referencia la implementación de otro módulo (sin necesidad de analizador), y un test de NetArchTest que comprueba que los controladores no dependen de Entity Framework.

**La misma regla en cinco niveles**

| Nivel | Mecanismo | Agujero |
|---|---|---|
| 1. Instrucción escrita | "Todos los handlers CQRS deben ser internal y sealed." | El agente puede ignorarla. |
| 2. Revisión con IA | Un revisor aparte comprueba la regla. | El revisor puede pasarla por alto. |
| 3. Test de arquitectura | `Assert.True(handlerType.IsNotPublic); Assert.True(handlerType.IsSealed);` | Solo es tan bueno como su forma de encontrar handlers. |
| 4. Analizador de Roslyn | LH1001 rechaza en el build un handler soportado que incumple la regla. | Se puede suprimir o desactivar. |
| 5. Aplicación protegida | CI obligatoria; el implementador no puede quitar el analizador, desactivar la regla, suprimir el diagnóstico, modificar el verificador ni falsear el resultado. | La decisión pasa a ser una restricción del sistema de entrega. |

**Limitaciones**

- LH1002 comprueba las referencias de compilación configuradas. No prueba el aislamiento en tiempo de ejecución ni detecta dependencias por reflexión, llamadas de red u otros mecanismos dinámicos.
- Algunos elementos de Lighthouse (la prohibición de controladores, ciertas fugas de entidades públicas, algunas restricciones de dependencias de framework) son recomendaciones documentadas, no reglas implementadas.
- No se reproduce aquí el texto exacto del diagnóstico LH1001 porque no se ha capturado.

## 7. Testing y verificación funcional

**Comportamiento**

| Técnica | Herramienta o ejemplo |
|---|---|
| Tests unitarios | xUnit, NUnit, MSTest. |
| Tests de integración | Testcontainers for .NET. |
| Tests funcionales | `WebApplicationFactory`. |
| Tests end-to-end | Playwright for .NET. |
| Tests de aceptación | Reqnroll. |
| Tests de regresión | Reproducir un defecto conocido y evitar que vuelva. |
| Tests negativos | Verificar que se rechaza la entrada no válida. |
| Tests de autorización | Verificar el aislamiento entre usuarios o tenants. |
| Tests de contrato | PactNet. |
| Tests de snapshot | Verify. |
| Tests golden master | Comparar con una línea base de comportamiento aprobada. |

**Exploración y eficacia de los tests**

| Técnica | Herramienta o ejemplo |
|---|---|
| Tests basados en propiedades | FsCheck. |
| Tests de mutación | Stryker.NET. |
| Fuzzing | SharpFuzz. |
| Tests diferenciales | Comparar implementaciones independientes. |
| Cobertura de código | Coverlet. |
| Cobertura del código cambiado | Evaluar el código recién modificado. |
| Verificación formal | Z3, TLA+ cuando aplique. |

**Propiedades operativas**

| Técnica | Herramienta o ejemplo |
|---|---|
| Regresión de rendimiento | BenchmarkDotNet. |
| Tests de carga | NBomber, k6. |
| Tests de accesibilidad | axe-core. |
| Regresión visual | Capturas con Playwright. |
| Migraciones de base de datos | EF Core con una base de datos de test real. |
| Tests de concurrencia | Detectar condiciones de carrera y actualizaciones perdidas. |
| Tests de resiliencia | Simular fallos, latencia y dependencias no disponibles. |

**Ejemplos**

- *Mutación.* `return invoice.TenantId == currentTenantId;` mutado a `!=`. Si los tests siguen en verde, se les ha escapado un cambio que importa. Esto pesa más cuando el agente ha escrito tanto el código como los tests.
- *Propiedad.* Una transferencia válida conserva el saldo conjunto de las cuentas de origen y destino (FsCheck).
- *Fuzzing.* Entradas generadas o mutadas exploran condiciones de fallo (SharpFuzz).
- *Formal.* Z3 o TLA+ para invariantes críticas y comportamiento del sistema.
- *Migraciones pendientes (salida real).* `dotnet ef migrations has-pending-model-changes` falla cuando el modelo ha cambiado y no se ha añadido ninguna migración; los tests en memoria no lo notarían.

**Ejemplo recurrente: autorización entre tenants (ilustrativo)**

Regla: un usuario no debe poder obtener una factura que pertenece a otro tenant.

```csharp
[Fact]
public async Task TenantA_CannotRead_TenantB_Invoice()
{
    using var client = CreateAuthenticatedClient(TenantA);

    var response = await client.GetAsync(
        $"/api/invoices/{TenantBInvoiceId}");

    Assert.Equal(
        HttpStatusCode.Forbidden,
        response.StatusCode);
}
```

Los helpers forman parte de la preparación del ejemplo. Si alguien quita la comprobación de que la factura pertenece al tenant, el test negativo falla y la CI obligatoria bloquea el merge. La misma escalera que en arquitectura: requisito escrito, revisión probabilística, check ejecutable, aplicación obligatoria, verificación protegida.

**Limitaciones**

- Los tests verifican las propiedades que expresan sus asserts y que ejercitan sus entradas. El verde no prueba que el código sea correcto.
- La cobertura es una aproximación, no una garantía de corrección.
- El fuzzing no es determinista salvo que se fijen semillas, entradas y entorno.
- Z3 y TLA+ no prueban que una aplicación C# cualquiera sea correcta.
- Devolver 403 o 404 en una lectura entre tenants lo decide el contrato de seguridad aceptado de la API.
- Un agente puede generar tests de forma probabilística; esos tests luego evalúan asserts ejecutables.

## 8. Seguridad y cadena de suministro

| Guardarraíl | Herramientas de ejemplo |
|---|---|
| SAST | CodeQL, Semgrep, SonarQube. |
| SCA | NuGet Audit, Dependabot, Trivy. |
| DAST | OWASP ZAP. |
| Escaneo de secretos | Gitleaks, GitHub Secret Scanning. |
| Protección de secretos en el push | Rechazar credenciales detectadas durante el push. |
| Listas de dependencias permitidas | Permitir paquetes u orígenes aprobados. |
| Listas de dependencias prohibidas | Rechazar paquetes prohibidos. |
| Orígenes de paquetes de confianza | Configuración de orígenes de NuGet y source mapping. |
| Fijar versiones de dependencias | `Directory.Packages.props`. |
| Restore bloqueado | `packages.lock.json`. |
| Fijar la versión del SDK | `global.json`. |
| Cumplimiento de licencias | Rechazar licencias de dependencias prohibidas. |
| SBOM | CycloneDX, Syft. |
| Firma de artefactos | Sigstore, Cosign. |
| Procedencia del build | Atestaciones y SLSA. |
| Escaneo de contenedores | Trivy, Grype. |
| Escaneo de IaC | Checkov, Trivy, PSRule. |
| Policy as Code | OPA/Rego, Conftest, Azure Policy. |
| Admisión en Kubernetes | Kyverno, Gatekeeper. |
| Puertas por severidad de vulnerabilidad | Rechazar dependencias según la política. |
| Validación de la configuración de seguridad | Detectar ajustes inseguros de CORS, TLS o autenticación. |
| Controles de datos sensibles | Evitar secretos o datos personales en determinadas salidas. |

**Ejemplo: NuGet (ilustrativo)**

```xml
<PropertyGroup>
  <RestorePackagesWithLockFile>true</RestorePackagesWithLockFile>
  <NuGetAudit>true</NuGetAudit>
  <NuGetAuditMode>all</NuGetAuditMode>
  <NuGetAuditLevel>low</NuGetAuditLevel>
</PropertyGroup>
```

```bash
dotnet restore --locked-mode
```

**Limitaciones**

- Los ficheros de bloqueo restringen la resolución; no hacen segura una dependencia. Una dependencia bloqueada puede seguir siendo vulnerable.
- NuGet Audit informa de avisos conocidos; las severidades configuradas y la política de entrega deciden si los hallazgos bloquean.
- Las bases de datos de vulnerabilidades están incompletas y cambian con el tiempo.
- Que la ejecución sea determinista no implica que la detección sea completa. Ningún escáner por sí solo es una garantía completa.

## 9. Identidad, permisos y aislamiento

Un agente de código puede leer código privado, ejecutar comandos de shell, instalar paquetes, modificar configuración, llamar a APIs, usar herramientas MCP, abrir issues y PRs, cambiar infraestructura, desplegar, leer credenciales y lanzar otros agentes. La pregunta es qué *puede* hacer, no qué se le ha pedido.

"No modifiques producción" es una instrucción. Que no haya credenciales de producción, ni herramienta de despliegue autorizada, ni ruta de red hacia producción es aplicación.

| Guardarraíl | Ejemplo concreto |
|---|---|
| Mínimo privilegio | Una GitHub App con permisos acotados. |
| Modo solo lectura | El revisor no puede editar el código fuente. |
| Sandbox del sistema de ficheros | Restringir la escritura al espacio de trabajo autorizado. |
| Aislamiento de procesos | Límite de contenedor, VM o microVM. |
| Sandbox de red | Restringir la conectividad de red. |
| Filtrado de salida | Permitir solo destinos autorizados. |
| Listas de herramientas permitidas | Exponer solo las herramientas necesarias. |
| Restricción de comandos | Rechazar operaciones prohibidas. |
| Autorización MCP | Autorizar herramientas y capacidades concretas. |
| Validación de parámetros | Validar los argumentos de las herramientas contra un esquema. |
| Credenciales de vida corta | Tokens temporales mediante OIDC. |
| Aislamiento de credenciales | Mantener los secretos de producción fuera del proceso del agente. |
| Separación de entornos | Distinguir desarrollo, verificación y despliegue. |
| Aislamiento del espacio de trabajo | Separar tareas y copias de trabajo. |
| Políticas de acceso a datos | Impedir el acceso a datos de otros clientes. |
| Límites de delegación | Los subagentes no pueden adquirir más autoridad. |
| Denegar por defecto | Denegar las capacidades que no estén autorizadas de forma explícita. |
| Intermediación de secretos | Un servicio de confianza media en las operaciones privilegiadas. |
| Procedencia de la entrada | Identificar el origen y el nivel de confianza de las instrucciones. |

**Ejemplo: reglas deny de Claude Code.** En `managed-settings.json`, `permissions.deny` lista comandos que ni el agente ni el usuario pueden volver a habilitar. `git push --force origin main` coincide y se rechaza; `git -C . push --force origin main` no coincide, y `git commit -n` se salta los hooks. La regla compara texto, no efecto, y la documentación dice que no es un límite de seguridad. Estrecha el camino. El límite depende de la operación: credenciales restringidas, reglas del repositorio en el servidor, aislamiento de sistema de ficheros y de red, mediación de confianza. La CI obligatoria no impide un push con otras credenciales, el acceso a credenciales ni la exfiltración. (OWASP: Excessive Agency.)

**Limitaciones**

- Un worktree de Git aísla los cambios en el código; no es un sandbox de seguridad.
- Un contenedor solo es un límite si su runtime está configurado para serlo.
- MCP es un protocolo de integración de herramientas, no un sistema de autorización.
- Los system prompts no sustituyen al control de acceso.
- Un README, una issue, una página web o la respuesta de una herramienta pueden traer instrucciones maliciosas. Leerlas no debe autorizar a ejecutarlas.

## 10. Hooks y mediación de acciones

**Familias de hooks** (puntos de interceptación; no todos los fabricantes implementan todos los eventos): inicio de sesión, envío del prompt, antes de la herramienta, después de la herramienta, finalización, subagente, compactación de contexto.

| Hook | Ejemplo |
|---|---|
| Inicio de sesión | Validar el entorno y la configuración. |
| Envío del prompt | Inspeccionar o enriquecer la petición. |
| Antes de ejecutar una herramienta | Rechazar ediciones en rutas protegidas. |
| Después de ejecutar una herramienta | Formatear o inspeccionar los ficheros modificados. |
| Finalización | Exigir verificación antes de terminar. |
| Finalización de un subagente | Validar la salida del worker. |
| Compactación de contexto | Restaurar el contexto o las restricciones necesarias. |

Un hook puede ejecutar un script determinista, consultar a un evaluador probabilístico, registrar un evento, avisar al agente o denegar una operación. Cómo se clasifica depende de lo que hace y de si el host aplica su resultado. Un hook intercepta; una política decide; la aplicación determina si la decisión se puede saltar.

**Ejemplos con salida real**

- *PreToolUse, sin veredictos por tubería.* Bloquea `dotnet test | tail` sin `pipefail`, porque el código de salida sería el de `tail` y el agente leería un aprobado. Sale con código 2, la convención de Claude Code para un hook que bloquea; no lo generalices. Es un ejemplo didáctico de interceptación y feedback rápido, no un límite de integridad: compara texto, no prueba que `pipefail` esté activo y se le escapan otros envoltorios. La versión robusta es un ejecutor de confianza que lanza la verificación él mismo, captura el código de salida y lo vincula al candidato.
- *Stop hook.* Ejecuta `dotnet test` cuando el agente está a punto de terminar; si falla, sale con 2 y el agente sigue trabajando. Tiene que comprobar `stop_hook_active`, o un test que no puede pasar entra en un bucle infinito, así que la segunda vez deja parar al agente aunque los tests estén en rojo. Terminar no es aceptar: el agente puede acabar sin éxito, pero la entrega solo la acepta una verificación que él no controla.

**Ejecución de acciones de confianza (mediación)**

```text
Agent
  │ proposed action
  ▼
Trusted policy evaluation
  ├── ALLOW ──► Authorised executor
  └── DENY  ──► Block / escalate
```

El componente de confianza valida identidad, alcance, argumentos, política, estado actual del flujo, autorización necesaria y evidencia relevante. Piezas: esquemas de salida estructurada, intermediarios de herramientas de confianza, rutas protegidas, validación de parámetros, Policy Decision Points, Policy Enforcement Points, comportamiento fail-closed.

*Ejemplo:* [Safe Outputs](https://github.github.io/gh-aw/reference/safe-outputs/) de GitHub Agentic Workflows. El agente propone crear una issue y nunca recibe permiso de escritura en GitHub; el host la valida y la crea.

**Limitaciones**

- Un documento JSON válido no es una operación autorizada: un modelo puede cumplir un esquema y pedir algo inaceptable. Hacen falta tanto la estructura como la autorización.
- Una mediación fail-open es una guía con pasos de más.

## 11. Autonomía acotada

El problema no es solo si el agente escribe código aceptable. También es si se para.

| Guardarraíl | Ejemplo |
|---|---|
| Máximo de iteraciones | Parar tras un número acotado de ciclos. |
| Límites de reintentos | Evitar reintentos indefinidos. |
| Presupuestos de corrección | Acotar las rondas de revisión y reparación. |
| Presupuestos de tokens | Limitar el consumo de inferencia. |
| Presupuestos económicos | Limitar el coste por tarea o por flujo. |
| Plazos de ejecución | Terminar las tareas que superan lo asignado. |
| Límites de concurrencia | Acotar la ejecución simultánea de agentes. |
| Rate limiting | Controlar las llamadas a modelos y herramientas. |
| Cuotas de recursos | Limitar CPU, memoria, GPU y disco. |
| Circuit breakers | Parar los flujos tras fallos repetidos. |
| Detección de bucles | Detectar acciones o errores repetidos. |
| Detección de falta de progreso | Identificar trabajo que no mejora el resultado. |
| Idempotencia | Evitar efectos secundarios repetidos. |
| Deduplicación | Evitar issues, tareas y PRs duplicadas. |
| Control de admisión | Aceptar solo trabajo autorizado. |
| Máquina de estados | Rechazar transiciones de flujo no permitidas. |
| Checkpoints duraderos | Recuperarse desde un estado intermedio válido. |
| Colas de mensajes fallidos | Aislar las tareas que han agotado sus intentos. |
| Kill switch | Terminar la ejecución en curso. |
| Revocación de credenciales | Retirar la autoridad cuando haga falta. |
| Limpieza verificada | Confirmar que se han eliminado recursos y procesos. |

**Ejemplo: el flujo desbocado.** Un paso de verificación falla y abre una issue; la issue dispara otro flujo; ese flujo falla y abre otra issue. Se queman tokens y recursos sin ningún progreso. La solución no es un prompt mejor ni un modelo más potente: creación de tareas idempotente, deduplicación, presupuestos de corrección finitos, transiciones de estado explícitas, circuit breakers, límites de coste y escalado.

```json
{
  "maxCorrections": 3,
  "maxDurationMinutes": 20,
  "maxCostUsd": 5,
  "maxConcurrentTasks": 2
}
```

Nombres de campo y valores ilustrativos, no un esquema de Lighthouse.

**Limitaciones**

- Los presupuestos los tiene que aplicar el host. Pedirle al agente que no los supere es una guía.

## 12. Git y entrega

| Guardarraíl | Propósito concreto |
|---|---|
| Git hooks | Validar operaciones locales. |
| Convenciones de commit | Commitlint o una validación equivalente. |
| Protección de ramas | Impedir pushes directos a main. |
| Rulesets del repositorio | Centralizar las políticas del repositorio. |
| Status checks obligatorios | Exigir build, tests y checks de seguridad. |
| Revisiones de PR obligatorias | Exigir aprobación antes de integrar. |
| CODEOWNERS | Identificar propietarios y revisores obligatorios cuando se aplica. |
| Separación de funciones | Impedir la autoaprobación no autorizada. |
| Merge queues | Verificar los cambios contra un candidato de integración. |
| Descartar aprobaciones obsoletas | Invalidar revisiones desactualizadas. |
| Commits firmados | Establecer firmas verificables. |
| Límites de tamaño del diff | Escalar cambios de alcance excesivo. |
| Restricciones por ruta | Impedir cambios no autorizados en superficies protegidas. |
| Trazabilidad con issues | Exigir referencias al trabajo o requisito asociado. |
| Workflows protegidos | Impedir que se manipule la verificación. |
| Procedencia de confianza de los estados | Aceptar resultados de aplicaciones autorizadas. |
| Artefactos inmutables | Promocionar el artefacto que de verdad se verificó. |
| Contratos de release | Validar los metadatos, artefactos y evidencias de la release. |
| Aprobaciones por entorno | Exigir autorización antes de desplegar. |
| Entrega progresiva | Limitar la exposición inicial del despliegue. |
| Despliegues canary | Evaluar una release sobre una población limitada. |
| Feature flags | Controlar la activación y la exposición. |
| Rollback automático | Revertir cuando se cumplen criterios de fallo definidos. |

**Cuatro superficies tradicionales**, según quién puede quitarlas: commit (cualquiera, `--no-verify`), build (quien edite el csproj, y eso incluye al agente), CI con checks obligatorios (un administrador del repositorio), el harness del agente (quien gestione la configuración gestionada). DevSecOps sigue aplicando; la diferencia es que ahora el agente inicia lo que antes iniciaban las personas.

**Ejemplo: fragmento de pipeline (ilustrativo, no un workflow completo)**

```yaml
steps:
  - run: dotnet restore --locked-mode
  - run: dotnet build --no-restore
  - run: dotnet test --no-build
  - run: dotnet format --verify-no-changes
```

La protección del repositorio tiene que exigir el estado correspondiente. Compila una vez, verifica el artefacto, promociona ese mismo artefacto.

**Limitaciones**

- Los Git hooks locales se pueden saltar.
- Un job de CI no es una puerta de merge hasta que se hace obligatorio. Sin checks obligatorios en main, el rojo avisa pero no para el merge (por ejemplo, los repos privados en el plan gratuito de GitHub no pueden exigir checks).
- CODEOWNERS por sí solo no exige aprobación.
- Un pipeline en verde no sirve de nada si el agente puede modificar sus criterios de éxito.
- Un build correcto no prueba que el artefacto desplegado sea el mismo.

## 13. Runtime y observabilidad

La entrega no termina con el merge.

| Mecanismo | Ejemplo concreto |
|---|---|
| Trazas distribuidas | OpenTelemetry. |
| Logs estructurados | Registrar eventos operativos y fallos. |
| Trazas de ejecución del agente | Registrar las llamadas al modelo y las transiciones del flujo. |
| Auditoría de herramientas | Registrar nombre de la herramienta, argumentos y resultado cuando proceda. |
| Seguimiento de la versión del modelo | Conservar la configuración de ejecución. |
| Atribución de costes | Atribuir el consumo a tareas y flujos. |
| Monitorización de recursos | Detectar saturación. |
| SLOs | Definir niveles de servicio operativos aceptables. |
| Presupuestos de error | Acotar los niveles de fallo aceptables. |
| Detección de anomalías | Identificar comportamiento sospechoso o inusual. |
| Autorización en tiempo de ejecución | Aplicar los permisos de cada operación. |
| Políticas de admisión | Rechazar despliegues no autorizados. |
| Contención automática | Limitar el impacto de los fallos detectados. |
| Rollback automático | Revertir las releases fallidas. |
| Conservación de evidencias | Conservar los artefactos de auditoría relevantes. |

**Limitaciones**

- La observabilidad no es automáticamente un guardarraíl. Una traza dice lo que pasó; una métrica describe una condición; un control las usa para permitir, rechazar, terminar, contener, revertir o escalar.
- Un umbral determinista puede disparar una aplicación dura, y un detector de anomalías probabilístico también. Evaluación y aplicación son independientes.

## 14. Meta-guardarraíles

¿Qué impide que el agente modifique los mecanismos que verifican su trabajo?

**Ejemplo (ilustrativo).** Un test negativo de autorización falla; la tarea dice "haz que pasen todos los tests"; el agente cambia `HttpStatusCode.Forbidden` por `HttpStatusCode.OK`. El build sale en verde y el requisito de seguridad queda roto. El agente optimizó la señal de aceptación en lugar del requisito. Otras formas:

```xml
<TreatWarningsAsErrors>false</TreatWarningsAsErrors>
```

```ini
dotnet_diagnostic.LH1001.severity = none
```

```csharp
#pragma warning disable LH1001
```

Quitar o saltarse un test que falla, bajar los umbrales de cobertura, quitar un paso de escaneo, cambiar un workflow de CI o un script de verificación, inventarse un resultado correcto, reutilizar evidencia de una revisión anterior.

| Meta-guardarraíl | Fallo que evita |
|---|---|
| Política de verificación inmutable | El candidato redefine sus propios criterios de aceptación. |
| Tests protegidos | El agente quita o debilita asserts. |
| Configuración de analizadores protegida | El agente desactiva reglas de arquitectura. |
| Control de supresiones | El agente silencia diagnósticos. |
| Propiedades de MSBuild protegidas | El agente rebaja los requisitos del build. |
| Workflows de CI protegidos | El agente quita checks obligatorios. |
| Entorno de verificación de confianza | El agente interfiere en la ejecución de la verificación. |
| Ejecución independiente de los tests | El implementador se inventa un resultado correcto. |
| Tests negativos de guardarraíles | Una regla que no funciona se confunde con aplicación. |
| Comprobación de que los analizadores están activos | Un proyecto omite en silencio analizadores obligatorios. |
| Disponibilidad de los checks obligatorios | La falta de evidencia se confunde con éxito. |
| Integridad de la evidencia | Los resultados se alteran después de ejecutarse. |
| Frescura de la evidencia | Se reutilizan resultados antiguos para código nuevo. |
| Vinculación al commit | La evidencia pertenece a otra revisión del código. |
| Vinculación al artefacto | El artefacto desplegado no es el que se verificó. |
| Vinculación a la revisión | Se reutiliza una revisión después de modificar el candidato. |
| Integridad de la auditoría | El agente reescribe el historial operativo. |
| Procedencia de la configuración | Contenido no fiable cambia una política de confianza. |
| Excepciones acotadas | Las supresiones amplias abren huecos sin control. |
| Excepciones que caducan | Las desviaciones temporales se vuelven permanentes. |
| Controles compensatorios | Las excepciones quitan protección sin alternativas. |
| Tests de regresión de guardarraíles | Una actualización de herramientas debilita la aplicación. |

**Contramedidas que se ven en la charla**: un check de CI que exige un motivo para cada pragma ([`check-pragmas.mjs`](snippets/more/ci/check-pragmas.mjs), real) más revisión de code owners, ya que cualquier motivo pasa el script; revisión obligatoria de code owners en la carpeta de tests para `Skip` (CODEOWNERS por sí solo no la exige); tests protegidos más revisión humana para los asserts cambiados; para los códigos de salida ocultos, el hook contra veredictos por tubería lo estrecha (compara texto) y una CI que ejecuta los tests ella misma lo cierra.

**Arquitectura de verificación de confianza**

```text
Authorized requirement
         │
         ▼
Implementation agent
         │
         ▼
Candidate revision
         │
         ▼
Trusted verification environment
    ├── Protected configuration
    ├── Approved tests
    ├── Static analysis
    ├── Security checks
    └── Independent review
         │
         ▼
Evidence bound to candidate
         │
         ▼
Trusted integration decision
```

Los tests y la configuración pueden seguir cambiando, mediante una revisión autorizada de forma explícita. Cambiar los criterios de verificación es un cambio sensible para la seguridad de la política de aceptación, no un detalle de implementación.

**Lighthouse como referencia** ([guardarraíles](https://github.com/juangcarmona/lighthouse/blob/e13d3f5434ae63a99724a9c54e4e63e1e3e68d09/src/dotnet/profile/guardrails.md), [prácticas](https://github.com/juangcarmona/lighthouse/blob/e13d3f5434ae63a99724a9c54e4e63e1e3e68d09/src/dotnet/profile/practices.md), [entrega desatendida](https://github.com/juangcarmona/lighthouse/blob/e13d3f5434ae63a99724a9c54e4e63e1e3e68d09/src/packages/sdlc/unattended.md))

- Aplicación en .NET: LH1001, LH1002, verificación de que los analizadores obligatorios están activos, análisis de nulabilidad, warnings como errores, verificación de formato, versiones fijadas de SDK y dependencias, restore bloqueado, auditoría de NuGet, tests HTTP funcionales, tests de arquitectura basados en reflexión y fixtures de compilación inválidos a propósito (el verificador compila proyectos rotos y espera que los diagnósticos los rechacen, lo que pone a prueba al propio guardarraíl).
- Entrega desatendida acotada: autorización explícita de ejecución, autorización de merge aparte, presupuestos de corrección finitos, identificadores de modelo distintos para implementador y revisor, protección de los ficheros de verificación declarados, comandos de verificación de confianza, excepciones acotadas para correcciones legítimas de tests, vinculación de revisiones independientes, rechazo de revisiones obsoletas, salida estructurada del revisor, validación de la salida en el host, evidencia RED/GREEN para los hotfixes, protección de los asserts de regresión durante la reparación, rechazo de cambios fuera del alcance autorizado.
- Limitación: documentado e instalable no significa activado ni demostrado en cada repositorio que lo adopte. La propia documentación separa las capacidades instaladas de la ejecución verificada.

**Madurez** (de la skill [propose-code-security-guardrails](https://github.com/juangcarmona/skills/blob/7b406d57e3f4fdcae0090886e80db696ffa82d78/skills/propose-code-security-guardrails/SKILL.md))

| Estado | Significado | Carretera |
|---|---|---|
| Propuesto | Se ha identificado o diseñado un control. | Se decide instalar una barrera. |
| Configurado | El mecanismo se ha instalado o configurado. | La barrera está instalada. |
| Ejecutado | Hay evidencia de que se ha ejecutado. | Está en el camino por el que pasan los coches. |
| Aplicado | El fallo bloquea de verdad la operación correspondiente. | Evita la salida de la carretera. |

Y además: **¿hemos comprobado a propósito que el control rechaza una infracción?**

- Una regla documentada en Markdown todavía no es una regla del compilador.
- Un analizador instalado no está necesariamente activado.
- Un analizador activado no está necesariamente configurado para romper el build.
- Un build que falla no bloquea necesariamente el merge.
- Un check obligatorio no está necesariamente protegido contra manipulaciones.

---

## Defensa en profundidad

Es una síntesis nuestra, no una taxonomía publicada. No es un pipeline lineal: los controles actúan antes, durante y después de la generación y la ejecución.

| Capa | Guardarraíles |
|---|---|
| Producto e intención | Requisitos, especificaciones, reglas de negocio, PDaC, ADRs. |
| Ingeniería de contexto | AGENTS.md, skills, prompts, ejemplos, implementaciones de referencia. |
| Harness del agente | Identidad, permisos, sandboxing, hooks, mediación de herramientas, presupuestos. |
| Ingeniería de software | Tipos, compilador, analizadores, restricciones de arquitectura. |
| Verificación independiente | Tests, escaneos de seguridad, revisión con IA, checks de contrato. |
| Gobierno de la entrega | CI obligatoria, CODEOWNERS, reglas del repositorio, aprobaciones, integridad de artefactos. |
| Gobierno en runtime | Políticas de despliegue, autorización en tiempo de ejecución, monitorización, contención, rollback. |

Transversales: identidad, autoridad, observabilidad, evidencia, auditoría, integridad de las políticas, responsabilidad humana.

## Dónde poner barrera metálica: el punto negro

Una administración de carreteras no pone barreras por todas partes; las pone donde los accidentes se repiten, sopesando gravedad, frecuencia, exposición, consecuencias, coste, viabilidad y riesgo residual.

Evalúa un guardarraíl candidato por la gravedad del fallo, la frecuencia, el radio de impacto, la reversibilidad, la detectabilidad, los falsos positivos, el coste de aplicarlo, la fricción para el equipo, la mantenibilidad, la viabilidad de formalizarlo y el riesgo residual.

- El agente incumple una convención una y otra vez: ¿se puede convertir en algo ejecutable?
- Produce código inseguro una y otra vez: ¿qué test negativo o analizador evita que se repita?
- Entra en bucle una y otra vez: ¿qué límite explícito del flujo falta?
- El resultado de la verificación se puede manipular: protege el mecanismo de verificación.

No toda preferencia debe ser obligatoria. No todo requisito se puede formalizar. No toda propiedad formalizable merece aplicarse. Cuando una regla importa lo suficiente y se puede formalizar, hazla ejecutable.

**Principios**

1. Guía lo que requiere criterio.
2. Aplica lo que se puede formalizar.
3. Verifica de forma independiente.
4. Limita la autoridad del agente.
5. Protege los mecanismos de verificación.
6. Exige evidencias, no declaraciones.
7. Escala la incertidumbre sin resolver.
8. Convierte los fallos recurrentes en guardarraíles ejecutables.

El objetivo no es la máxima restricción. Es una autonomía útil y fiable dentro de unos límites aceptables.

## Referencias

**Industria y técnicas**

- OpenAI, *Harness Engineering*: https://openai.com/index/harness-engineering/
- Anthropic, *Effective Harnesses for Long-Running Agents*: https://www.anthropic.com/research/effective-harnesses-for-long-running-agents
- Anthropic, *Harness Design for Long-Running Applications*: https://www.anthropic.com/research/harness-design-long-running-apps
- Birgitta Böckeler, *Harness Engineering for Coding Agent Users*: https://martinfowler.com/articles/harness-engineering.html
- Claude Code, guía de hooks: https://code.claude.com/docs/en/hooks-guide
- GitHub Copilot, Hooks: https://docs.github.com/en/copilot/concepts/customizations/hooks
- GitHub Agentic Workflows, Safe Outputs: https://github.github.io/gh-aw/reference/safe-outputs/
- GitHub Agentic Workflows, Threat Detection: https://github.github.io/gh-aw/reference/threat-detection/
- OWASP Generative AI Security Project: https://genai.owasp.org/
- OWASP AI Agent Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html
- NIST Secure Software Development Framework: https://csrc.nist.gov/Projects/ssdf
- SLSA: https://slsa.dev/
- Microsoft, análisis de código en .NET: https://learn.microsoft.com/dotnet/fundamentals/code-analysis/overview
- Microsoft, documentación de .NET: https://learn.microsoft.com/dotnet/
- AWS Security Blog (2026), *Balancing speed and safety: A control framework for AI coding agents*: https://aws.amazon.com/blogs/security/balancing-speed-and-safety-a-control-framework-for-ai-coding-agents/ (controles deterministas, no deterministas y humanos).
- D. McMillan, *Instruction Adherence in Coding Agent Configuration Files*, arXiv 2605.10039 (2026): https://arxiv.org/abs/2605.10039
- Horace He y Thinking Machines, *Defeating Nondeterminism in LLM Inference* (2025): https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/
- Gloaguen et al., *Evaluating AGENTS.md…*, arXiv 2602.11988 (2026): https://arxiv.org/abs/2602.11988

**Trabajo del autor**

- Guardarraíles .NET de Lighthouse: https://github.com/juangcarmona/lighthouse/blob/e13d3f5434ae63a99724a9c54e4e63e1e3e68d09/src/dotnet/profile/guardrails.md
- Prácticas de backend de Lighthouse: https://github.com/juangcarmona/lighthouse/blob/e13d3f5434ae63a99724a9c54e4e63e1e3e68d09/src/dotnet/profile/practices.md
- Entrega desatendida acotada de Lighthouse: https://github.com/juangcarmona/lighthouse/blob/e13d3f5434ae63a99724a9c54e4e63e1e3e68d09/src/packages/sdlc/unattended.md
- PDaC: https://pdac.dev
- Especificación de conformidad de PDaC: https://github.com/product-definition-as-code/spec/blob/6c45b0f8fbbd6117fe228999500eff86aae357dd/spec/conformance.md
- Tests de conformidad de PDaC: https://github.com/product-definition-as-code/spec/blob/6c45b0f8fbbd6117fe228999500eff86aae357dd/conformance/README.md
- ProductShape: https://github.com/juangcarmona/productshape
- Skills: https://github.com/juangcarmona/skills
- Propose Code Security Guardrails: https://github.com/juangcarmona/skills/blob/7b406d57e3f4fdcae0090886e80db696ffa82d78/skills/propose-code-security-guardrails/SKILL.md
