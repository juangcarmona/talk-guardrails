import { talk } from './talk'
import type { Scene } from './sheet'

// The sheet list mirrors content/outline.md. NetCoreConf Barcelona 2026, 45 minutes, fifteen sheets
// in five stages. The full catalogue of guardrails is in research/guardrails-catalog.md.

export type { Act, Scene, Shot } from './sheet'

export const acts: [string, string][] = [
  ['', ''],
  ['Stage 1 · What a guardrail is', 'Stage 1 · Qué es un guardarraíl'],
  ['Stage 2 · Two kinds', 'Stage 2 · Dos tipos'],
  ['Stage 3 · What to do with them', 'Stage 3 · Qué hacer con ellos'],
  ['Stage 4 · How to build them', 'Stage 4 · Cómo construirlos'],
  ['Stage 5 · Many more', 'Stage 5 · Muchos más'],
]

export const scenes: Scene[] = talk
