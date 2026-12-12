import type { Lang } from './i18n'
import es from '../content/presenter-cues.es.json'
import en from '../content/presenter-cues.en.json'

// The speaker's seven narrative blocks cross the chapter boundaries of the projected deck.
const blocks = [
  { scene: 1, act: 'I', en: 'Speed, autonomy and the crash', es: 'Velocidad, autonomía y accidente' },
  { scene: 5, act: 'I', en: 'Guardrails and context', es: 'Guardarraíles y contexto' },
  { scene: 8, act: 'II', en: 'Guardrails in code', es: 'Guardarraíles en el código' },
  { scene: 17, act: 'II', en: 'Testing the guardrail', es: 'Probar la barrera' },
  { scene: 18, act: 'II', en: 'Guardrails in the workflow', es: 'Guardarraíles en el proceso' },
  { scene: 20, act: 'III', en: 'False greens', es: 'Los falsos verdes' },
  { scene: 21, step: 3, act: 'III', en: 'Human responsibility and the lifecycle', es: 'Responsabilidad y ciclo de vida' },
]

export function narrativeBlock(index: number, step: number) {
  const number = blocks.filter(b => index + 1 > b.scene || (index + 1 === b.scene && step >= (b.step ?? 0))).length
  return { ...blocks[number - 1], number }
}

type CueSheet = {
  anchors?: string[]
  steps: { label: string; cue: string }[]
  transition: string
}

export const cueSheets: Record<Lang, Record<string, CueSheet>> = { es, en }
