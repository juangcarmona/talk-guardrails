import { At, Code } from '../components'
import { Chips, Failure, G, Group, List, illus } from '../kit'
import type { Scene } from '../sheet'

// The runaway car. Failure 7: the agent can't make the tenant test pass, and the workflow around it
// doesn't stop: every failure opens an issue, every issue starts another run. The counters are an
// illustrative example, not a measurement.

/** One reading of the loop's counters, shown between two steps. */
function Counters({ at, until, rows, tone = '' }: { at: number; until?: number; rows: [string, string][]; tone?: string }) {
  return <At at={at} until={until} className={`counters ${tone}`}>
    {rows.map(([label, value]) => <div key={label}><span>{label}</span><b>{value}</b></div>)}
  </At>
}

export const act7: Scene[] = [
  {
    id: 'runaway-road', act: 7, kind: 'scene', title: ['Failure 7: it can’t fix it, and won’t stop', 'Fallo 7: no lo arregla y no para'], steps: 0, layout: 'caption',
    shot: () => ({ form: 'paint', traffic: [{ at: 1, outcome: 'hold' }, { at: 5, outcome: 'hold' }, { at: 9, outcome: 'hold' }], end: 'pass' }),
    content: t => <Failure n={7} t={t} kind="soft" what={['It can’t fix it, and won’t stop', 'No lo arregla y no para']} answer={['Again. And again. And again.', 'Otra vez. Y otra. Y otra.']} />,
  },
  {
    id: 'loop', act: 7, kind: 'slide', title: ['The workflow that doesn’t stop', 'El flujo que no se para'], steps: 3, layout: 'full',
    content: t => {
      const labels = [t('iteration', 'iteración'), t('tokens', 'tokens'), t('cost', 'coste'), t('issues opened', 'issues abiertas')]
      const rows = (values: string[]) => labels.map((label, k): [string, string] => [label, values[k]])
      return <>
        <h2>{t('The workflow that doesn’t stop', 'El flujo que no se para')}</h2>
        <div className="loopbox">
          <svg viewBox="0 0 820 600" className="loop-art" role="img" aria-label={t('A loop of four steps', 'Un bucle de cuatro pasos')}>
            <circle cx="410" cy="300" r="210" className="track" />
            <G at={3}><g className="breaker"><rect x="520" y="404" width="296" height="64" rx="6" /><text x="668" y="446">{t('BREAKER OPEN', 'BREAKER ABIERTO')}</text></g></G>
            {([
              [410, 90, t('tenant test fails', 'falla el test de tenant'), 'hard'],
              [634, 300, t('an issue is opened', 'se abre una issue'), ''],
              [410, 510, t('the issue starts a run', 'la issue lanza otra ejecución'), ''],
              [186, 300, t('the agent retries', 'el agente reintenta'), 'soft'],
            ] as const).map(([x, y, label, kind]) => <g key={label} className={`lnode ${kind}`}><rect x={x - 172} y={y - 38} width="344" height="76" rx="6" /><text x={x} y={y + 9}>{label}</text></g>)}
          </svg>
          <div className="loop-side">
            <p className="ctag-line">{t('counters: an illustrative example', 'contadores: ejemplo ilustrativo')}</p>
            <Counters at={0} until={1} rows={rows(['3', '0.4 M', '$1.10', '3'])} />
            <Counters at={1} until={3} rows={rows(['41', '6.2 M', '$17.80', '41'])} tone="hot" />
            <Counters at={3} rows={rows(['3', '0.4 M', '$1.10', t('1, deduplicated', '1, deduplicada')])} tone="held" />
            <At at={2}>
              <Code lang="json" file={t('limits the host enforces (example names)', 'límites que aplica el host (nombres de ejemplo)')} className="mid" note={illus(t)} lines={[
                '{ "maxCorrections": 3, "maxDurationMinutes": 20,',
                '  "maxCostUsd": 5, "maxConcurrentTasks": 2 }',
              ]} />
            </At>
          </div>
        </div>
        <At at={3}><p className="lead amber">{t('At the limit: stop, park it in a dead-letter queue, hand it to a person. Asking the agent to stay within budget is guidance.', 'En el límite: parar, aparcarlo en una cola de mensajes muertos y pasárselo a una persona. Pedirle al agente que no se pase es guía.')}</p></At>
      </>
    },
  },
  {
    id: 'controls', act: 7, kind: 'slide', title: ['The controls of bounded autonomy', 'Los mandos de la autonomía acotada'], steps: 3, layout: 'full',
    content: t => <>
      <h2>{t('The controls of bounded autonomy', 'Los mandos de la autonomía acotada')}</h2>
      <div className="dash">
        <Group t={t} at={0} title={['Budgets', 'Presupuestos']} items={[['Maximum iterations', 'Máximo de iteraciones'], ['Retry limits', 'Límite de reintentos'], ['Correction budgets', 'Presupuesto de correcciones'], ['Token budgets', 'Presupuesto de tokens'], ['Money per task', 'Dinero por tarea'], ['Deadlines', 'Plazos'], ['Concurrency limits', 'Límite de concurrencia'], ['Rate limiting', ''], ['Resource quotas', 'Cuotas de recursos']]} />
        <Group t={t} at={1} title={['Detectors', 'Detectores']} items={[['Loop detection', 'Detección de bucles'], ['No-progress detection', 'Sin progreso'], ['Circuit breakers', '']]} />
        <Group t={t} at={2} title={['Side effects', 'Efectos secundarios']} items={[['Idempotency', 'Idempotencia'], ['Deduplication', 'Deduplicación'], ['Admission control', 'Control de admisión'], ['State machine', 'Máquina de estados'], ['Durable checkpoints', 'Checkpoints duraderos'], ['Dead-letter queues', '']]} />
        <Group t={t} at={3} title={['Stop', 'Parar']} items={[['Kill switch', ''], ['Credential revocation', 'Revocar credenciales'], ['Verified cleanup', 'Limpieza verificada']]} />
      </div>
    </>,
  },
  {
    id: 'human', act: 7, kind: 'slide', title: ['Human authority', 'Autoridad humana'], steps: 3, layout: 'full',
    content: t => <>
      <h2>{t('Then a person: human authority', 'Entonces, una persona: autoridad humana')}</h2>
      <Chips kind="amber" items={['human-in-the-loop', 'human-on-the-loop', t('explicit approvals', 'aprobaciones explícitas'), t('product decisions', 'decisiones de producto'), t('architecture approval', 'aprobación de arquitectura'), t('security approval', 'aprobación de seguridad'), t('risk acceptance', 'aceptación de riesgo'), t('separation of duties', 'separación de funciones'), t('four eyes', 'cuatro ojos'), t('exception approval', 'aprobación de excepciones'), t('production authorisation', 'autorización de producción'), t('emergency intervention', 'intervención de emergencia')]} />
      <List kind="hard" scale={['amber', 'amber', 'amber']} items={[
        [t('Mandatory isn’t deterministic', 'Obligatorio no es determinista'), t('A human gate can be required and still decide differently each time.', 'Un gate humano puede ser obligatorio y decidir distinto cada vez.')],
        [t('Approving isn’t being right', 'Aprobar no es acertar'), t('People miss defects, misread changes and approve on autopilot.', 'Se escapan defectos, se malinterpretan cambios, se aprueba por inercia.')],
        [t('Attention is finite', 'La atención es finita'), t('Automate what can be formalised; keep people for authority and judgement.', 'Automatiza lo formalizable; guarda a las personas para la autoridad y el criterio.')],
      ]} />
    </>,
  },
]
