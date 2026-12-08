import { useCallback, useEffect, useState } from 'react'
import { useKeys, useLang, usePosition } from './Deck'
import { translator } from './i18n'
import { channel, next, toHash, type Message } from './nav'
import { notes, notesEs } from './notes'
import { acts, scenes } from './scenes'

const TALK_SECONDS = 40 * 60
const SESSION_SECONDS = 45 * 60

function clock(seconds: number) {
  const s = Math.max(0, Math.floor(Math.abs(seconds)))
  return `${seconds < 0 ? '−' : ''}${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

/** Speaker view in a second window: notes for the current step, timer, current and next position. */
export function Presenter() {
  const { position, go, ref } = usePosition({ broadcast: true, transitions: false })
  // The timer starts when the presenter window opens, including the title beat.
  // Starting only after leaving the title made the declared opening time invisible.
  const [started, setStarted] = useState<number>(() => Date.now())
  const [now, setNow] = useState(Date.now())
  const [, setBlackout] = useState(false)
  const [lang, setLang] = useLang()
  const t = translator(lang)
  const extra = useCallback((action: string) => {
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
  useEffect(() => { const timer = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(timer) }, [])
  useEffect(() => { document.title = `Presenter · ${t(...scenes[position.index].title)}` }, [position.index, t])

  const scene = scenes[position.index]
  const upcoming = next(position)
  const segments = (lang === 'es' ? notesEs : notes)[scene.id] ?? ['(no notes)']
  const elapsed = (now - started) / 1000
  const inQuestions = elapsed >= TALK_SECONDS
  const remaining = (inQuestions ? SESSION_SECONDS : TALK_SECONDS) - elapsed
  const base = location.pathname

  return <main className="presenter">
    <header>
      <span className="p-scene">{position.index + 1}/{scenes.length} · {t(...(scene.chapter ?? acts[scene.act])) || '—'} · <b>{scene.kind === 'scene' ? '▶ ' : ''}{t(...scene.title)}</b> · <code>{scene.id}</code> · step {position.step}/{scene.steps}</span>
      <span className={`p-timer ${remaining < (inQuestions ? 60 : 300) ? 'warn' : ''}`}>
        {clock(elapsed)} <small>/ 45:00 · {inQuestions ? t('Q&A', 'Preguntas') : t('Talk', 'Charla')} {clock(remaining)}</small>
      </span>
      <span className="p-clock">{new Date(now).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      <button type="button" onClick={() => setLang(lang === 'en' ? 'es' : 'en')}>{lang === 'en' ? 'ES' : 'EN'}</button>
      <button type="button" onClick={() => {
        const resetAt = Date.now()
        setStarted(resetAt)
        setNow(resetAt)
      }}>{t('Reset timer', 'Reiniciar reloj')}</button>
    </header>
    <section className="p-current"><iframe title="Current" src={`${base}?embed&lang=${lang}${toHash(position)}`} /></section>
    <section className="p-next">
      <p>Next: {upcoming === position ? 'end' : `${t(...scenes[upcoming.index].title)}${upcoming.step ? ` · step ${upcoming.step}` : ''}`}</p>
      <iframe title="Next" src={`${base}?embed&lang=${lang}${toHash(upcoming)}`} />
    </section>
    <section className="p-notes">
      {segments.map((text, k) => <p key={k} className={k === position.step ? 'now' : k < position.step ? 'done' : ''}>{text}</p>)}
    </section>
    <footer>→ / PageDown next · ← / PageUp back · B blackout · M start, then pause the road · keys work in either window</footer>
  </main>
}
