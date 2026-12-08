import { practiceScenes } from './practice'
import { At, Plate } from './components'
import type { Scene, Shot } from './scenes'

type Copy = [en: string, es: string]

function slide(id: string, act: Scene['act'], title: Copy, content: Scene['content'], steps = 0, road?: Shot): Scene {
  return {
    id, act, title, steps, kind: 'slide', layout: 'full', shot: road && (() => road),
    content: t => <><h2>{t(...title)}</h2>{content(t)}</>,
  }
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
      <At at={1} until={2} className="caption soft"><p>{t('Paint shows the way. We can cross it.', 'La pintura indica por dónde ir. Podemos cruzarla.')}</p></At>
      <At at={2} className="caption hard"><p>{t('Steel keeps us on the road.', 'El acero nos mantiene en la carretera.')}</p></At>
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
  slide('two-kinds', 1, ['Soft and hard guardrails', 'Guardarraíles blandos y duros'], t => <>
    <div className="roundtable-pair">
      <div className="kind-card soft">
        <Plate kind="soft">{t('Soft', 'Blando')}</Plate>
        <b>{t('Shows the way', 'Indica por dónde ir')}</b>
        <span>{t('The agent can still take a different path.', 'El agente aún puede tomar otro camino.')}</span>
      </div>
      <div className="kind-card hard">
        <Plate kind="hard">{t('Hard', 'Duro')}</Plate>
        <b>{t('Keeps you within bounds', 'Te mantiene dentro del límite')}</b>
        <span>{t('The environment refuses the action or the result.', 'El entorno rechaza la acción o el resultado.')}</span>
      </div>
    </div>
    <At at={1}><p className="roundtable-note">{t(
      'A warning and an error can come from exactly the same rule.',
      'Un aviso y un error pueden salir de exactamente la misma regla.',
    )}</p></At>
  </>, 1),
  slide('axes', 1, ['Who decides and what happens?', 'Quién decide y qué pasa'], t => <>
    <table className="axes-matrix">
      <thead>
        <tr>
          <th scope="col">{t('Evaluation', 'Evaluación')}</th>
          <th scope="col" className="soft">{t('Soft · advises', 'Blando · orienta')}</th>
          <th scope="col" className="hard">{t('Hard · blocks', 'Duro · bloquea')}</th>
        </tr>
      </thead>
      <tbody>
        <At at={1} as="tr">
          <th scope="row">{t('Non-deterministic', 'No determinista')}</th>
          <td>{t('The model suggests a change', 'El modelo sugiere un cambio')}</td>
          <td>{t('The workflow stops if the model asks', 'El workflow se detiene si el modelo lo pide')}</td>
        </At>
        <At at={2} as="tr">
          <th scope="row">{t('Human', 'Humana')}</th>
          <td>{t('A reviewer suggests a change', 'Un revisor sugiere un cambio')}</td>
          <td>{t('Merge requires approval', 'El merge exige aprobación')}</td>
        </At>
        <At at={3} as="tr">
          <th scope="row">{t('Deterministic', 'Determinista')}</th>
          <td>{t('Roslyn warning', 'Aviso de Roslyn')}</td>
          <td>{t('Roslyn error fails a required build', 'Error de Roslyn en un build obligatorio')}</td>
        </At>
      </tbody>
    </table>
    <At at={4}><p className="roundtable-note axes-verdict">{t(
      'How you decide and whether you block are separate choices.',
      'Cómo se decide y si se bloquea son dos decisiones distintas.',
    )}</p></At>
  </>, 4),
  ...practiceScenes,
]
