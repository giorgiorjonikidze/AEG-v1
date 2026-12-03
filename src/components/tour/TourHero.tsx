'use client'
import Image from 'next/image'
import Link from 'next/link'
import type { TourData } from '@/data/tours'
import { departureFromPrice } from '@/lib/departures'

const tourTypeLabel = (tour: TourData) => (tour.groupDepartures?.length ? (tour.groupOnly ? 'Group tour' : 'Group or private') : 'Private')

const QUICK_FACTS = (tour: TourData) => tour.isDayTour ? [
  { label: 'Tour type', value: tourTypeLabel(tour) },
  { label: 'Duration', value: tour.quickFacts.duration },
  { label: 'Start / End', value: `${tour.quickFacts.start} / ${tour.quickFacts.end}` },
  { label: 'Activity', value: tour.quickFacts.activity },
  { label: 'Difficulty', value: tour.quickFacts.difficulty },
  { label: 'Group size', value: tour.groupSizeLabel ?? `Up to ${tour.maxTravelers ?? 12}` },
] : [
  { label: 'Tour type', value: tourTypeLabel(tour) },
  { label: 'Duration', value: tour.quickFacts.duration },
  { label: 'Start / End', value: `${tour.quickFacts.start} / ${tour.quickFacts.end}` },
  { label: 'Activity', value: tour.quickFacts.activity },
  { label: 'Difficulty', value: tour.quickFacts.difficulty },
  { label: 'Accommodation', value: tour.quickFacts.accommodation },
]

export default function TourHero({ tour, priceStr }: { tour: TourData; priceStr: string }) {
  const hasGroup = !tour.isDayTour && !!tour.groupDepartures?.length
  const groupFrom = departureFromPrice(tour.groupDepartures ?? [])
  // Tiered tours price per person by vehicle occupancy — the hero "from" is the lowest tier.
  const tierFrom = tour.tierPrices?.length ? Math.min(...tour.tierPrices) : null
  const heroPriceStr = tierFrom != null
    ? `${tour.currency}${tierFrom.toLocaleString('en-US')}`
    : hasGroup && groupFrom != null ? `${tour.currency}${groupFrom.toLocaleString('en-US')}` : priceStr
  // Private price hidden and no group price to fall back on → invite an enquiry
  const priceOnRequest = !!tour.privatePriceOnRequest && !hasGroup

  function scrollToDates(e: React.MouseEvent) {
    e.preventDefault()
    document.getElementById('dates')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="tour-hero" className="tp-hero" style={{ position: 'relative', minHeight: 'min(92vh, 780px)', display: 'flex', alignItems: 'flex-end', background: '#1E1C19', overflow: 'hidden' }}>
      {/* dangerouslySetInnerHTML so React never HTML-escapes quotes/apostrophes inside
          the CSS (escaping them causes a server/client hydration mismatch in <style>). */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes heroFade { from { opacity:0; transform:scale(1.03) } to { opacity:1; transform:scale(1) } }
        .tour-hero-img { animation: heroFade 1.2s ease forwards; }
        .tp-hero-cta:hover { filter: brightness(.93); transform: translateY(-1px); }
        .tp-hero-cta:active { transform: translateY(0); }
        @media(max-width:768px){
          .tour-hero-grid { grid-template-columns: 1fr 1fr !important; }
        }
        /* On mobile the sticky bottom bar already shows price + check-dates, so hide
           the hero price pill and CTA here to avoid duplication. */
        @media(max-width:1024px){
          .tp-hero-pricecta { display: none !important; }
        }
        @media(prefers-reduced-motion:reduce){ .tp-hero-cta{transition:none!important;} }
      ` }} />

      {/* Hero image */}
      <div className="tour-hero-img" style={{ position: 'absolute', inset: 0 }}>
        <Image src={tour.heroImage} alt={tour.name} fill priority style={{ objectFit: 'cover', objectPosition: 'center 30%' }} />
      </div>

      {/* Gradient overlays */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(15,12,10,.72) 0%, rgba(15,12,10,.28) 70%, transparent 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,12,10,.88) 0%, rgba(15,12,10,.3) 50%, transparent 100%)' }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 1280, margin: '0 auto', padding: 'clamp(100px,14vw,160px) 28px 52px' }}>
        {/* Heading */}
        <h1 style={{ fontFamily: 'var(--font-spectral), serif', fontSize: 'clamp(36px,5.5vw,72px)', fontWeight: 500, lineHeight: 1.04, letterSpacing: '-.02em', color: '#fff', margin: '0 0 16px', maxWidth: 800 }}>
          {tour.name}
        </h1>

        {/* Credential line (understated) */}
        {tour.heroCredential && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, margin: '0 0 14px', fontSize: 13.5, fontWeight: 600, letterSpacing: '.02em', color: 'rgba(255,255,255,.88)', fontFamily: 'var(--font-hanken), sans-serif' }}>
            <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ color: '#E3B18F', flexShrink: 0 }}><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg>
            {tour.heroCredential}
          </div>
        )}

        {/* Emotional line */}
        <p style={{ fontSize: 'clamp(15px,1.4vw,18px)', lineHeight: 1.55, color: 'rgba(255,255,255,.75)', margin: '0 0 28px', maxWidth: 540, fontFamily: 'var(--font-hanken), sans-serif' }}>
          {tour.emotionalLine}
        </p>

        {/* Price + CTA (hidden on mobile — the sticky bottom bar carries it) */}
        <div className="tp-hero-pricecta" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14, marginBottom: 44 }}>
          <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: 7, background: 'rgba(255,255,255,.1)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,.18)', borderRadius: 12, padding: '10px 18px', fontFamily: 'var(--font-hanken), sans-serif' }}>
            {priceOnRequest ? (
              <span style={{ fontFamily: 'var(--font-spectral), serif', fontSize: 20, fontWeight: 600, color: '#fff', lineHeight: 1 }}>Price on request</span>
            ) : (
              <>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,.6)', letterSpacing: '.1em', textTransform: 'uppercase' }}>From</span>
                <span style={{ fontFamily: 'var(--font-spectral), serif', fontSize: 28, fontWeight: 600, color: '#fff', lineHeight: 1 }}>{heroPriceStr}</span>
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,.6)' }}>/ person</span>
              </>
            )}
          </div>
          {hasGroup && (
            <a href="#dates" onClick={scrollToDates} className="tp-hero-cta"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 9, background: '#C75A37', color: '#fff', textDecoration: 'none', borderRadius: 12, padding: '13px 22px', fontFamily: 'var(--font-hanken), sans-serif', fontSize: 15, fontWeight: 700, boxShadow: '0 10px 24px -12px rgba(199,90,55,.9)', transition: 'transform .15s ease, filter .15s ease' }}>
              <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/></svg>
              Check dates &amp; prices
            </a>
          )}
        </div>

        {/* Quick facts strip */}
        <div className="tour-hero-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(6,auto)', gap: '0 32px', borderTop: '1px solid rgba(255,255,255,.14)', paddingTop: 24 }}>
          {QUICK_FACTS(tour).map(f => (
            <div key={f.label} style={{ fontFamily: 'var(--font-hanken), sans-serif' }}>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,.45)', marginBottom: 4 }}>{f.label}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>{f.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
