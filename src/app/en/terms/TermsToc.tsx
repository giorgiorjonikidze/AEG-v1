'use client'

import { useEffect, useState } from 'react'
import { SECTIONS } from './sections'

const TRACKED = ['essentials', 'questions', ...SECTIONS.map(s => s.id)]

/**
 * Table of contents: sticky list on desktop, collapsible <details> on mobile.
 * Works without JavaScript (plain anchor links); JS only adds the
 * active-section highlight.
 */
export default function TermsToc() {
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const els = TRACKED.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    if (!els.length) return
    let frame = 0
    const update = () => {
      frame = 0
      // the last section whose heading has passed the reading line
      const line = 130
      let current = ''
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id
        else break
      }
      setActive(current)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  // keep the highlighted entry visible inside the scrollable desktop list
  useEffect(() => {
    if (!active) return
    const box = document.querySelector<HTMLElement>('.t-toc')
    const a = box?.querySelector<HTMLElement>(`a[href="#${active}"]`)
    if (!box || !a || box.offsetParent === null) return
    const top = a.offsetTop - box.offsetTop
    if (top < box.scrollTop + 24) box.scrollTop = top - 24
    else if (top > box.scrollTop + box.clientHeight - 48) box.scrollTop = top - box.clientHeight + 48
  }, [active])

  const list = (
    <ol className="t-toc-list">
      <li><a href="#essentials" aria-current={active === 'essentials' ? 'true' : undefined}>Booking essentials</a></li>
      <li><a href="#questions" aria-current={active === 'questions' ? 'true' : undefined}>Common booking questions</a></li>
      {SECTIONS.map(s => (
        <li key={s.id}>
          <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
            <span className="t-toc-n">{s.n}</span>{s.label}
          </a>
        </li>
      ))}
    </ol>
  )

  return (
    <>
      <nav className="t-toc" aria-label="Terms and Conditions contents">
        <p className="t-toc-label">Contents</p>
        {list}
      </nav>
      <details className="t-toc-mobile">
        <summary>Contents — 31 sections</summary>
        <nav aria-label="Terms and Conditions contents (mobile)">{list}</nav>
      </details>
    </>
  )
}
