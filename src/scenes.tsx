import type { ReactNode } from 'react'
import { Roadmap, roadmapLastStep } from './Roadmap'
import { QrCode } from './QrCode'
import { catalogHref } from './catalog-link'
import { roundtable } from './roundtable'
import type { T } from './i18n'
import type { Cue, End, FormName } from './road/forms'

export type Shot = { form: FormName; traffic?: Cue[]; end?: End }
type Act = 0 | 1 | 2 | 3 | 4 | 5 | 6

export type Scene = {
  id: string
  act: Act
  title: [en: string, es: string]
  chapter?: [en: string, es: string]
  steps: number
  layout: 'left' | 'center' | 'full' | 'cover' | 'caption' | 'event-cover' | 'sponsors'
  kind: 'scene' | 'slide'
  shot?: (step: number) => Shot
  content: (t: T) => ReactNode
}

export const acts: [string, string][] = [
  ['', ''],
  ['The road', 'La carretera'],
  ['Soft guardrails', 'Guardarraíles blandos'],
  ['Hard guardrails', 'Guardarraíles duros'],
  ['Commit and delivery', 'Commit y entrega'],
  ['The agent harness', 'El harness del agente'],
  ['', ''],
]

const EMAIL = 'juan.garciacarmona@plainconcepts.com'

export const scenes: Scene[] = [
  { id: 'event-cover', act: 0, kind: 'slide', title: ['OutRun: guardrails for coding agents', 'OutRun: guardarraíles para agentes de código'], steps: 0, layout: 'event-cover',
    content: t => <div className="event-cover">
      <img className="event-cover-art" src={import.meta.env.BASE_URL + 'netcoreconf-cover.jpg'} alt="" />
      <div className="event-cover-copy">
        <h1>OutRun:{' '}<span>{t('guardrails for coding agents', 'guardarraíles para agentes de código')}</span></h1>
        <p className="event-cover-speakers">Juan G. Carmona · Andoni Santamaria</p>
      </div>
    </div>,
  },
  { id: 'sponsors', act: 0, kind: 'slide', title: ['Sponsors', 'Patrocinadores'], steps: 0, layout: 'sponsors', content: () => <img className="sponsors-art" src={import.meta.env.BASE_URL + 'netcoreconf-sponsors.jpg'} alt="NetCoreConf sponsors: Inkoova, Intelequia, NTT DATA, Tokiota, V-Valley, Axazure by Avvale, Plain Concepts, Lidl SCRM International Hub, and Sessionize." /> },
  { id: 'title', act: 0, kind: 'scene', title: ['OutRun: guardrails for coding agents', 'OutRun: guardarraíles para agentes de código'], steps: 0, layout: 'cover', shot: () => ({ form: 'start', end: 10 }), content: () => null },
  ...roundtable,
  { id: 'roadmap', act: 6, kind: 'slide', title: ['Guardrails for coding agents', 'Guardarraíles para agentes de código'], steps: roadmapLastStep, layout: 'full', shot: () => ({ form: 'mirador' }),
    content: t => <Roadmap t={t} />,
  },
  { id: 'contact', act: 0, kind: 'scene', title: ['Where would you put the next barrier?', '¿Dónde pondrías el próximo guardarraíl?'], steps: 0, layout: 'left', shot: () => ({ form: 'mirador' }),
    content: t => <div className="closing">
      <p className="eyebrow continue">CONTINUE?</p>
      <h2 className="contact-question">{t('Where would you put the next barrier?', '¿Dónde pondrías el próximo guardarraíl?')}</h2>
      <a className="contact-catalog" href={catalogHref(t)}>
        <QrCode value={catalogHref(t)} />
        <span>guardrails.jgcarmona.com/catalog/</span>
      </a>
      <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <p className="links">Juan G. Carmona · Andoni Santamaria</p>
    </div>,
  },
]
