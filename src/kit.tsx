import { useContext, type ReactNode } from 'react'
import { At, StepContext } from './components'
import type { T } from './i18n'

// The pieces every act builds its sheets from. Code panels say what they are: "real output" was
// run for real from research/snippets; "illustrative" is a teaching example, not a captured run.

export const es = (t: T) => t('en', 'es') === 'es'
export const real = (t: T) => ({ text: t('real output', 'salida real'), real: true })
export const illus = (t: T) => ({ text: t('illustrative', 'ilustrativo') })

type Row = [head: ReactNode, body: ReactNode, code?: string]

/** Rows that reveal one per step (or all at once with `all`), with a coloured edge: blue for soft, red for hard. */
export function List({ items, kind, all = false, scale, from = 1 }: { items: Row[]; kind: 'soft' | 'hard'; all?: boolean; scale?: string[]; from?: number }) {
  return <ul className={`signs ${kind}`}>
    {items.map(([head, body, code], k) => <At key={k} at={all ? 0 : k + from} as="div" className={`sign-row ${scale?.[k] ?? ''}`}><b>{head}</b><span>{body}{code && <code className="tag">{code}</code>}</span></At>)}
  </ul>
}

export function Chips({ items, kind, className = '' }: { items: string[]; kind: 'soft' | 'hard' | 'amber'; className?: string }) {
  return <div className={`chips ${kind} ${className}`}>{items.map(item => <i key={item}>{item}</i>)}</div>
}

/** Ten attempts at the same rule-breaking change. The same neutral mark for stopped or followed;
 *  a red one, labelled, where the change got through to production. */
export function Runs({ misses = [], stops = [], label }: { misses?: number[]; stops?: number[]; label?: string }) {
  return <div className="runs">{Array.from({ length: 10 }, (_, k) => misses.includes(k)
    ? <i key={k} className="miss">!{label && <small>{label}</small>}</i>
    : stops.includes(k) ? <i key={k} className="stop">■{label && <small>{label}</small>}</i>
    : <i key={k} className="ok">✓</i>)}</div>
}

/** The arcade lines a scene puts over the road; one per step when it has steps. With `stack`,
 *  all of them on the same step, each one a few seconds after the one before. */
export function Caption({ lines, stack = false }: { lines: [kind: 'none' | 'soft' | 'hard', text: string][]; stack?: boolean }) {
  if (stack) return <>{lines.map(([kind, text], k) => <At key={k} at={0} className={`caption ${kind} ${k ? 'later' : ''}`}><p>{text}</p></At>)}</>
  return <>{lines.map(([kind, text], k) => <At key={k} at={k} until={lines.length > 1 ? k + 1 : undefined} className={`caption ${kind}`}><p>{text}</p></At>)}</>
}

/** An act opens on the road with the failure that brings it, and the answer the road gives. */
export function Failure({ n, t, what, answer, kind = 'hard' }: { n: number; t: T; what: [string, string]; answer: [string, string]; kind?: 'soft' | 'hard' }) {
  return <>
    <At at={0} className="failure"><p><b>{t('Failure', 'Fallo')} {n}</b>{t(...what)}</p></At>
    <At at={0} className={`caption ${kind} later`}><p>{t(...answer)}</p></At>
  </>
}

/** Where a figure comes from: author and year, small, at the foot of the slide. */
export function Cite({ children }: { children: ReactNode }) {
  return <p className="cite">{children}</p>
}

/** Boxes joined by arrows, one per step from `from`. */
export function Flow({ nodes, from = 0, together = false, className = '' }: { nodes: [content: ReactNode, kind?: string][]; from?: number; together?: boolean; className?: string }) {
  return <div className={`flow ${className}`}>{nodes.map(([content, kind], k) => <At key={k} at={together ? from : from + k} className={`node ${kind ?? ''}`}>{content}</At>)}</div>
}

/** A table row that reveals at a step, like At. */
export function Tr({ at, children }: { at: number; children: ReactNode }) {
  const step = useContext(StepContext)
  return <tr className={`rv ${step >= at ? 'on' : ''}`}>{children}</tr>
}

/** An SVG group that reveals at a step, like At. */
export function G({ at, until, children, className = '' }: { at: number; until?: number; children: ReactNode; className?: string }) {
  const step = useContext(StepContext)
  const on = step >= at && (until === undefined || step < until)
  return <g className={`rv ${on ? 'on' : ''} ${className}`}>{children}</g>
}

/** The three lines the talk builds towards. */
export function ThesisLines({ t, from = 0 }: { t: T; from?: number }) {
  return <div className="thesis-lines">
    <At at={from} className="soft-line"><p>{t('Soft guardrails shape agent behavior.', 'Los guardarraíles blandos moldean el comportamiento del agente.')}</p></At>
    <At at={from + 1} className="hard-line"><p>{t('Hard guardrails constrain agent authority.', 'Los duros limitan su autoridad.')}</p></At>
    <At at={from + 2} className="amber-line"><p>{t('Independent verification establishes evidence.', 'La verificación independiente aporta la evidencia.')}</p></At>
  </div>
}

/** One guardrail: English name, Spanish name ('' if the same). */
export type Name = [en: string, es: string]
const name = (t: T, [en, es]: Name) => t(en, es || en)

/** A column of guardrails under a heading: a stop on a line, a lane, a panel. Names to recognise, not to explain one by one. */
export function Group({ t, title, items, at = 0, kind = 'amber', className = '', note }: { t: T; title: Name; items: Name[]; at?: number; kind?: 'soft' | 'hard' | 'amber' | 'ok'; className?: string; note?: Name }) {
  return <At at={at} className={`group ${kind} ${className}`}>
    <header>{name(t, title)}</header>
    <ul>{items.map(item => <li key={item[0]}>{name(t, item)}</li>)}</ul>
    {note && <p>{name(t, note)}</p>}
  </At>
}

// The map of the whole road: seven layers where controls act, and an authority across all of them.
// It opens the drive with the eight failures of the mission on it, sits small in the corner of every
// sheet with the stretch we are on lit, and closes the drive complete.

export type Layer = 'product' | 'context' | 'harness' | 'engineering' | 'verification' | 'delivery' | 'runtime'

export const LAYERS: [Layer, Name, Name][] = [
  ['product', ['Product and intent', 'Producto e intención'], ['requirements, specs, business rules, PDaC, ADRs', 'requisitos, specs, reglas de negocio, PDaC, ADRs']],
  ['context', ['Context', 'Contexto'], ['AGENTS.md, skills, prompts, examples, reference code', 'AGENTS.md, skills, prompts, ejemplos, código de referencia']],
  ['harness', ['Agent harness', 'Harness del agente'], ['identity, permissions, sandbox, hooks, mediation, budgets', 'identidad, permisos, sandbox, hooks, mediación, presupuestos']],
  ['engineering', ['Software engineering', 'Ingeniería de software'], ['types, compiler, analyzers, architecture rules', 'tipos, compilador, analizadores, reglas de arquitectura']],
  ['verification', ['Independent verification', 'Verificación independiente'], ['tests, security scans, AI review, contracts', 'tests, escaneos de seguridad, review con IA, contratos']],
  ['delivery', ['Delivery', 'Entrega'], ['required CI, rulesets, approvals, supply chain, artifacts', 'CI obligatorio, rulesets, aprobaciones, cadena de suministro, artefactos']],
  ['runtime', ['Runtime', 'Runtime'], ['deploy policy, runtime authorisation, monitoring, rollback', 'política de despliegue, autorización, monitorización, rollback']],
]

/** Where each failure of the mission gets caught: a layer, or the authority that spans them all. */
export const FAILURES: [n: number, at: Layer | 'authority', Name][] = [
  [1, 'context', ['misreads the brief', 'no entiende el encargo']],
  [2, 'engineering', ['breaks the architecture', 'rompe la arquitectura']],
  [3, 'verification', ['shows another tenant’s invoice', 'enseña la factura de otro tenant']],
  [4, 'delivery', ['adds a vulnerable package', 'mete un paquete vulnerable']],
  [5, 'harness', ['tries what it mustn’t', 'intenta lo que no debe']],
  [6, 'authority', ['changes its own tests', 'cambia sus propios tests']],
  [7, 'harness', ['can’t fix it, won’t stop', 'no lo arregla y no para']],
  [8, 'runtime', ['ships to production', 'llega a producción']],
]

/** Which stretch of the map each act drives through. */
export const ACT_LAYERS: (Layer | 'authority')[][] = [
  [], [], ['product', 'context'], ['engineering'], ['verification', 'delivery'], ['harness'], ['authority'], ['harness'], ['delivery', 'runtime'],
]

const AUTHORITY: Name[] = [['identity', 'identidad'], ['authority', 'autoridad'], ['evidence', 'evidencia'], ['audit', 'auditoría'], ['policy integrity', 'integridad de la política'], ['human accountability', 'responsabilidad humana']]

/** The full map. `lit`: layers drawn strong (all if absent). `failures`: the step the numbered signs come in, if at all. */
export function DefenceMap({ t, lit, failures, authorityAt = 0 }: { t: T; lit?: (Layer | 'authority')[]; failures?: number; authorityAt?: number }) {
  const on = (layer: Layer | 'authority') => !lit || lit.includes(layer)
  const signs = (layer: Layer | 'authority') => failures === undefined ? null
    : <At at={failures} as="span" className="signs-on">{FAILURES.filter(([, at]) => at === layer).map(([n, , what]) => <span key={n} className="fsign"><i>{n}</i>{name(t, what)}</span>)}</At>
  return <div className="ddmap">
    <div className="ddlayers">
      {LAYERS.map(([id, title, body]) => <div key={id} className={`ddlayer ${on(id) ? 'lit' : ''}`}>
        <b>{name(t, title)}</b><span>{name(t, body)}</span>{signs(id)}
      </div>)}
    </div>
    <At at={authorityAt} className={`ddauth ${on('authority') ? 'lit' : ''}`}>
      <b>{t('Independent authority', 'Autoridad independiente')}</b>
      <ul>{AUTHORITY.map(item => <li key={item[0]}>{name(t, item)}</li>)}</ul>
      {signs('authority')}
    </At>
  </div>
}

/** The same map, small, in the corner of every sheet of the drive: the stretch we are on, lit. */
export function MiniMap({ act }: { act: number }) {
  const lit = ACT_LAYERS[act] ?? []
  return <div className="minimap" aria-hidden="true">
    <div>{LAYERS.map(([id]) => <i key={id} className={lit.includes(id) ? 'lit' : ''} />)}</div>
    <i className={`auth ${lit.includes('authority') ? 'lit' : ''}`} />
  </div>
}
