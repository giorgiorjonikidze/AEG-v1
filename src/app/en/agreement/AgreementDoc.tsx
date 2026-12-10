'use client'

import { useRef, useState } from 'react'
import type { Block, Section } from '@/data/agreement'

function BlockView({ b }: { b: Block }) {
  if (b.kind === 'p') return <p>{b.bold && <strong>{b.bold} </strong>}{b.text}</p>
  if (b.kind === 'list') {
    const items = b.items.map((it, i) => <li key={i}>{it}</li>)
    return b.ordered ? <ol>{items}</ol> : <ul>{items}</ul>
  }
  return (
    <div className="ag-tw">
      <table className={`ag-table${b.head ? '' : ' ag-kv'}`}>
        {b.head && <thead><tr>{b.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>}
        <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j} data-label={b.head?.[j]}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

type Lang = 'en' | 'ka'
type Version = { heading: string; intro: string; sections: Section[] }

/** The agreement text, switchable between English and Georgian. Only the text changes language. */
export default function AgreementDoc({ en, ka }: { en: Version; ka: Version }) {
  const [lang, setLang] = useState<Lang>('en')
  const ref = useRef<HTMLElement>(null)
  const v = lang === 'en' ? en : ka

  const toggle = () => {
    setLang(l => (l === 'en' ? 'ka' : 'en'))
    requestAnimationFrame(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  return (
    <article ref={ref} className={`ag-doc${lang === 'ka' ? ' ag-ka' : ''}`} lang={lang} aria-labelledby="ag-doc-h">
      <div className="ag-doc-top">
        <h2 id="ag-doc-h" className="ag-step-h"><span>1</span>{v.heading}</h2>
        <button type="button" className="ag-lang-mini" onClick={toggle}>
          {lang === 'en' ? 'Georgian' : 'English'}
        </button>
      </div>
      <p className="ag-intro">{v.intro}</p>
      {v.sections.map(s => (
        <section key={s.n} className="ag-sec" aria-labelledby={`ag-s${s.n}`}>
          <h3 id={`ag-s${s.n}`}><span>{s.n}</span>{s.title}</h3>
          {s.blocks.map((blk, i) => <BlockView key={i} b={blk} />)}
        </section>
      ))}

      <div className="ag-lang">
        <button type="button" className="ag-lang-btn" onClick={toggle} aria-pressed={lang === 'ka'}>
          {lang === 'en' ? 'Read in Georgian' : 'Read in English'}
        </button>
        <p className="ag-lang-note">Under Georgian law, this agreement must also be made in Georgian. The signed PDF includes both the Georgian and the English version.</p>
      </div>
    </article>
  )
}
