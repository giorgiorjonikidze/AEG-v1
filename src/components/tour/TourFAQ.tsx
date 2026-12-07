'use client'
import { Fragment, useRef, useState } from 'react'
import type { TourData } from '@/data/tours'

export type FaqItem = TourData['faq'][number]
type NumberedItem = { item: FaqItem; num: number }
type Group = { section?: string; items: NumberedItem[] }

/** Renders **bold** spans and [internal links](/en/...) inside a line of answer text. */
function renderBold(s: string) {
  return s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(\/[^)\s]*\))/g).map((part, i) => {
    const m = /^\*\*([^*]+)\*\*$/.exec(part)
    if (m) return <strong key={i} style={{ color: '#1E1C19', fontWeight: 700 }}>{m[1]}</strong>
    const l = /^\[([^\]]+)\]\((\/[^)\s]*)\)$/.exec(part)
    if (l) return <a key={i} href={l[2]} style={{ color: '#A9472A', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 2 }}>{l[1]}</a>
    return <Fragment key={i}>{part}</Fragment>
  })
}

/** Splits an answer on blank lines into paragraphs. A paragraph whose every
 *  line starts with "- " renders as a bulleted list. */
function RichAnswer({ text }: { text: string }) {
  const paras = text.split(/\n{2,}/)
  const textStyle = { fontSize: 15, lineHeight: 1.65, color: '#6F6A60', fontFamily: 'var(--font-hanken), sans-serif' }
  return (
    <>
      {paras.map((p, i) => {
        const lines = p.split('\n')
        if (lines.every(l => l.startsWith('- '))) {
          return (
            <ul key={i} style={{ ...textStyle, margin: i === 0 ? 0 : '10px 0 0', paddingLeft: 20, listStyle: 'disc' }}>
              {lines.map((l, k) => <li key={k} style={{ marginTop: k === 0 ? 0 : 4 }}>{renderBold(l.slice(2))}</li>)}
            </ul>
          )
        }
        return (
          <p key={i} style={{ ...textStyle, margin: i === 0 ? 0 : '12px 0 0' }}>
            {renderBold(p)}
          </p>
        )
      })}
    </>
  )
}

/** Group consecutive FAQ items that share the same `section` (undefined groups together). */
function groupFaq(faq: FaqItem[]): Group[] {
  const groups: Group[] = []
  faq.forEach((item, i) => {
    const last = groups[groups.length - 1]
    if (last && last.section === item.section) last.items.push({ item, num: i + 1 })
    else groups.push({ section: item.section, items: [{ item, num: i + 1 }] })
  })
  return groups
}

function FaqRow({ item, num, isOpen, onToggle, last }: { item: FaqItem; num: number; isOpen: boolean; onToggle: () => void; last: boolean }) {
  const bodyRef = useRef<HTMLDivElement>(null)
  return (
    <div style={{ borderBottom: last ? 'none' : '1px solid rgba(30,28,25,.08)' }}>
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        style={{ width: '100%', background: isOpen ? 'rgba(199,90,55,.03)' : '#fff', border: 'none', cursor: 'pointer', padding: '18px 24px', textAlign: 'left' as const, display: 'flex', alignItems: 'center', gap: 16, fontFamily: 'var(--font-hanken), sans-serif', transition: 'background .2s' }}
      >
        <span style={{ flexShrink: 0, fontSize: 13, fontWeight: 700, color: isOpen ? '#C75A37' : '#A8A296', fontFamily: 'var(--font-hanken), sans-serif', minWidth: 20, lineHeight: 1.35, transition: 'color .2s' }}>{num}</span>
        <span style={{ flex: 1, fontSize: 15, fontWeight: 600, color: '#1E1C19', lineHeight: 1.35 }}>{item.q}</span>
        <div style={{ flexShrink: 0, width: 26, height: 26, borderRadius: '50%', background: isOpen ? '#C75A37' : 'rgba(30,28,25,.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background .2s' }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={isOpen ? '#fff' : '#6F6A60'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            style={{ transform: isOpen ? 'rotate(45deg)' : 'none', transition: 'transform .25s ease' }}>
            <path d="M12 5v14M5 12h14" />
          </svg>
        </div>
      </button>
      <div className="faq-body" style={{ maxHeight: isOpen ? (bodyRef.current?.scrollHeight ?? 3000) : 0, opacity: isOpen ? 1 : 0, background: '#fff' }}>
        <div ref={bodyRef} style={{ padding: '2px 24px 22px 60px' }}>
          <RichAnswer text={item.a} />
        </div>
      </div>
    </div>
  )
}

/** Pass a `tour` (tour pages) or a bare `faq` list (activity pages). `bare` drops the
 *  section wrapper + heading so the caller can supply its own. */
export default function TourFAQ({ tour, faq, bare = false }: { tour?: TourData; faq?: FaqItem[]; bare?: boolean }) {
  const groups = groupFaq(faq ?? tour?.faq ?? [])
  const hasSections = groups.some(g => g.section)
  // Which question accordion is open (global index), and which sections are expanded.
  const [open, setOpen] = useState<number | null>(0)
  const [openSections, setOpenSections] = useState<Record<string, boolean>>(
    () => (groups[0]?.section ? { [groups[0].section]: true } : {})
  )
  const toggleSection = (name: string) => setOpenSections(s => ({ ...s, [name]: !s[name] }))

  const renderRows = (items: NumberedItem[]) =>
    items.map(({ item, num }, idx) => (
      <FaqRow
        key={num}
        item={item}
        num={num}
        isOpen={open === num - 1}
        onToggle={() => setOpen(open === num - 1 ? null : num - 1)}
        last={idx === items.length - 1}
      />
    ))

  const Wrap = bare ? 'div' : 'section'
  return (
    <Wrap {...(bare ? {} : { id: 'faq', className: 'tp-faq', style: { padding: '52px 0 0' } })}>
      <style>{`
        .faq-body { overflow:hidden; transition:max-height .35s cubic-bezier(.4,0,.2,1), opacity .25s ease; }
        @media(prefers-reduced-motion:reduce){ .faq-body { transition:none!important; } }
        .faq-sec-btn:hover { background:#F7F1E8 !important; }
      `}</style>

      {!bare && (
        <>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' as const, color: '#C75A37', marginBottom: 10, fontFamily: 'var(--font-hanken), sans-serif' }}>FAQ</div>
        <h2 style={{ fontFamily: 'var(--font-spectral), serif', fontSize: 'clamp(26px,3vw,36px)', fontWeight: 500, color: '#1E1C19', margin: '0 0 24px', lineHeight: 1.15 }}>Common questions</h2>
        </>
      )}

      {hasSections ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {groups.map((g, gi) => {
            if (!g.section) {
              return (
                <div key={gi} style={{ border: '1px solid rgba(30,28,25,.08)', borderRadius: 16, overflow: 'hidden' }}>
                  {renderRows(g.items)}
                </div>
              )
            }
            const isOpen = !!openSections[g.section]
            return (
              <div key={gi} style={{ border: '1px solid rgba(30,28,25,.08)', borderRadius: 16, overflow: 'hidden' }}>
                <button
                  className="faq-sec-btn"
                  onClick={() => toggleSection(g.section!)}
                  aria-expanded={isOpen}
                  style={{ width: '100%', background: isOpen ? '#FBF8F3' : '#fff', border: 'none', cursor: 'pointer', padding: '18px 22px', textAlign: 'left' as const, display: 'flex', alignItems: 'center', gap: 14, fontFamily: 'var(--font-hanken), sans-serif', transition: 'background .2s' }}
                >
                  <span style={{ flex: 1, fontSize: 14, fontWeight: 700, letterSpacing: '.04em', textTransform: 'uppercase' as const, color: '#C75A37' }}>{g.section}</span>
                  <span style={{ flexShrink: 0, fontSize: 12.5, fontWeight: 600, color: '#A8A296' }}>{g.items.length} questions</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6F6A60" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                    style={{ flexShrink: 0, transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform .25s ease' }}>
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                {isOpen && (
                  <div style={{ borderTop: '1px solid rgba(30,28,25,.08)' }}>
                    {renderRows(g.items)}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        <div style={{ border: '1px solid rgba(30,28,25,.08)', borderRadius: 16, overflow: 'hidden' }}>
          {renderRows(groups.flatMap(g => g.items))}
        </div>
      )}
    </Wrap>
  )
}
