import { StrictMode, useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import source from '../../research/guardrails-catalog.md?raw'
import { render } from './markdown'
import './catalog.css'

// The catalogue page that ships next to the deck (catalogo/). The deck's "many" sheet links each
// group to its family here, and the last sheet has a QR code for it. The content is
// research/guardrails-catalog.md, rendered as it is, so there is one source to keep up to date.

function Catalog() {
  const { html, headings } = useMemo(() => render(source), [])
  const families = useMemo(() => headings.filter(h => h.level === 2 && /^\d+-/.test(h.id)), [headings])
  const [here, setHere] = useState('')

  useEffect(() => {
    // Land on the family the deck linked to, once the page is drawn.
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
    const seen = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setHere(entry.target.id)
    }, { rootMargin: '0px 0px -75% 0px' })
    families.forEach(f => { const el = document.getElementById(f.id); if (el) seen.observe(el) })
    return () => seen.disconnect()
  }, [families])

  return <div className="catalog">
    <nav className="index" aria-label="Families">
      <a className="home" href="../">← OutRun</a>
      <p>Soft &amp; hard guardrails · NetCoreConf Barcelona 2026</p>
      <ol>{families.map(f => <li key={f.id}><a href={`#${f.id}`} aria-current={here === f.id ? 'true' : undefined} dangerouslySetInnerHTML={{ __html: f.text }} /></li>)}</ol>
    </nav>
    <main className="doc" dangerouslySetInnerHTML={{ __html: html }} />
  </div>
}

createRoot(document.getElementById('root')!).render(<StrictMode><Catalog /></StrictMode>)
