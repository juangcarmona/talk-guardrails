import { useEffect, useState, useSyncExternalStore } from 'react'
import outline from '../content/outline.md?raw'
import { channel, type Message } from './nav'

export const TALK_SECONDS = 40 * 60

// The map spans two timetable rows. Q&A shares the lookout with the closing minute.
const deadlines = new Map<string, number>()
for (const row of outline.matchAll(/^\| \d+:\d+–(\d+):(\d+) \| `([\w-]+)`/gm)) {
  const end = Number(row[1]) * 60 + Number(row[2])
  if (end <= TALK_SECONDS) deadlines.set(row[3], end)
}

export function sceneDeadline(scene: string) {
  return deadlines.get(scene) ?? TALK_SECONDS
}

export function paceAt(scene: string, elapsed: number) {
  const late = elapsed - sceneDeadline(scene)
  if (elapsed >= TALK_SECONDS || late >= 180) return 'red'
  return late > 60 ? 'amber' : 'neutral'
}

export type ClockState = { started: number | null; visible: boolean }
const key = 'outrun-talk-clock'
function restore(): ClockState {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) ?? 'null')
    if (saved && (saved.started === null || Number.isFinite(saved.started)) && typeof saved.visible === 'boolean') return saved
  } catch { /* Storage is optional in private windows. */ }
  return { started: null, visible: true }
}
let state = restore()
const listeners = new Set<() => void>()
function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}
function update(value: ClockState, announce = true) {
  state = value
  try { sessionStorage.setItem(key, JSON.stringify(value)) } catch { /* Keep the live session running. */ }
  for (const listener of listeners) listener()
  if (announce) channel?.postMessage({ type: 'clock', value } satisfies Message)
}

export function startClock() {
  if (state.started === null) update({ ...state, started: Date.now() })
}
export function resetClock(onCover: boolean) {
  update({ ...state, started: onCover ? null : Date.now() })
}
export function toggleClock() { update({ ...state, visible: !state.visible }) }

export function useTalkClock(audience: boolean) {
  const { started, visible } = useSyncExternalStore(subscribe, () => state)
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const receive = ({ data }: MessageEvent<Message>) => {
      if (data.type === 'clock') update(data.value, false)
      if (data.type === 'hello' && audience) channel?.postMessage({ type: 'clock', value: state } satisfies Message)
    }
    channel?.addEventListener('message', receive)
    return () => channel?.removeEventListener('message', receive)
  }, [audience])
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  return { elapsed: started === null ? 0 : Math.max(0, Math.floor((now - started) / 1000)), visible, now }
}
