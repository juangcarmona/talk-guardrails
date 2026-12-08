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
  return <table className="guardrail-comparison">
    <thead><tr>
      <th scope="col">{t('Evaluation', 'Evaluación')}</th>
      <th scope="col" className="soft"><TypeHeading kind="soft" t={t} /></th>
      <th scope="col" className="hard"><TypeHeading kind="hard" t={t} /></th>
    </tr></thead>
    <tbody>
      <At at={2} as="tr">
        <th scope="row">{t('Model', 'Modelo')}<small>{t('Non-deterministic', 'No determinista')}</small></th>
        <td>{t('Suggests a change', 'Sugiere un cambio')}</td>
        <td>{t('The workflow stops if the model asks', 'El flujo se detiene si el modelo lo pide')}</td>
      </At>
      <At at={3} as="tr">
        <th scope="row">{t('Person', 'Persona')}<small>{t('Human judgment', 'Criterio humano')}</small></th>
        <td><code>CODEOWNERS</code> {t('requests a Platform review when a workflow changes', 'pide revisión a Plataforma cuando cambia un workflow')}</td>
        <td>{t('Branch protection requires Platform approval to merge', 'La protección de rama exige que Plataforma apruebe la PR')}</td>
      </At>
      <At at={4} as="tr">
        <th scope="row">{t('Fixed rule', 'Regla fija')}<small>{t('Deterministic', 'Determinista')}</small></th>
        <td>{t('Compiler or Roslyn warning', 'Warning de compilador o Roslyn')}</td>
        <td>{t('A Roslyn error fails the local or CI build', 'Un error de Roslyn hace fallar la build local o en CI')}</td>
      </At>
    </tbody>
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
    title: ['Same bend, three ways through', 'La misma curva, tres veces'],
    shot: step => curveShots[step],
    content: t => <>
      <At at={0} until={1} className="caption amber"><p>{t('Driving without guardrails', 'Sin guardarraíles')}</p></At>
      <At at={1} until={2} className="caption road-label soft"><p>{t('Signage', 'Señalización')}</p></At>
      <At at={2} className="caption road-label hard"><p>{t('Protection', 'Protecciones')}</p></At>
    </>,
  },
  {
    id: 'definition', act: 1, kind: 'slide', layout: 'center', steps: 0,
    title: ['What are guardrails?', '¿Qué son los guardarraíles?'],
    content: t => <div className="statement roundtable-statement">
      <p className="eyebrow">{t('What are guardrails?', '¿Qué son los guardarraíles?')}</p>
      <h2 className="mid">{t(
        'Guardrails are constraints that keep changes within acceptable boundaries.',
        'Los guardarraíles son restricciones que mantienen los cambios dentro de límites aceptables.',
      )}</h2>
      <p className="lead">{t(
        'They can guide behavior or mechanically block violations.',
        'Pueden orientar el comportamiento o bloquear automáticamente las infracciones.',
      )}</p>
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
