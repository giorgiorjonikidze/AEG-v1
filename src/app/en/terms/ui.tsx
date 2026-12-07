import type { ReactNode } from 'react'
import { SECTIONS, type SectionId } from './sections'

/** A numbered contractual section with a stable anchor. */
export function Sec({ id, children }: { id: SectionId; children: ReactNode }) {
  const s = SECTIONS.find(x => x.id === id)!
  return (
    <section id={id} className="t-section" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}><span className="t-num">{s.n}</span>{s.label}</h2>
      {children}
    </section>
  )
}

/** Cross-reference to another section, e.g. <X to="payments" /> → "Section 04". */
export function X({ to, children }: { to: SectionId; children?: ReactNode }) {
  const s = SECTIONS.find(x => x.id === to)!
  return <a href={`#${to}`}>{children ?? `Section ${s.n}`}</a>
}
