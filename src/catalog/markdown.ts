import hljs from 'highlight.js/lib/core'
import bash from 'highlight.js/lib/languages/bash'
import csharp from 'highlight.js/lib/languages/csharp'
import ini from 'highlight.js/lib/languages/ini'
import json from 'highlight.js/lib/languages/json'
import markdown from 'highlight.js/lib/languages/markdown'
import xml from 'highlight.js/lib/languages/xml'
import yaml from 'highlight.js/lib/languages/yaml'

// Just enough Markdown for research/guardrails-catalog.md: headings, paragraphs, lists, quotes,
// tables, fenced code and inline code, bold, italics and links. Nothing else is needed there.

for (const [name, lang] of Object.entries({ bash, csharp, ini, json, markdown, xml, yaml })) hljs.registerLanguage(name, lang)

const REPO = 'https://github.com/juangcarmona/talk-guardrails/blob/gpt/guardrails-roundtable-expanded/research/'

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** The id GitHub gives a heading, so links written for the repo work here too. */
export const slug = (text: string) => text.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s/g, '-')

function inline(text: string) {
  const codes: string[] = []
  let html = escape(text).replace(/`([^`]+)`/g, (_, code) => `\u0000${codes.push(code) - 1}\u0000`)
  html = html
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href: string) => {
      const target = href.startsWith('#') || /^https?:/.test(href) ? href : REPO + href
      const external = target.startsWith('#') ? '' : ' target="_blank" rel="noreferrer"'
      return `<a href="${target}"${external}>${label}</a>`
    })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*\w])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
  return html.replace(/\u0000(\d+)\u0000/g, (_, k) => `<code>${codes[Number(k)]}</code>`)
}

const cells = (row: string) => row.trim().replace(/^\||\|$/g, '').split('|').map(cell => cell.trim())

export type Heading = { level: number; id: string; text: string }

/** The catalogue as HTML, and its headings for the index. */
export function render(source: string): { html: string; headings: Heading[] } {
  const lines = source.replace(/\r/g, '').split('\n')
  const out: string[] = []
  const headings: Heading[] = []
  let k = 0
  while (k < lines.length) {
    const line = lines[k]
    const fence = line.match(/^```(\w*)/)
    if (fence) {
      const code: string[] = []
      for (k++; k < lines.length && !lines[k].startsWith('```'); k++) code.push(lines[k])
      k++
      const lang = fence[1]
      const body = hljs.getLanguage(lang) ? hljs.highlight(code.join('\n'), { language: lang, ignoreIllegals: true }).value : escape(code.join('\n'))
      out.push(`<pre class="code"><code>${body}</code></pre>`)
      continue
    }
    const heading = line.match(/^(#{1,4})\s+(.*)$/)
    if (heading) {
      const level = heading[1].length
      const text = inline(heading[2])
      const id = slug(heading[2])
      headings.push({ level, id, text })
      out.push(`<h${level} id="${id}">${text}</h${level}>`)
      k++
      continue
    }
    if (/^---+$/.test(line.trim())) { out.push('<hr />'); k++; continue }
    if (line.startsWith('|')) {
      const rows: string[] = []
      for (; k < lines.length && lines[k].startsWith('|'); k++) rows.push(lines[k])
      const [head, , ...body] = rows
      out.push(`<div class="table"><table><thead><tr>${cells(head).map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(row => `<tr>${cells(row).map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)
      continue
    }
    if (line.startsWith('>')) {
      const quote: string[] = []
      for (; k < lines.length && lines[k].startsWith('>'); k++) quote.push(lines[k].replace(/^>\s?/, ''))
      out.push(`<blockquote>${quote.map(inline).join('<br />')}</blockquote>`)
      continue
    }
    const item = /^\s*(-|\d+\.)\s+/
    if (item.test(line)) {
      const ordered = /^\s*\d+\./.test(line)
      const items: string[] = []
      for (; k < lines.length && (item.test(lines[k]) || /^\s{2,}\S/.test(lines[k])); k++) {
        if (item.test(lines[k])) items.push(lines[k].replace(item, ''))
        else items[items.length - 1] += ' ' + lines[k].trim()
      }
      const tag = ordered ? 'ol' : 'ul'
      out.push(`<${tag}>${items.map(text => `<li>${inline(text)}</li>`).join('')}</${tag}>`)
      continue
    }
    if (!line.trim()) { k++; continue }
    const para: string[] = [lines[k++]]
    for (; k < lines.length && lines[k].trim() && !/^(#|```|\||>|\s*(-|\d+\.)\s)/.test(lines[k]); k++) para.push(lines[k])
    out.push(`<p>${inline(para.join(' '))}</p>`)
  }
  return { html: out.join('\n'), headings }
}
