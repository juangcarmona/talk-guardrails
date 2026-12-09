import { useContext, useState } from 'react'
import { StepContext } from './components'
import type { T } from './i18n'
import './roadmap.css'

type Place = 'product' | 'backlog' | 'design' | 'development' | 'merge' | 'deploy' | 'operate'
  | 'context' | 'edit' | 'tool' | 'result' | 'commit'
type Stop = [Place, number, number, string, string]

const route: Stop[] = [
  ['product', 119, 493, 'Product', 'Producto'],
  ['backlog', 345, 437, 'Backlog', 'Backlog'],
  ['design', 289, 284, 'Architecture & design', 'Arquitectura y diseño'],
  ['development', 605, 309, 'Development', 'Desarrollo'],
  ['merge', 848, 386, 'PR & integration', 'PR e integración'],
  ['deploy', 822, 187, 'Deployment', 'Despliegue'],
  ['operate', 1042, 102, 'Operations & maintenance', 'Operación y mantenimiento'],
]
const development: Stop[] = [
  ['context', 135, 378, 'Context', 'Contexto'],
  ['edit', 298, 271, 'Development', 'Desarrollo'],
  ['tool', 495, 365, 'Tooling', 'Tooling'],
  ['result', 710, 266, 'Build and test', 'Build and test'],
  ['commit', 900, 372, 'Commits', 'Commits'],
  ['merge', 1090, 266, 'Pull request', 'Pull request'],
]

const road = 'M-30 568 Q45 560 119 493 T295 465 Q331 465 345 437 C406 348 177 377 252 309 Q268 293 289 284 C408 226 467 319 605 309 S740 415 848 386 C1008 345 735 256 822 187 S961 177 1005 137 Q1020 118 1042 102 Q1100 52 1220 53'
const developmentRoad = 'M-25 405 Q25 378 135 378 C202 378 221 271 298 271 S407 365 495 365 S618 266 710 266 S820 372 900 372 S1012 266 1090 266 H1225'
const correction = 'M710 266 C710 176 669 126 592 126 H408 C329 126 298 181 298 271'

function Asphalt({ path }: { path: string }) {
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={path} stroke="#080d1a" strokeWidth="33" />
    <path d={path} stroke="#b28868" strokeWidth="24" />
    <path d={path} stroke="#303442" strokeWidth="19" />
    <path d={path} stroke="#ffda91" strokeWidth="2.6" strokeDasharray="12 12" />
  </g>
}

function MapDrawing({ zoom, marker, t }: { zoom: boolean; marker?: Stop; t: T }) {
  const hill = 'M-168 -12 Q-140 -97 -72 -72 T41 -96 Q117 -115 153 -58 T163 46 Q119 81 53 73 T-58 96 Q-155 91 -168 -12Z'
  return <svg className="course-drawing" viewBox="0 0 1200 600" aria-hidden="true">
    <defs>
      <pattern id="course-grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#7995aa" opacity=".14" /></pattern>
      <linearGradient id="course-land" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#122431" /><stop offset=".62" stopColor="#252936" /><stop offset="1" stopColor="#3c2631" /></linearGradient>
    </defs>
    <rect width="1200" height="600" fill="url(#course-land)" />
    <path d="M0 0H270 Q205 35 196 85 T119 160 Q69 186 78 237 T0 333Z" fill="#103747" stroke="#527b84" strokeWidth="3" />
    {[[64,504],[620,34],[1080,528],[1160,178]].map(([x,y]) => <g key={x} transform={`translate(${x} ${y})`} fill="none" stroke="#a39384" opacity=".25">
      {[.38,.6,.85,1.12,1.4].map(scale => <path key={scale} d={hill} transform={`scale(${scale})`} vectorEffect="non-scaling-stroke" />)}
    </g>)}
    <rect width="1200" height="600" fill="url(#course-grid)" />
    {zoom ? <>
      <Asphalt path={developmentRoad} />
      <g fill="none" stroke="#ffce80" strokeWidth="4" strokeLinecap="round">
        <path d={correction} strokeDasharray="9 9" />
        <path d="M518 117l-15 9 15 9 M289 234l9 15 9-15" />
      </g>
      <text className="course-loop-name" textAnchor="middle" x="504" y="97">{t('If a check fails', 'Si falla un check')}</text>
      <g fill="none" stroke="#ffe0a2" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1138 258l13 8-13 8" />
      </g>
    </> : <Asphalt path={road} />}
    {marker && <g className="course-car" style={{transform: `translate(${marker[1]-30}px,${marker[2]}px)`}}>
      <rect x="-18" y="-10" width="32" height="20" rx="6" fill="#141621" />
      <path d="M-19 -6 Q-21 -9 -12 -9 H8 Q17 -8 19 -3 V4 Q16 10 5 9 H-12 Q-20 9 -19 6Z" fill="#ef4352" stroke="#ffe0bf" strokeWidth="1.5" />
      <path d="M-8 -6 H4 L8 -4 V4 L4 6 H-8Z" fill="#351e37" /><path d="M3 -6 8 -4V4L3 6Z" fill="#87baca" />
      <path d="M16 -6v3m0 6v3" stroke="#fff1bc" strokeWidth="3" />
    </g>}
  </svg>
}

type Signal = ['soft' | 'hard', string]
function signals(place: Place, t: T): Signal[] {
  switch (place) {
    case 'product': return [['soft', t('A skill shows the agent where to read and update the product spec.', 'Una skill indica dónde leer y actualizar la spec de producto.')],
      ['hard', t('If changing scope requires approval, the new spec waits for its owner.', 'Si el alcance cambia y exige aprobación, la spec espera el visto bueno de su responsable.')]]
    case 'backlog': return [['soft', t('The issue template asks how we’ll know the change works.', 'La plantilla de la issue pregunta cómo sabremos que el cambio funciona.')],
      ['hard', t('A workflow can keep an issue out of Ready until it has acceptance criteria.', 'El workflow puede impedir el paso a Ready si faltan criterios de aceptación.')]]
    case 'design': return [['soft', t('The architecture map shows the modules. An ADR explains a decision.', 'El mapa de arquitectura sitúa los módulos. Un ADR explica una decisión.')],
      ['hard', t('A required architecture test blocks a PR that crosses the module boundary.', 'Si la PR cruza el límite entre módulos, el test de arquitectura obligatorio bloquea el merge.')]]
    case 'development': return [['soft', t('Instructions guide each round.', 'Las instrucciones orientan cada ronda.')],
      ['hard', t('Hooks can stop a tool call or a commit.', 'Un hook puede detener una llamada o un commit.')]]
    case 'context': return [['soft', t('What are we changing? The ticket number points to the task. The repo instructions guide the work.', '¿Qué queremos cambiar? El número de ticket sitúa la tarea. Las instrucciones del repo orientan el trabajo.')]]
    case 'edit': return [['soft', t('Skills and task-specific instructions guide architecture, design and coding standards.', 'Las skills y las instrucciones específicas recogen las decisiones de arquitectura, las de diseño y los estándares del equipo.')]]
    case 'tool': return [['hard', t('A hook can block a command. A retry limit stops repeated attempts.', 'Un hook puede bloquear el comando. La política de reintentos limita cuántas veces se puede repetir.')]]
    case 'result': return [['soft', t('A warning tells us what to look at. The build can still pass.', 'Un warning señala qué revisar. La build puede seguir en verde.')],
      ['hard', t('If the build or a test fails, we go back to the code.', 'Si falla la build o un test, volvemos al código.')]]
    case 'commit': return [['hard', t('Here Husky sets up two Git hooks. pre-commit checks formatting and commit-msg checks the message. Either can stop the commit.', 'Aquí usamos Husky. pre-commit comprueba el formato y commit-msg revisa el mensaje. Si uno falla, Git detiene el commit.')]]
    case 'merge': return [['soft', t('CODEOWNERS requests a review of the 403 → 200 change.', 'CODEOWNERS pide revisar el cambio de 403 a 200.')],
      ['hard', t('A failing required CI check or missing owner approval blocks the merge.', 'Si falla un check obligatorio de CI o falta la aprobación exigida, el merge espera.')]]
    case 'deploy': return [['hard', t('Two deployment gates before production. Run the smoke tests in staging, then get approval to deploy.', 'Dos gates antes de producción. Primero, superar los smoke tests en preproducción. Después, conseguir la aprobación para desplegar.')]]
    case 'operate': return [['soft', t('An alert reports rising errors. The incident feeds the backlog.', 'Una alerta avisa de más errores. El incidente vuelve al backlog.')],
      ['hard', t('A configured error threshold can stop a progressive rollout.', 'Un umbral de errores configurado puede frenar el despliegue progresivo.')]]
  }
}

// Opening a PR takes the presenter from the development view back to the full route.
const itinerary = [...route.slice(0, 3), ...development.slice(0, -1), ...route.slice(4)]
export const roadmapLastStep = itinerary.length - 1
const go = (step: number) => { location.hash = step ? `/roadmap/${step}` : '/roadmap' }
export function Roadmap({ t }: { t: T }) {
  const step = useContext(StepContext)
  return <CourseView key={step} step={step} t={t} />
}

function CourseView({ step, t }: { step: number; t: T }) {
  const [retried, setRetried] = useState(false)
  const stop = itinerary[step]
  const active = stop[0]
  const zoom = development.includes(stop)
  const stops = zoom ? development : route
  const nextStop = itinerary[step + 1]
  function choose(id: Place) {
    const target = itinerary.findIndex(([place]) => place === (id === 'development' ? 'context' : id))
    if (target >= 0) go(target)
  }
  return <div className="course" onKeyDown={event => {
    if ((event.key === 'Enter' || event.key === ' ') && (event.target as Element).closest('button,a')) event.stopPropagation()
  }}>
    <header><h2>{t('Guardrails for coding agents', 'Guardarraíles para agentes de código')}</h2></header>
    <div className="course-body">
      <div className="course-chart">
        <div className="course-chart-head"><span>{zoom ? t('Development', 'Desarrollo') : t('Software lifecycle', 'Ciclo de vida del software')}</span>
          {zoom && <button onClick={() => go(0)}>↖ {t('Full route', 'Ver recorrido')}</button>}
        </div>
        <div className="course-plot">
          <MapDrawing zoom={zoom} marker={stop} t={t} />
          {stops.map(([id,x,y,en,es]) => <button key={id} className="course-stop" style={{left:`${x/12}%`,top:`${y/6}%`}}
            onClick={() => choose(id)} aria-pressed={id === active} data-feature={id === 'development' || id === active}>
            <i aria-hidden="true" /><span>{t(en,es)}{id === 'development' && ' ↗'}</span>
            {!(zoom && id === 'merge') && <small className="course-signs" aria-hidden="true">
              {Array.from(new Set(signals(id,t).map(([kind])=>kind))).map(kind => <em className={kind} key={kind} />)}
            </small>}
          </button>)}
        </div>
      </div>
      <aside className="course-detail" aria-live="polite">
        <h3>{t(stop[3],stop[4])}</h3>{retried
          ? <p>{t('Git accepts the revised message and creates the commit. The change is ready for review.', 'Git acepta el mensaje corregido y crea el commit. Ya podemos abrir la PR.')}</p>
          : signals(stop[0],t).map(([kind,copy],i) =>
          <div className={`course-rule ${kind}`} key={i}><b>{kind === 'soft' ? t('Guides', 'Guía') : t('Blocks', 'Bloquea')}</b><p>{copy}</p></div>)}
          {active === 'tool' && <button className="course-action" onClick={()=>choose('result')}>{t('Retry the command', 'Reintentar el comando')} →</button>}
          {active === 'result' && <button className="course-action" onClick={()=>choose('edit')}>↶ {t('Back to the code', 'Volver al código')}</button>}
          {!retried && active === 'commit' && <button className="course-action" onClick={()=>setRetried(true)}>{t('Fix commit message', 'Corregir mensaje')} →</button>}
      </aside>
    </div>
    <footer><div className="course-legend"><span>{t('Guides', 'Guía')}</span><span>{t('Blocks', 'Bloquea')}</span></div>
      <nav aria-label={t('Map navigation', 'Navegación del mapa')}>
        {step > 0 && <button onClick={() => go(step - 1)}>← {t('Back', 'Atrás')}</button>}
        {nextStop ? <button onClick={() => go(step + 1)}>{nextStop[0] === 'context' ? t('Enter development', 'Entrar en Desarrollo') : nextStop[0] === 'merge' ? 'Pull request' : t(nextStop[3],nextStop[4])} →</button> : <button onClick={() => { location.hash = '/contact' }}>{t('To the lookout', 'Ir al mirador')} →</button>}
      </nav>
    </footer>
  </div>
}
