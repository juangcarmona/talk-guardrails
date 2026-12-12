import { useCallback, useEffect, useState } from 'react'
import { useKeys, useLang, usePosition } from './Deck'
import { translator } from './i18n'
import { channel, next, previous, same, toHash, type Message } from './nav'
import { cueSheets, narrativeBlock } from './presenter-script'
import { scenes } from './scenes'
import { paceAt, resetClock, sceneDeadline, TALK_SECONDS, toggleClock, useTalkClock } from './talk-clock'

const SESSION_SECONDS = 45 * 60
const previewKey = 'outrun-presenter-previews'

function clock(seconds: number) {
  const s = Math.floor(Math.abs(seconds))
  return `${seconds < 0 ? '−' : ''}${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

export function Presenter() {
  const { position, go, ref } = usePosition({ broadcast: true, transitions: false })
  const { elapsed, now } = useTalkClock(false)
  const [, setBlackout] = useState(false)
  const [lang, setLang] = useLang()
  const t = translator(lang)
  const [previews, setPreviews] = useState(() => {
    try {
      const saved = sessionStorage.getItem(previewKey)
      if (saved !== null) return saved === 'on'
    } catch { /* Optional preference. */ }
    return window.innerWidth > 800
  })
  function togglePreviews() {
    setPreviews(!previews)
    try { sessionStorage.setItem(previewKey, previews ? 'off' : 'on') } catch { /* Private window. */ }
  }
  const extra = useCallback((action: string) => {
    if (action === 'clock') toggleClock()
    if (action === 'blackout') setBlackout(on => { channel?.postMessage({ type: 'blackout', on: !on } satisfies Message); return !on })
    if (action === 'pause') channel?.postMessage({ type: 'pause' } satisfies Message)
  }, [])
  useKeys(go, ref, extra)

  useEffect(() => {
    const onMessage = (event: MessageEvent<Message>) => {
      if (event.data.type === 'blackout') setBlackout(event.data.on)
    }
    channel?.addEventListener('message', onMessage)
    channel?.postMessage({ type: 'hello' } satisfies Message)
    return () => channel?.removeEventListener('message', onMessage)
  }, [])

  const { index, step } = position
  const scene = scenes[index]
  const title = t(...scene.title)
  useEffect(() => { document.title = `Presenter · ${title}` }, [title])
  const block = narrativeBlock(index, step)
  const sheet = cueSheets[lang][scene.id]
  const current = sheet.steps[step]
  const deadline = sceneDeadline(scene.id)
  const start = index ? sceneDeadline(scenes[index - 1].id) : 0
  const upcoming = next(position)
  const end = same(upcoming, position)
  const inQuestions = elapsed >= TALK_SECONDS
  const limit = inQuestions ? SESSION_SECONDS : TALK_SECONDS
  const previewSrc = location.pathname + '?embed&lang=' + lang
  const actTitle = block.act === 'I' ? t('Understand the problem', 'Entender el problema') : block.act === 'II'
    ? t('Build the protections', 'Construir las protecciones') : t('Understand their limits', 'Comprender sus límites')

  return <main className="presenter" data-previews={previews} onKeyDown={event => {
    if ((event.key === 'Enter' || event.key === ' ') && (event.target as Element).closest('button, summary')) event.stopPropagation()
  }}>
    <header className="p-bar">
      <div className="p-location"><div className="p-kicker">{String(index + 1).padStart(2, '0')}/{scenes.length}　{t('Act', 'Acto')} {block.act} · {actTitle}</div>
        <div className="p-block">{t('Block', 'Bloque')} {block.number} · {block[lang]}</div></div>
      <div className="p-timer" data-pace={paceAt(scene.id, elapsed)}>
        <b>{clock(elapsed)}</b> / {clock(limit)}
        <small>{inQuestions ? t('Q&A', 'Preguntas') : t('Remaining', 'Quedan')} {clock(limit - elapsed)}</small>
      </div>
      <nav aria-label={t('Presenter controls', 'Controles del ponente')}>
        <button onClick={() => go(previous(position))} disabled={index === 0 && step === 0} aria-label={t('Previous step', 'Paso anterior')}>←</button>
        <button onClick={() => go(upcoming)} disabled={end} aria-label={t('Next step', 'Paso siguiente')}>→</button>
        <button onClick={togglePreviews} aria-pressed={previews}>{t('Previews', 'Miniaturas')}</button>
      </nav>
    </header>

    <div className="p-workspace">
      <section className="p-script" aria-label={t('Speaker cues', 'Chuleta del ponente')} data-dense={sheet.steps.length > 6}>
        <div className="p-outline">
          <h1>{title}</h1>
          <div className="p-meta">{t('Scene', 'Escena')} {clock(deadline - start)}　{t('Leave at', 'Salir')} {clock(deadline)}</div>
        </div>

        <div className="p-focus" aria-live="polite">
          {sheet.anchors ? <ul className="p-anchors" aria-label={t('Mental map', 'Mapa mental')}>
            {sheet.anchors.map(anchor => <li key={anchor}>{anchor}</li>)}
          </ul> : <>
            <span className="p-kicker">{step === 0 ? t('Opening', 'Apertura') : t('Click', 'Clic') + ' ' + step + '/' + scene.steps}</span>
            <strong className="p-keyword">{current.label}</strong>
          </>}
          <p className="p-cue">{current.cue}</p>
        </div>

        {scene.steps > 0 && <ol className="p-steps" aria-label={t('Scene steps', 'Pasos de la escena')}>
          {sheet.steps.map(({ label }, i) => <li key={i} data-past={i < step}>
            <button type="button" onClick={() => go({ index, step: i })} aria-current={i === step ? 'step' : undefined}
              aria-label={(i === 0 ? t('Opening', 'Apertura') : t('Click', 'Clic') + ' ' + i) + ' · ' + label}>
              <span className="p-index" aria-hidden="true">{i === 0 ? '○' : i}</span>{label}
            </button>
          </li>)}
        </ol>}
        <p className="p-transition"><span aria-hidden="true">→</span> {sheet.transition}</p>
      </section>
      {previews && <aside className="p-previews" aria-label={t('Slide previews', 'Previsualizaciones')}>
        <figure><figcaption>{t('Current scene', 'Escena actual')}</figcaption><iframe title={t('Current scene', 'Escena actual')} tabIndex={-1} src={previewSrc + toHash(position)} /></figure>
        {!end && <figure><figcaption>{t('Next', 'Siguiente')}</figcaption><iframe title={t('Next', 'Siguiente')} tabIndex={-1} src={previewSrc + toHash(upcoming)} /></figure>}
      </aside>}
    </div>

    <footer><span>← → {t('navigate', 'navegar')}　 M {t('road', 'carretera')}　 B {t('blackout', 'negro')}　 T {t('clock', 'reloj')}</span>
      <time>{new Date(now).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</time>
      <button onClick={() => setLang(lang === 'en' ? 'es' : 'en')}>{lang === 'en' ? 'ES' : 'EN'}</button>
      <button onClick={() => resetClock(index === 0)}>{t('Reset timer', 'Reiniciar reloj')}</button></footer>
  </main>
}
