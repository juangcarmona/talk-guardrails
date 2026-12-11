import type { CSSProperties } from 'react'
import { StepContext } from './components'
import { paceAt, useTalkClock } from './talk-clock'
import { Field } from './Field'
import { translator, type Lang } from './i18n'
import { acts, scenes, type Shot } from './scenes'

/**
 * A sheet can introduce a new shot. The other slides hold the last shot and keep its light.
 */
export function shotFor(index: number, step: number): { shot: Shot; at: number; sheet: string; hold: boolean } {
  const scene = scenes[index]
  if (scene.shot) return { shot: scene.shot(step), at: index, sheet: scene.kind === 'scene' ? `${scene.id}/${step}` : scene.id, hold: false }
  let k = index
  while (k > 0 && !scenes[k].shot) k--
  const source = scenes[k]
  return { shot: source.shot?.(source.steps) ?? { form: 'dim' }, at: k, sheet: scene.id, hold: true }
}

// Each act has a kind of road marking for its chapter bar: none, the amber
// attention line, dashed blue paint (soft), red and white barrier (hard).
export const actRail = ['none', 'amber', 'soft', 'hard', 'amber', 'hard', 'none'] as const
export const actColor = ['var(--paint)', 'var(--amber)', 'var(--soft)', 'var(--hard)', 'var(--amber)', 'var(--hard)', 'var(--paint)']

type Props = { index: number; step: number; lang: Lang; still?: boolean; onLang?: (lang: Lang) => void }

/** One scene at a given step on a fixed 1920×1080 sheet. The light falls from sunset on the first sheet to night on the last. */
export function Stage({ index, step, lang, still = false, onLang }: Props) {
  const scene = scenes[index]
  const t = translator(lang)
  const showsWarningPolicy = scene.id === 'dotnet-kit' || scene.id === 'sonar-in-build'
  const chapterAct = scene.id === 'evidence' ? [0, 0, 0, 2, 3][step] ?? scene.act
    : scene.id === 'required-check' && step >= 2 ? 3
    : showsWarningPolicy ? [0, 2][step] ?? scene.act : scene.act
  const chapter = t(...(scene.chapter ?? acts[chapterAct]))
  const official = scene.layout === 'event-cover' || scene.layout === 'sponsors'
  const { shot, at, sheet, hold } = shotFor(index, step)
  return <div className="sheet" data-layout={scene.layout} data-kind={scene.kind} data-act={scene.act} data-rail={actRail[chapterAct]} style={{ '--act': actColor[chapterAct] } as CSSProperties}>
    {!official && <Field form={shot.form} dusk={at / (scenes.length - 1)} still={still} sheet={sheet} traffic={shot.traffic} end={shot.end} hold={hold} />}
    {chapter && <div className="chapter-bar" aria-hidden="true" />}
    {chapter && <p className="chapter-label">{chapter}</p>}
    <StepContext.Provider value={step}>
      <article className="scene" key={scene.id} data-scene={scene.id} aria-label={t(...scene.title)}>{scene.content(t)}</article>
    </StepContext.Provider>
    {index === 0 && onLang && <nav className="lang-toggle" aria-label={t('Presentation language', 'Idioma de la presentación')}>
      {(['en', 'es'] as const).map(value => <button key={value} type="button" lang={value} aria-pressed={lang === value} onClick={() => onLang(value)}>{value.toUpperCase()}</button>)}
    </nav>}
    {!still && <PaceClock scene={scene.id} lang={lang} />}
  </div>
}

function PaceClock({ scene, lang }: { scene: string; lang: Lang }) {
  const { elapsed, visible } = useTalkClock(true)
  if (!visible) return null
  const minutes = Math.floor(elapsed / 60)
  return <span className="pace-clock" role="timer" data-pace={paceAt(scene, elapsed)}
    aria-label={translator(lang)(`${minutes} minutes elapsed`, `${minutes} minutos transcurridos`)}>{minutes}</span>
}
