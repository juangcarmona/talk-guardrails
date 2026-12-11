import { practiceScenes } from './practice'
import { useContext } from 'react'
import { At, StepContext } from './components'
import type { T } from './i18n'
import type { Scene, Shot } from './scenes'

function TypeHeading({ kind, t }: { kind: 'soft' | 'hard'; t: T }) {
  return <>
    <h2>{kind === 'soft' ? t('Soft guardrails', 'Guardarraíles blandos') : t('Hard guardrails', 'Guardarraíles duros')}</h2>
    <p>{kind === 'soft' ? t('Show us the way', 'Nos indican por dónde ir') : t('Keep us within bounds', 'Nos mantienen dentro de los límites')}</p>
  </>
}

function GuardrailTypes({ t }: { t: T }) {
  const step = useContext(StepContext)
  if (step < 2) return <div className="guardrail-definitions">
    <section className="guardrail-type soft"><TypeHeading kind="soft" t={t} /></section>
    <At at={1} className="guardrail-type hard"><TypeHeading kind="hard" t={t} /></At>
  </div>
  const comparisons = [
    {
      judge: 'LLM',
      detail: t('Judgment can vary', 'El juicio puede variar'),
      soft: [t('Flags a risk in the PR', 'Comenta un riesgo en la PR'), t('Flags a gap in the spec', 'Señala una laguna en la spec')],
      hard: [t('PR waits for review', 'PR pendiente de revisión'), t('Spec returned for revision', 'Spec devuelta para corrección')],
    },
    {
      judge: t('Person', 'Persona'),
      detail: t('Professional judgment', 'Criterio profesional'),
      soft: [t('Owner review requested', 'Se pide revisión al responsable'), t('QA feedback', 'Observación de QA')],
      hard: [t('Merge needs owner approval', 'Merge pendiente de aprobación'), t('Release needs QA sign-off', 'Release pendiente de QA')],
    },
    {
      judge: t('Deterministic rule', 'Regla determinista'),
      detail: t('Same inputs, same result', 'Mismas entradas, mismo resultado'),
      soft: [t('CS8602 warns', 'CS8602 avisa'), t('Invoice test changed: notify', 'Cambio en test de facturas → aviso')],
      hard: [t('CS8602 fails the build', 'CS8602 detiene la build'), t('Invoice test changed: require review', 'Mismo cambio → revisión obligatoria')],
    },
  ]
  return <table className="guardrail-comparison" aria-label={t('Evaluation and consequence', 'Evaluación y consecuencia')}>
    <thead><tr>
      <th scope="col">{t('How is it evaluated?', '¿Cómo se evalúa?')}</th>
      <th scope="col" className="soft">{t('Soft', 'Blandos')}</th>
      <th scope="col" className="hard">{t('Hard', 'Duros')}</th>
    </tr></thead>
    <tbody>{comparisons.map((row, i) =>
      <At key={row.judge} at={i + 2} as="tr">
        <th scope="row">{row.judge}<small>{row.detail}</small></th>
        {[row.soft, row.hard].map(examples => <td key={examples[0]}>
          <ul>{examples.map(example => <li key={example}>{example}</li>)}</ul>
        </td>)}
      </At>
    )}</tbody>
  </table>
}

const curveShots: Shot[] = [
  { form: 'bareBend', traffic: [{ at: 1, outcome: 'crash', bend: 'approach' }], end: 'crash' },
  { form: 'blackSpot', traffic: [{ at: 1, outcome: 'crash', bend: 'replay' }], end: 'crash' },
  { form: 'steelBend', traffic: [{ at: 1, outcome: 'scrape', bend: 'replay' }], end: 'pass' },
]

export const roundtable: Scene[] = [
  {
    id: 'three-roads', act: 1, kind: 'scene', layout: 'caption', steps: 2,
    chapter: ['', ''], title: ['Same bend, three ways through', 'La misma curva, tres veces'],
    shot: step => curveShots[step],
    content: t => <>
      <At at={1} until={2} className="caption road-label soft"><p>{t('Signage', 'Señalización')}</p></At>
      <At at={2} className="caption road-label hard"><p>{t('Barrier', 'Barrera')}</p></At>
    </>,
  },
  {
    id: 'definition', act: 1, kind: 'slide', layout: 'center', steps: 0,
    chapter: ['', ''], title: ['What are guardrails?', '¿Qué son los guardarraíles?'],
    content: t => <div className="statement roundtable-statement">
      <h2 className="mid">{t('What does a guardrail protect?', '¿Qué protege un guardarraíl?')}</h2>
    </div>,
  },
  {
    id: 'two-kinds', act: 1, kind: 'slide', layout: 'full', steps: 4,
    title: ['Types of guardrails', 'Tipos de guardarraíles'],
    chapter: ['Types of guardrails', 'Tipos de guardarraíles'],
    content: t => <GuardrailTypes t={t} />,
  },
  ...practiceScenes,
]
