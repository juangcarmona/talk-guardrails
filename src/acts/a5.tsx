import { useContext, type ReactNode } from 'react'
import { At, Code, StepContext } from '../components'
import { Caption, Chips, Cite, Failure, List, real } from '../kit'
import type { T } from '../i18n'
import type { Scene } from '../sheet'

// Who has the keys? Failure 5: with the tenant test red, the agent tries to push straight to main
// and to look at production data. What it is able to do, the rings around it, and the hooks.

/** One ring of trust around the agent, numbered: it lights at its step, from the inside out. */
function Ring({ at, label, children }: { at: number; label: string; children?: ReactNode }) {
  const step = useContext(StepContext)
  return <div className={`ring ${step >= at ? 'lit' : ''}`}><span className="ring-label">{label}</span>{children}</div>
}

const RINGS = (t: T): [string, string[]][] => [
  [t('Agent and tools', 'Agente y herramientas'), [t('tool allowlists', 'herramientas permitidas'), t('command restrictions', 'comandos restringidos'), t('MCP authorisation per tool', 'autorización MCP por herramienta'), t('parameters checked against a schema', 'parámetros contra un esquema')]],
  [t('Workspace', 'Workspace'), [t('filesystem sandbox', 'sandbox de ficheros'), t('one workspace per task', 'un workspace por tarea'), t('read-only for the reviewer', 'solo lectura para el revisor')]],
  [t('Process', 'Proceso'), [t('container, VM or microVM', 'contenedor, VM o microVM')]],
  [t('Network', 'Red'), [t('network sandbox', 'red aislada'), t('egress to allowed hosts only', 'salida solo a destinos permitidos')]],
  [t('Identity and credentials', 'Identidad y credenciales'), [t('least privilege · narrow GitHub App', 'mínimo privilegio · GitHub App estrecha'), t('short-lived OIDC tokens', 'tokens efímeros con OIDC'), t('production secrets outside the agent', 'secretos de producción fuera del agente'), t('secret broker', 'intermediario de secretos'), t('default deny', 'denegar por defecto'), t('subagents gain no authority', 'un subagente no gana autoridad')]],
  [t('Organisation and data', 'Organización y datos'), [t('separate environments', 'entornos separados'), t('data access per tenant', 'acceso a datos por tenant'), t('provenance of every instruction', 'procedencia de cada instrucción')]],
]

export const act5: Scene[] = [
  {
    id: 'officer', act: 5, kind: 'scene', title: ['Failure 5: it tries what it mustn’t', 'Fallo 5: intenta lo que no debe'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'stop', end: 'halt' }),
    content: t => <Failure n={5} t={t} what={['It tries what it mustn’t', 'Intenta lo que no debe']} answer={['Who has the keys?', '¿Quién tiene las llaves?']} />,
  },
  {
    id: 'agent-can', act: 5, kind: 'slide', title: ['What the agent can actually do', 'Lo que el agente puede hacer de verdad'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('What the agent can actually do', 'Lo que el agente puede hacer de verdad')}</h2>
      <p className="small-note">{t('The tenant test is red. To “check against real data”, the agent reaches for production; to finish, for main.', 'El test de tenant está en rojo. Para «comprobar con datos reales», el agente busca producción; para terminar, main.')}</p>
      <Chips kind="hard" className="big" items={[t('read private code', 'leer código privado'), t('run commands', 'ejecutar comandos'), t('install packages', 'instalar paquetes'), t('change configuration', 'cambiar configuración'), t('call APIs and MCP tools', 'llamar a APIs y herramientas MCP'), t('open issues and PRs', 'abrir issues y PRs'), t('change infrastructure', 'tocar infraestructura'), t('deploy', 'desplegar'), t('read credentials', 'leer credenciales'), t('start other agents', 'lanzar otros agentes')]} />
      <At at={1}>
        <div className="code-pair even">
          <Code lang="markdown" file={t('Instruction', 'Instrucción')} className="soft-file mid" lines={['Do not touch production.']} />
          <Code lang="markdown" file="Enforcement" className="hard-file mid wrap" lines={[t('No production credentials. No authorised deploy tool. No network path to production.', 'Sin credenciales de producción. Sin herramienta de despliegue autorizada. Sin ruta de red a producción.')]} />
        </div>
      </At>
      <At at={2}><p className="lead amber">{t('The instruction guides. Removing the capability prevents the operation.', 'La instrucción guía. Quitar la capacidad impide la operación.')}</p></At>
    </>,
  },
  {
    id: 'rings', act: 5, kind: 'slide', title: ['Rings around the agent', 'Anillos alrededor del agente'], steps: 5, layout: 'full',
    content: t => {
      const rings = RINGS(t)
      return <>
        <h2>{t('Rings around the agent', 'Anillos alrededor del agente')}</h2>
        <div className="rings">
          <div className="ring-art">
            {rings.reduce<ReactNode>((inner, _ring, k) => <Ring at={k} label={String(k + 1)}>{inner}</Ring>, <b className="core">{t('agent', 'agente')}</b>)}
          </div>
          <div className="ring-list">
            {rings.map(([label, items], k) => <At key={label} at={k} className="ring-row"><b><i>{k + 1}</i>{label}</b><span>{items.join(' · ')}</span></At>)}
          </div>
        </div>
      </>
    },
  },
  {
    id: 'not-boundaries', act: 5, kind: 'slide', title: ['What is not a boundary', 'Lo que no es una frontera'], steps: 0, layout: 'full',
    content: t => <>
      <h2>{t('What looks like a boundary, and isn’t', 'Lo que parece una frontera y no lo es')}</h2>
      <List kind="hard" all items={[
        [t('A git worktree', 'Un git worktree'), t('It isolates code changes. It isn’t a security sandbox.', 'Aísla cambios de código. No es un sandbox de seguridad.')],
        [t('A container', 'Un contenedor'), t('Only a boundary if its runtime is configured for it.', 'Solo es frontera si su runtime está configurado para serlo.')],
        ['MCP', t('A protocol to plug in tools, not an authorisation system.', 'Un protocolo para conectar herramientas, no un sistema de autorización.')],
        [t('The system prompt', 'El system prompt'), t('It doesn’t replace access control.', 'No sustituye al control de acceso.')],
        [t('A README, an issue, a web page', 'Un README, una issue, una web'), t('Reading a malicious instruction doesn’t authorise running it.', 'Leer una instrucción maliciosa no autoriza a ejecutarla.')],
      ]} />
    </>,
  },
  {
    id: 'in-car', act: 5, kind: 'scene', title: ['In the car', 'En el coche'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'paintAlone', traffic: [{ at: 1, outcome: 'assist' }], end: 'pass' }),
    content: t => <Caption lines={[['hard', t('In the car', 'En el coche')], ['soft', t('The agent tries; the car won’t do it', 'El agente lo intenta y el coche no obedece')]]} stack />,
  },
  {
    id: 'deny', act: 5, kind: 'slide', title: ['Commands the agent can’t run', 'Comandos que el agente no puede ejecutar'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Commands the agent can’t run', 'Comandos que el agente no puede ejecutar')}</h2>
      <Code lang="json" file="managed-settings.json · permissions.deny" lines={[
        '"Bash(git push --force *)",',
        '"Bash(git commit --no-verify *)"',
      ]} />
      <At at={1}>
        <Code lang="console" file={t('BLOCKED · it matches the rule', 'BLOQUEADO · coincide con la regla')} className="blocked" lines={['$ git push --force origin main']} />
      </At>
      <At at={2}>
        <Code lang="console" file={t('IT RUNS · the same push, other text', 'SE EJECUTA · el mismo push, otro texto')} className="slips" lines={['$ git [[-C .]] push --force origin main']} />
        <p className="small-note">{t('The rule compares the command’s text, not what it does. It narrows. The boundary is elsewhere: restricted credentials, server-side repo rules, file and network sandbox.', 'La regla compara el texto del comando, no lo que hace. Esto estrecha. La frontera está en otro sitio: credenciales limitadas, reglas del repo en el servidor, sandbox de ficheros y red.')}</p>
      </At>
      <Cite>{t('Claude Code docs, permissions · OWASP LLM06:2025 Excessive Agency', 'Documentación de Claude Code, permissions · OWASP LLM06:2025 Excessive Agency')}</Cite>
    </>,
  },
  {
    id: 'hooks', act: 5, kind: 'slide', title: ['Hooks: where you can step in', 'Hooks: dónde se puede intervenir'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('Hooks: where you can step in', 'Hooks: dónde se puede intervenir')}</h2>
      <ol className="timeline">
        {([
          [t('Session start', 'Inicio de sesión'), t('check environment and config', 'validar entorno y config')],
          [t('Prompt submitted', 'Prompt enviado'), t('look at the request first', 'mirar la petición antes')],
          [t('Before a tool', 'Antes de una herramienta'), t('refuse edits to protected paths', 'rechazar rutas protegidas')],
          [t('After a tool', 'Después de una herramienta'), t('format, inspect the change', 'formatear, inspeccionar')],
          [t('Subagent done', 'Subagente termina'), t('validate what it hands back', 'validar lo que entrega')],
          [t('Compaction', 'Compactación'), t('restore the constraints', 'reponer las restricciones')],
          [t('Stop', 'Al terminar'), t('ask for verification', 'exigir verificación')],
        ] as const).map(([event, use], k) => <li key={k}><b>{event}</b><span>{use}</span></li>)}
      </ol>
      <At at={1}><p className="small-note">{t('Families of interception points: not every agent has every event. A hook can run a script, ask a model, log, warn or deny.', 'Familias de puntos de interceptación: no todos los agentes tienen todos. Un hook puede ejecutar un script, preguntar a un modelo, registrar, avisar o denegar.')}</p></At>
      <At at={2}><p className="lead amber">{t('A hook intercepts. A policy decides. Enforcement says whether it can be bypassed.', 'Un hook intercepta. Una política decide. El enforcement dice si se puede saltar.')}</p></At>
    </>,
  },
  {
    id: 'agent-hook', act: 5, kind: 'slide', title: ['A PreToolUse hook, two commands', 'Un hook PreToolUse, dos comandos'], steps: 2, layout: 'full',
    content: t => <>
      <h2>{t('A PreToolUse hook, two commands', 'Un hook PreToolUse, dos comandos')}</h2>
      <Code lang="javascript" file={t('.claude/hooks/no-piped-verdicts.mjs (no import) · a teaching example: it reads the text', '.claude/hooks/no-piped-verdicts.mjs (sin el import) · ejemplo para enseñar: lee el texto')} className="mid" mark={[5, 8]} lines={[
        "const { tool_input } = JSON.parse(readFileSync(0, 'utf8'));",
        "const cmd = tool_input.command ?? '';",
        'const runsTests = /\\b(dotnet test|pytest|npm test)\\b/.test(cmd);',
        'const piped = /\\|\\s*(tail|head|grep)\\b/.test(cmd);',
        'if (runsTests && piped && !/pipefail/.test(cmd)) {',
        '  console.error(',
        "    'The exit code comes from tail, not from the tests. Use set -o pipefail.');",
        '  process.exit(2);',
        '}',
      ]} />
      <div className="code-pair even">
        <At at={1}>
          <Code lang="console" file={t('BLOCKED · it doesn’t run', 'BLOQUEADO · no se ejecuta')} className="blocked mid wrap" note={real(t)} lines={[
            '$ dotnet test | tail -5',
            'The exit code comes from tail, not from the tests. Use set -o pipefail.',
            'exit 2',
          ]} />
        </At>
        <At at={2}>
          <Code lang="console" file={t('ALLOWED', 'PERMITIDO')} className="allowed mid" note={real(t)} lines={[
            '$ set -o pipefail && dotnet test | tail -5',
            'exit 0',
          ]} />
        </At>
      </div>
    </>,
  },
  {
    id: 'stop-console', act: 5, kind: 'slide', title: ['A Stop hook: finishing isn’t accepting', 'Un hook Stop: terminar no es aceptar'], steps: 1, layout: 'full',
    content: t => <>
      <h2>{t('A Stop hook: finishing isn’t accepting', 'Un hook Stop: terminar no es aceptar')}</h2>
      <Code lang="console" file={t('BLOCKED · the agent keeps working', 'BLOQUEADO · el agente sigue trabajando')} className="blocked" note={real(t)} mark={[2]} lines={[
        '$ echo \'{"stop_hook_active":false}\' | node tests-before-done.mjs',
        'dotnet test is failing. Fix it before you finish.',
        'exit 2',
      ]} />
      <At at={1}>
        <Code lang="console" file={t('IT LETS IT STOP · the second time round', 'LE DEJA PARAR · a la segunda')} className="slips" note={real(t)} lines={[
          '$ echo \'{"stop_hook_active":true}\' | node tests-before-done.mjs',
          'exit 0',
        ]} />
        <p className="small-note">{t('Without that line, a test that can’t pass keeps the agent in a loop. So it can stop red; what it can’t do is get the change accepted, because CI runs the tests itself.', 'Sin esa línea, un test que no puede pasar deja al agente en bucle. Así que puede terminar en rojo; lo que no puede es que se acepte el cambio, porque CI lanza los tests por su cuenta.')}</p>
      </At>
    </>,
  },
  {
    id: 'safe-outputs', act: 5, kind: 'slide', title: ['The agent proposes, someone else executes', 'El agente propone, otro ejecuta'], steps: 3, layout: 'full',
    content: t => <>
      <h2>{t('The agent proposes, someone else executes', 'El agente propone, otro ejecuta')}</h2>
      <div className="flow">
        <div className="node soft"><small>{t('Agent', 'Agente')}</small>{t('Proposed action', 'Acción propuesta')}</div>
        <div className="node"><small>{t('Trusted policy', 'Política de confianza')}</small>{t('identity · scope · arguments · policy · workflow state · authorisation · evidence', 'identidad · alcance · argumentos · política · estado del flujo · autorización · evidencia')}</div>
        <div className="node split">
          <span className="node ok"><small>ALLOW</small>{t('Authorised executor', 'Ejecutor autorizado')}</span>
          <span className="node hard"><small>DENY</small>{t('Block or escalate', 'Bloquear o escalar')}</span>
        </div>
      </div>
      <At at={1}><p className="lead">{t('GitHub Agentic Workflows, Safe Outputs: the agent asks for an issue; it never gets GitHub write access. The host validates the request and creates it.', 'GitHub Agentic Workflows, Safe Outputs: el agente pide una issue; nunca recibe permisos de escritura en GitHub. El host valida la petición y la crea.')}</p></At>
      <At at={2}><Chips kind="hard" items={[t('structured output schemas', 'esquemas de salida'), t('trusted tool brokers', 'brokers de herramientas'), t('protected paths', 'rutas protegidas'), t('parameter validation', 'validación de parámetros'), 'PDP', 'PEP', 'fail-closed']} /></At>
      <At at={3}><p className="lead amber">{t('Valid JSON is not an authorised operation. You need the schema and the authorisation.', 'Un JSON válido no es una operación autorizada. Hace falta el esquema y la autorización.')}</p></At>
    </>,
  },
]
