'use client'
import { useEffect, useRef, useState } from 'react'

const BASE_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'itinerary', label: 'Itinerary' },
  { id: 'details', label: 'Details' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'faq', label: 'FAQ' },
]

// Gallery sits right after the itinerary on wide-layout tours, so the jump nav
// order follows the page instead of the default (gallery after details).
const GALLERY_AFTER_ITINERARY = [
  { id: 'overview', label: 'Overview' },
  { id: 'itinerary', label: 'Itinerary' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'details', label: 'Details' },
  { id: 'faq', label: 'FAQ' },
]

export default function TourJumpNav({ galleryAfterItinerary = false }: { galleryAfterItinerary?: boolean }) {
  const TABS = galleryAfterItinerary ? GALLERY_AFTER_ITINERARY : BASE_TABS
  const [active, setActive] = useState('overview')
  const [pinned, setPinned] = useState(false)
  const navRef = useRef<HTMLDivElement>(null)
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel) return
    const observer = new IntersectionObserver(([e]) => setPinned(!e.isIntersecting), { threshold: 0, rootMargin: '-72px 0px 0px 0px' })
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const sectionIds = TABS.map(t => t.id)
    const observers: IntersectionObserver[] = []
    sectionIds.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) setActive(id)
      }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 })
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const offset = 130
    const top = el.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })
  }

  // Jump straight to the booking block (group dates, private card, or enquiry)
  const scrollToBooking = () => {
    const el = ['dates', 'booking-card', 'enquire'].map(id => document.getElementById(id)).find(Boolean)
    if (!el) return
    const offset = 130
    const top = el.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <>
      <div ref={sentinelRef} style={{ height: 1 }} aria-hidden="true" />
      <div
        id="tour-jumpnav"
        className="tp-jump-nav"
        data-pinned={pinned ? 'true' : 'false'}
        ref={navRef}
        style={{
          position: 'sticky',
          top: 'var(--jump-nav-top, 72px)',
          zIndex: 40,
          background: pinned ? 'rgba(255,255,255,.96)' : 'transparent',
          backdropFilter: pinned ? 'blur(12px)' : 'none',
          borderBottom: pinned ? '1px solid rgba(30,28,25,.08)' : '1px solid transparent',
          transition: 'background .25s, border-color .25s, box-shadow .25s',
          boxShadow: pinned ? '0 4px 18px -8px rgba(30,28,25,.12)' : 'none',
        }}
      >
        {/* dangerouslySetInnerHTML so React doesn't HTML-escape the " in [data-pinned="true"]
            (escaping it causes a server/client hydration mismatch inside <style>). */}
        <style dangerouslySetInnerHTML={{ __html: `
          .jump-scroll::-webkit-scrollbar { display:none }
          @media(max-width:640px){ .jump-inner { padding: 0 16px !important; } }
          .tp-jumpnav-cta:hover { filter: brightness(.93); transform: translateY(-1px); }
          .tp-jumpnav-cta:active { transform: translateY(0); }
          /* CTA appears only once the jump nav sticks to the main navbar */
          .tp-jumpnav-cta { display: none; }
          @media(min-width:768px){
            .tp-jump-nav[data-pinned="true"] .tp-jumpnav-cta { display: inline-flex; animation: jumpCtaIn .25s ease; }
          }
          @keyframes jumpCtaIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }
          @media(prefers-reduced-motion:reduce){ .tp-jumpnav-cta{ transition:none!important; animation:none!important; } }
        ` }} />
        <div className="jump-inner" style={{ maxWidth: 1280, margin: '0 auto', padding: '0 28px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="jump-scroll" style={{ display: 'flex', gap: 4, overflowX: 'auto', scrollbarWidth: 'none', flex: '1 1 auto', minWidth: 0 }}>
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => scrollTo(tab.id)}
                aria-current={active === tab.id ? 'location' : undefined}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  padding: '14px 16px',
                  fontSize: 14, fontWeight: active === tab.id ? 700 : 500,
                  fontFamily: 'var(--font-hanken), sans-serif',
                  color: active === tab.id ? '#C75A37' : '#6F6A60',
                  borderBottom: active === tab.id ? '2px solid #C75A37' : '2px solid transparent',
                  whiteSpace: 'nowrap',
                  transition: 'color .2s, border-color .2s',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <button
            onClick={scrollToBooking}
            className="tp-jumpnav-cta"
            style={{
              flexShrink: 0, alignItems: 'center', gap: 8,
              background: '#9B4E30', color: '#fff', border: 'none', cursor: 'pointer',
              borderRadius: 5, padding: '8px 24px',
              fontFamily: 'var(--font-dm-sans), sans-serif', fontSize: 14, fontWeight: 500, letterSpacing: '.2px',
              transition: 'filter .15s ease, transform .15s ease',
            }}
          >
            <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/></svg>
            Check dates &amp; prices
          </button>
        </div>
      </div>
    </>
  )
}
