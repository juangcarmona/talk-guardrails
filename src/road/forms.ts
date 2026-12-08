// What each scene asks of the road: how strongly each part shows, how much of
// the road the barrier covers, and how fast we drive. Numbers ease between forms.
// The light (sunset → night) is not here: it follows the sheet number.

export type Form = {
  paint: number; dash: number; rail: number; chevron: number
  land: number; sky: number
  /** Oncoming traffic: cars, motorbikes, the odd lorry. */
  head: number
  /** 1 brings the officer with the STOP paddle into the lane and stops the car. */
  stop: number
  /** How much of the road the barrier covers: 0 none, .3 the sharpest curves only, 1 everywhere. */
  coverage: number
  speed: number
  /** 1 tints the painted lines in the soft blue. */
  paintTint: number
  /** 1 turns the road into bare gravel: no asphalt, no paint, nothing at the edge. */
  gravel: number
  /** How clearly our own car shows in front of us: 1 full, lower behind text-heavy sheets. */
  car: number
  /** 1 ends the drive: we pull into a lay-by over the bay and the camera swings round to the side. */
  bay: number
  /** 1 opens the drive: the two of us get into the parked car and the camera swings round behind it. */
  intro: number
  /** Level 1 of hard: a raised concrete kerb along the edge. */
  stones: number
  /** Level 2 of hard: a mountain fence of timber rails on wooden posts. */
  logs: number
  /** 1 clears the oncoming cars: only the scene's own lorry comes down the road. */
  alone: number
}

const base: Form = { paint: 1, dash: 1, rail: 1, chevron: 1, land: 1, sky: 1, head: 1, coverage: .35, speed: 7, paintTint: 0, stop: 0, gravel: 0, car: 1, stones: 0, logs: 0, bay: 0, intro: 0, alone: 0 }

export const FORMS = {
  /** Where the talk starts: a track of loose gravel along the drop. No lines, no signs, no barrier. */
  gravel: { ...base, paint: 0, dash: 0, chevron: 0, coverage: 0, gravel: 1 },
  /** The very start: the same track, nobody coming, and the opening scene. */
  start: { ...base, paint: 0, dash: 0, chevron: 0, coverage: 0, gravel: 1, head: .6, intro: 1, alone: 1, speed: 3.2 },
  /** Title: the pass at sunset, barrier only on the sharpest bends. */
  road: base,
  /** Behind text-heavy sheets: the road dims and slows. */
  dim: { ...base, coverage: .7, paint: .4, dash: .4, rail: .4, chevron: .4, land: .55, head: .4, speed: 5, car: .35 },
  /** Dimmed, with level 1 or level 2 at the edge instead of steel. */
  dimStones: { ...base, coverage: .7, paint: .4, dash: .4, rail: 0, stones: .5, chevron: .4, land: .55, head: .4, speed: 5, car: .35 },
  dimLogs: { ...base, coverage: .7, paint: .4, dash: .4, rail: 0, logs: .5, chevron: .4, land: .55, head: .4, speed: 5, car: .35 },
  /** Soft guardrails: paint and curve signs in blue, no barrier at all. */
  paint: { ...base, coverage: 0, head: .6, paintTint: 1 },
  /** Stage 4, in the car: the same paint, and nobody but the scene's lorry. */
  paintAlone: { ...base, coverage: 0, head: .6, paintTint: 1, alone: 1 },
  /** The black spot before the steel: paint, nobody else, and a steady pace so its signs come up at the same moment every time. */
  blackSpot: { ...base, coverage: 0, head: .6, paintTint: 1, alone: 1, speed: 3.2 },
  bareBend: { ...base, paint: 0, dash: 0, chevron: 0, coverage: 0, gravel: 1, head: .6, alone: 1, speed: 3.2 },
  steelBend: { ...base, coverage: 1.05, paintTint: 1, alone: 1, speed: 3.2 },
  /** Hard, level 1: a raised kerb along the edge. Low, but it throws the wheel back. */
  stones: { ...base, paint: .3, dash: .3, coverage: .7, head: .5, rail: 0, stones: 1 },
  /** The scenes of stage 3: the same protection along the whole edge, and nobody but the lorry. */
  stonesScene: { ...base, paint: .3, dash: .3, coverage: 1.05, head: .5, rail: 0, stones: 1, alone: 1 },
  logsScene: { ...base, paint: .3, dash: .3, coverage: 1.05, head: .5, rail: 0, logs: 1, alone: 1 },
  barrierScene: { ...base, paint: .3, dash: .3, coverage: 1.05, head: .5, alone: 1 },
  /** Hard, level 2: a timber fence, the mountain-road kind. */
  logs: { ...base, paint: .3, dash: .3, coverage: .7, head: .5, rail: 0, logs: 1 },
  /** Hard, level 3: the steel W-beam barrier on every bend that matters; paint fades. */
  barrier: { ...base, paint: .3, dash: .3, coverage: .7, head: .5 },
  /** Stage 4: the agent is stopped. A lay-by appears far ahead with the patrol car and an officer
   *  holding up a STOP paddle; we brake and halt short of him. */
  stop: { ...base, paint: .3, dash: .3, coverage: .7, head: 0, stop: 1 },
  /** Black spot done: steel along the whole ravine. */
  steel: { ...base, coverage: 1.05 },
  /** The same, in the black-spot scene: nobody coming the other way. */
  steelAlone: { ...base, coverage: 1.05, alone: 1 },
  /** Parked at night: no traffic, barrier everywhere, for the closing question. */
  parked: { ...base, coverage: 1.05, head: 0, speed: .8 },
  /** The end of the drive: we pull in at a viewpoint, turn right, and the bay opens under a full moon. */
  mirador: { ...base, coverage: 1.05, head: 0, bay: 1 },
} satisfies Record<string, Form>

export type FormName = keyof typeof FORMS

/**
 * One lorry in a sheet's script. `at`: seconds after the sheet opens when it appears in the distance.
 * `outcome`: `crash` puts us over the edge (it waits for a left-hand bend, where we are on the outside),
 * `hold` is a scare we survive on the lip, `scrape` hits the protection and bounces us back in,
 * `assist` is stage 4: the car starts to drift, a warning lamp lights and the car corrects itself.
 * `bend` targets the same marked curve on the opening approach and on replays; `patience` is how many
 * seconds a crash waits for a left-hand bend before it comes anyway (20 if absent).
 */
export type Cue = { at: number; outcome: 'crash' | 'hold' | 'scrape' | 'assist'; bend?: 'approach' | 'replay'; patience?: number }

/**
 * When a scene stops and holds its last frame: after so many seconds, on GAME OVER (`crash`),
 * once the car has come to rest (`halt`), or a beat after the last lorry has gone past (`pass`).
 * A scene with no end keeps playing.
 */
export type End = number | 'crash' | 'halt' | 'pass'
