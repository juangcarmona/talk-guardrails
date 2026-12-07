import type { ReactNode } from 'react'
import type { T } from './i18n'
import type { Cue, End, FormName } from './road/forms'

/** What a scene shows on the road at one step: the form, the lorries it sends and when it stops. */
export type Shot = {
  form: FormName
  /** The lorries this step sends down the road, timed from when it opens. None if absent. */
  traffic?: Cue[]
  /** When the scene stops and holds its last frame. Absent: it keeps playing. */
  end?: End
}

/** 0 is the title and the goodbye; 1 to 8 are the stages of the drive. */
export type Act = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

export type Scene = {
  id: string
  act: Act
  title: [en: string, es: string]
  steps: number
  layout: 'left' | 'center' | 'full' | 'cover' | 'caption'
  /** A scene plays on the road; a slide holds the road still behind its text. */
  kind: 'scene' | 'slide'
  /** Scenes only: what the road does at each step. */
  shot?: (step: number) => Shot
  content: (t: T) => ReactNode
}
