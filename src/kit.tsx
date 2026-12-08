import type { ReactNode } from 'react'
import { At } from './components'
import type { T } from './i18n'

// The pieces the sheets are built from. Code panels say what they are: "real output" was
// run for real from research/snippets; "illustrative" is a teaching example, not a captured run.

export const es = (t: T) => t('en', 'es') === 'es'
export const real = (t: T) => ({ text: t('real output', 'salida real'), real: true })
export const illus = (t: T) => ({ text: t('illustrative', 'ilustrativo') })

export function Chips({ items, kind, className = '' }: { items: string[]; kind: 'soft' | 'hard' | 'amber'; className?: string }) {
  return <div className={`chips ${kind} ${className}`}>{items.map(item => <i key={item}>{item}</i>)}</div>
}

/** The arcade lines a scene puts over the road; one per step when it has steps. With `stack`,
 *  all of them on the same step, each one a few seconds after the one before. */
export function Caption({ lines, stack = false }: { lines: [kind: 'none' | 'soft' | 'hard', text: string][]; stack?: boolean }) {
  if (stack) return <>{lines.map(([kind, text], k) => <At key={k} at={0} className={`caption ${kind} ${k ? 'later' : ''}`}><p>{text}</p></At>)}</>
  return <>{lines.map(([kind, text], k) => <At key={k} at={k} until={lines.length > 1 ? k + 1 : undefined} className={`caption ${kind}`}><p>{text}</p></At>)}</>
}

/** Boxes joined by arrows, one per step from `from`. */
export function Flow({ nodes, from = 0, together = false, className = '' }: { nodes: [content: ReactNode, kind?: string][]; from?: number; together?: boolean; className?: string }) {
  return <div className={`flow ${className}`}>{nodes.map(([content, kind], k) => <At key={k} at={together ? from : from + k} className={`node ${kind ?? ''}`}>{content}</At>)}</div>
}

/** One guardrail: English name, Spanish name ('' if the same). */
export type Name = [en: string, es: string]
const name = (t: T, [en, es]: Name) => t(en, es || en)

/** A column of guardrails under a heading. With `href`, the heading opens that family in the catalogue. */
export function Group({ t, title, items, at = 0, kind = 'amber', className = '', note, href }: { t: T; title: Name; items: Name[]; at?: number; kind?: 'soft' | 'hard' | 'amber' | 'ok'; className?: string; note?: Name; href?: string }) {
  return <At at={at} className={`group ${kind} ${className}`}>
    <header>{href ? <a href={href} target="_blank" rel="noreferrer">{name(t, title)} ↗</a> : name(t, title)}</header>
    <ul>{items.map(item => <li key={item[0]}>{name(t, item)}</li>)}</ul>
    {note && <p>{name(t, note)}</p>}
  </At>
}
