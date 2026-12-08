import { StrictMode, useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import en from '../../research/guardrails-catalog.md?raw'
import es from '../../research/guardrails-catalog.es.md?raw'
import { render } from './markdown'
import './catalog.css'

// The catalogue page that ships next to the deck (catalogo/). The deck's "many" sheet links each
// group to its family here by number (#5 is family 5), and the last sheet has a QR code for it.
// The content is research/guardrails-catalog.es.md, or the English original with ?lang=en.

type Lang = 'es' | 'en'
const lang: Lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es'
const TEXT = {
  es: { families: 'Familias', sub: 'OutRun: guardarraíles para agentes de código · NetCoreConf Barcelona 2026', other: 'English' },
  en: { families: 'Families', sub: 'OutRun: guardrails for coding agents · NetCoreConf Barcelona 2026', other: 'Español' },
}[lang]

function Catalog() {
  const { html, headings } = useMemo(() => render(lang === 'en' ? en : es), [])
  const families = useMemo(() => headings.filter(h => h.level === 2 && /^\d+-/.test(h.id)), [headings])
  const [here, setHere] = useState('')

  useEffect(() => {
    document.documentElement.lang = lang
    // Land on the family the deck linked to: by number (#5), or by the heading's own id.
    const hash = decodeURIComponent(location.hash.slice(1))
    const id = /^\d+$/.test(hash) ? families.find(f => f.id.startsWith(`${hash}-`))?.id : hash
    if (id && id !== hash) history.replaceState(null, '', `#${id}`)
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }))
    const seen = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setHere(entry.target.id)
    }, { rootMargin: '0px 0px -75% 0px' })
    families.forEach(f => { const el = document.getElementById(f.id); if (el) seen.observe(el) })
    return () => seen.disconnect()
  }, [families])

  // The other language, on the same family if we are on one.
  const number = here.match(/^\d+/)?.[0]
  const switchTo = `?lang=${lang === 'en' ? 'es' : 'en'}${number ? `#${number}` : ''}`

  return <div className="catalog">
    <nav className="index" aria-label={TEXT.families}>
      <div className="top"><a className="home" href="../">← OutRun</a><a className="lang" href={switchTo} hrefLang={lang === 'en' ? 'es' : 'en'}>{TEXT.other}</a></div>
      <p>{TEXT.sub}</p>
      <ol>{families.map(f => <li key={f.id}><a href={`#${f.id}`} aria-current={here === f.id ? 'true' : undefined} dangerouslySetInnerHTML={{ __html: f.text }} /></li>)}</ol>
    </nav>
    <main className="doc" dangerouslySetInnerHTML={{ __html: html }} />
  </div>
}

createRoot(document.getElementById('root')!).render(<StrictMode><Catalog /></StrictMode>)
