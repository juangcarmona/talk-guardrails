import { act1 } from './acts/a1'
import { act2 } from './acts/a2'
import { act3 } from './acts/a3'
import { act4 } from './acts/a4'
import { act5 } from './acts/a5'
import { act6 } from './acts/a6'
import { act7 } from './acts/a7'
import { act8 } from './acts/a8'
import type { Scene } from './sheet'

// The sheet list mirrors content/outline.md. NetCoreConf Barcelona 2026, 45 minutes.
// One mission runs through the whole drive: an agent adds an invoice feature to a .NET
// solution, and each act opens with one way it goes wrong. Code panels say what they are:
// "real output" was run for real from research/snippets/invoices (run.py); "illustrative"
// is a teaching example, not a captured run. The full catalogue of guardrails is in
// research/guardrails-catalog.md.

export type { Act, Scene, Shot } from './sheet'

export const acts: [string, string][] = [
  ['', ''],
  ['Stage 1 · The first crash', 'Stage 1 · La primera salida'],
  ['Stage 2 · Learning to drive', 'Stage 2 · Aprender a conducir'],
  ['Stage 3 · Building the road', 'Stage 3 · Construir la carretera'],
  ['Stage 4 · Testing the road', 'Stage 4 · Probar la carretera'],
  ['Stage 5 · Who has the keys?', 'Stage 5 · ¿Quién tiene las llaves?'],
  ['Stage 6 · Who guards the barriers?', 'Stage 6 · ¿Quién vigila las barreras?'],
  ['Stage 7 · The runaway car', 'Stage 7 · El coche desbocado'],
  ['Stage 8 · The black spot', 'Stage 8 · El punto negro'],
]

export const scenes: Scene[] = [...act1, ...act2, ...act3, ...act4, ...act5, ...act6, ...act7, ...act8]
