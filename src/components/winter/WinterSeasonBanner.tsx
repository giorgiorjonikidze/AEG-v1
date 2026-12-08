import Link from 'next/link'
import { SEASON, MIN_PRICE, CURRENCY } from '@/data/winter'
import type { WinterPhase } from '@/lib/winter-booking'

// Slim seasonal strip under the homepage hero. Shown only in the pre-season
// booking window and during the season (see winterPhase()).
export default function WinterSeasonBanner({ phase }: { phase: WinterPhase }) {
  if (!phase) return null
  const status = phase === 'open' ? 'Winter season is open' : `Winter season opens ${SEASON.label.split('–')[0].trim()}`

  return (
    <section aria-label="Winter lessons" className="wsb">
      <Link href="/en/tours/gudauri-ski-snowboard-lessons" className="wsb-inner">
        <span className="wsb-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><line x1="2" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>
        </span>
        <span className="wsb-text">
          <span className="wsb-eyebrow">{status}</span>
          <span className="wsb-title">Ski &amp; snowboard lessons in Gudauri with our own instructors · from {MIN_PRICE} {CURRENCY}</span>
        </span>
        <span className="wsb-cta">
          {phase === 'open' ? 'Book a lesson' : 'Book early'}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </span>
      </Link>
      <style>{`
        .wsb { background: #213A29; color: #fff; font-family: var(--font-hanken), system-ui, sans-serif; }
        .wsb-inner { max-width: 1320px; margin: 0 auto; padding: 18px 28px; display: flex; align-items: center; gap: 18px; color: inherit; text-decoration: none; }
        .wsb-icon { flex: none; width: 44px; height: 44px; border-radius: 50%; background: rgba(255,255,255,.1); display: grid; place-items: center; color: #CFE3F0; }
        .wsb-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
        .wsb-eyebrow { font-size: 12.5px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: #E8A487; }
        .wsb-title { font-size: 17px; line-height: 1.4; color: rgba(255,255,255,.92); }
        .wsb-cta { flex: none; display: inline-flex; align-items: center; gap: 8px; background: #C75A37; color: #fff; font-weight: 600; font-size: 15px; padding: 12px 22px; border-radius: 999px; transition: filter .2s ease, transform .2s ease; }
        .wsb-inner:hover .wsb-cta { filter: brightness(1.08); transform: translateX(2px); }
        .wsb-inner:focus-visible { outline: 2px solid #E8A487; outline-offset: -4px; }
        @media (max-width: 720px) {
          .wsb-inner { flex-wrap: wrap; padding: 18px 20px; gap: 12px 14px; }
          .wsb-icon { width: 38px; height: 38px; }
          .wsb-text { flex: 1 1 calc(100% - 60px); }
          .wsb-title { font-size: 15.5px; }
          .wsb-cta { width: 100%; justify-content: center; }
        }
      `}</style>
    </section>
  )
}
