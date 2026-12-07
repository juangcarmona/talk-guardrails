import type { CSSProperties } from 'react'
import { StepContext } from './components'
import { Field } from './Field'
import { translator, type Lang } from './i18n'
import { MiniMap } from './kit'
import { acts, scenes, type Shot } from './scenes'

/**
 * What the road shows behind a sheet. A scene's own shot at this step; a slide borrows the last
 * frame of the scene before it, so the road stays exactly where that scene left it, and its light.
 */
export function shotFor(index: number, step: number): { shot: Shot; at: number; sheet: string; hold: boolean } {
  const scene = scenes[index]
  if (scene.kind === 'scene' && scene.shot) return { shot: scene.shot(step), at: index, sheet: `${scene.id}/${step}`, hold: false }
  let k = index
  while (k > 0 && !(scenes[k].kind === 'scene' && scenes[k].shot)) k--
  const source = scenes[k]
  return { shot: source.shot?.(source.steps) ?? { form: 'dim' }, at: k, sheet: scene.id, hold: true }
}

// Each act has a kind of road marking for its chapter bar: none, the amber
// attention line, dashed blue paint (soft), red and white barrier (hard).
// Title, first crash, driving, building, testing, keys, guarding, runaway, black spot.
export const actRail = ['none', 'amber', 'soft', 'hard', 'hard', 'amber', 'hard', 'amber', 'amber'] as const
export const actColor = ['var(--paint)', 'var(--amber)', 'var(--soft)', 'var(--hard)', 'var(--hard)', 'var(--amber)', 'var(--hard)', 'var(--amber)', 'var(--amber)']

type Props = { index: number; step: number; lang: Lang; still?: boolean; onLang?: (lang: Lang) => void }

/** One scene at a given step on a fixed 1920×1080 sheet. The light falls from sunset on the first sheet to night on the last. */
export function Stage({ index, step, lang, still = false, onLang }: Props) {
  const scene = scenes[index]
  const t = translator(lang)
  const { shot, at, sheet, hold } = shotFor(index, step)
  return <div className="sheet" data-layout={scene.layout} data-kind={scene.kind} data-act={scene.act} data-rail={actRail[scene.act]} style={{ '--act': actColor[scene.act] } as CSSProperties}>
    <Field form={shot.form} dusk={at / (scenes.length - 1)} still={still} sheet={sheet} traffic={shot.traffic} end={shot.end} hold={hold} />
    {scene.act > 0 && <div className="chapter-bar" aria-hidden="true" />}
    {scene.act > 0 && <p className="chapter-label">{t(...acts[scene.act])}</p>}
    {scene.act > 1 && <MiniMap act={scene.act} />}
    <StepContext.Provider value={step}>
      <article className="scene" key={scene.id} data-scene={scene.id} aria-label={t(...scene.title)}>{scene.content(t)}</article>
    </StepContext.Provider>
    {index === 0 && onLang && <nav className="lang-toggle" aria-label={t('Presentation language', 'Idioma de la presentación')}>
      {(['en', 'es'] as const).map(value => <button key={value} type="button" lang={value} aria-pressed={lang === value} onClick={() => onLang(value)}>{value.toUpperCase()}</button>)}
    </nav>}
    <p className="sheet-block" aria-hidden="true">
      {/* The audience sees only the kilometre post; the id and the clock live in the presenter window. */}
      <span className="pk"><i>PK</i>{String(index + 1).padStart(2, '0')}<small>/{scenes.length}</small></span>
    </p>
  </div>
}
