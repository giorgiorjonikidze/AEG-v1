'use client'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import type { TourData } from '@/data/tours'
import { formatDepartureRange } from '@/lib/departures'

/* ─────────────────────────────────────────────────────────────────────────────
 *  DepartureCalendar — "Upcoming … Departures" section.
 *
 *  Reads each tour's `groupDepartures` (the same data the tour detail pages
 *  use), so schedule edits in src/data/tours.ts show up here automatically.
 *  All dates are handled as date-only 'YYYY-MM-DD' strings / UTC so no
 *  timezone can shift a departure to the neighbouring day.
 *
 *  Desktop: filter + Monday-first month grid + detail card for the picked day.
 *  Mobile (≤640px): the same calendar, with compact cells.
 * ──────────────────────────────────────────────────────────────────────────── */

export interface DepartureCalendarProps {
  /** Tours to show; tours without group departures are ignored. */
  tours: TourData[]
  eyebrow?: string
  heading?: string
  subtitle?: string
  /** Label of the "show everything" filter. */
  allLabel?: string
  /** Optional short filter labels by tour slug (defaults to a shortened tour name). */
  shortNames?: Record<string, string>
  /** Secondary CTA under the calendar. */
  cta?: { heading: string; text: string; label: string; href: string }
  /** Noun used in labels: 'trek' → "View Trek Details", "the trek details". */
  noun?: string
  /** Section id (for the jump nav / anchors). */
  id?: string
}

interface Departure {
  key: string
  slug: string
  tourName: string
  startDate: string
  endDate: string
  days: number
  price: number
  currency: string
  range: string
  /** Colour of this departure's tour (stable per tour). */
  color: string
}

/** One departure as seen from a single calendar day. */
interface DaySlot { dep: Departure; isStart: boolean; isEnd: boolean; dayNo: number }

/** Per-tour colours — green, terracotta, slate blue, ochre — so overlapping
 *  departures of different treks stay distinguishable. */
const TOUR_COLORS = ['#3D7A52', '#C75A37', '#3F6E8C', '#B08A3E', '#7A5C8A']

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const utc = (iso: string) => new Date(iso + 'T00:00:00Z')
const pad = (n: number) => String(n).padStart(2, '0')
const isoOf = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`
const monthKey = (iso: string) => iso.slice(0, 7) // 'YYYY-MM'
// Built by hand (not toLocaleString): Node's ICU and browsers punctuate en-GB
// long dates differently, which breaks hydration.
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const monthLabel = (key: string) => `${MONTHS[Number(key.slice(5, 7)) - 1]} ${key.slice(0, 4)}`
const longDate = (iso: string) => {
  const d = utc(iso)
  return `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`
}
/** Today's date in the visitor's own calendar, as 'YYYY-MM-DD'. */
const localToday = () => {
  const d = new Date()
  return isoOf(d.getFullYear(), d.getMonth(), d.getDate())
}
/** '#RRGGBB' + alpha → 'rgba(r,g,b,a)' */
const rgba = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
}
/** Cell fill: one colour, or a diagonal split when departures overlap. */
const fill = (colors: string[]) =>
  colors.length === 1
    ? colors[0]
    : `linear-gradient(135deg, ${colors.map((c, i) => `${c} ${(i * 100) / colors.length}% ${((i + 1) * 100) / colors.length}%`).join(', ')})`
const defaultShort = (name: string) => name.split(/ — |, /)[0].replace(/ Trek$/, '')

export default function DepartureCalendar({
  tours,
  eyebrow = 'Plan your adventure',
  heading = 'Upcoming Departures',
  subtitle,
  allLabel = 'All group tours',
  shortNames,
  cta,
  noun = 'tour',
  id = 'act-departures',
}: DepartureCalendarProps) {
  const groupTours = useMemo(() => tours.filter(t => t.groupDepartures?.length), [tours])

  const all = useMemo<Departure[]>(() =>
    groupTours
      .flatMap((t, ti) => (t.groupDepartures ?? []).map(d => ({
        key: d.id,
        slug: t.slug,
        tourName: t.name,
        startDate: d.startDate,
        endDate: d.endDate,
        days: Math.round((utc(d.endDate).getTime() - utc(d.startDate).getTime()) / 86400000) + 1,
        price: d.price,
        currency: t.currency,
        range: formatDepartureRange(d),
        color: TOUR_COLORS[ti % TOUR_COLORS.length],
      })))
      .sort((a, b) => a.startDate.localeCompare(b.startDate) || a.tourName.localeCompare(b.tourName)),
  [groupTours])

  // `today` is only known in the browser; until hydration nothing is treated as
  // past, so server and client render the same markup.
  const [today, setToday] = useState<string | null>(null)
  const [filter, setFilter] = useState<string>('all')
  const [month, setMonth] = useState<string>(() => (all[0] ? monthKey(all[0].startDate) : ''))
  const [selected, setSelected] = useState<string | null>(null)

  const upcoming = useMemo(
    () => all.filter(d => (filter === 'all' || d.slug === filter) && (!today || d.startDate >= today)),
    [all, filter, today],
  )


  useEffect(() => { setToday(localToday()) }, [])

  // Open on the month of the next departure whenever the filter (or today) changes.
  useEffect(() => {
    if (upcoming[0]) setMonth(monthKey(upcoming[0].startDate))
    else if (today) setMonth(monthKey(today))
    setSelected(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, today])

  // Every day of every departure (overlapping departures share a day).
  const byDay = useMemo(() => {
    const m = new Map<string, DaySlot[]>()
    for (const dep of upcoming) {
      for (let i = 0; i < dep.days; i++) {
        const day = new Date(utc(dep.startDate).getTime() + i * 86400000).toISOString().slice(0, 10)
        m.set(day, [...(m.get(day) ?? []), { dep, isStart: i === 0, isEnd: i === dep.days - 1, dayNo: i + 1 }])
      }
    }
    return m
  }, [upcoming])

  // Month grid (Monday first)
  const [y, mo] = month ? month.split('-').map(Number) : [2000, 1]
  const daysInMonth = new Date(Date.UTC(y, mo, 0)).getUTCDate()
  const lead = (new Date(Date.UTC(y, mo - 1, 1)).getUTCDay() + 6) % 7
  const cells: (string | null)[] = [
    ...Array<null>(lead).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => isoOf(y, mo - 1, i + 1)),
  ]
  while (cells.length % 7) cells.push(null)
  const monthHasDepartures = cells.some(iso => iso && byDay.has(iso))
  const selectedDeps = selected ? (byDay.get(selected) ?? []).map(x => x.dep) : []
  const selectedKeys = new Set(selectedDeps.map(d => d.key))

  // Only months that contain at least one departure day are navigable —
  // empty months are skipped entirely.
  const months = Array.from(byDay.keys()).map(monthKey).filter((k, i, a) => a.indexOf(k) === i).sort()
  const mi = months.indexOf(month)
  const prevMonth = mi > 0 ? months[mi - 1] : null
  const nextMonth = mi >= 0 && mi < months.length - 1 ? months[mi + 1] : null
  const canPrev = !!prevMonth
  const canNext = !!nextMonth

  const fmtPrice = (d: Departure) => `${d.currency}${d.price.toLocaleString('en-US')}`

  return (
    <section id={id} className="act-section dc">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <p className="act-eyebrow">{eyebrow}</p>
      <h2 className="act-h2">{heading}</h2>
      {subtitle && <p className="act-sub">{subtitle}</p>}

      {/* Filter */}
      <div className="dc-filter" role="group" aria-label={`Filter departures by ${noun}`}>
        {[{ value: 'all', label: allLabel, color: '' }, ...groupTours.map((t, ti) => ({ value: t.slug, label: shortNames?.[t.slug] ?? defaultShort(t.name), color: TOUR_COLORS[ti % TOUR_COLORS.length] }))].map(o => (
          <button
            key={o.value}
            type="button"
            className="dc-chip"
            aria-pressed={filter === o.value}
            onClick={() => setFilter(o.value)}
          >
            {o.color && <span className="dc-chip-dot" style={{ background: o.color }} aria-hidden="true" />}
            {o.label}
          </button>
        ))}
      </div>

      {/* ── Desktop calendar ── */}
      <div className="dc-cal">
        <div className="dc-cal-head">
          <button type="button" className="dc-nav" onClick={() => prevMonth && setMonth(prevMonth)} disabled={!canPrev} aria-label="Previous month">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <h3 className="dc-month" aria-live="polite">{month && monthLabel(month)}</h3>
          <button type="button" className="dc-nav" onClick={() => nextMonth && setMonth(nextMonth)} disabled={!canNext} aria-label="Next month">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>

        <div className="dc-grid" role="table" aria-label={month ? `Departures in ${monthLabel(month)}` : 'Departures'}>
          <div className="dc-row" role="row">
            {WEEKDAYS.map(w => <div key={w} className="dc-wd" role="columnheader">{w}</div>)}
          </div>
          {Array.from({ length: cells.length / 7 }, (_, r) => (
            <div key={r} className="dc-row" role="row">
              {cells.slice(r * 7, r * 7 + 7).map((iso, c) => {
                if (!iso) return <div key={c} className="dc-cell dc-empty" role="cell" />
                const slots = byDay.get(iso)
                const dayNum = Number(iso.slice(8))
                const isPast = !!today && iso < today
                if (!slots) {
                  return (
                    <div key={iso} className={`dc-cell${isPast ? ' dc-past' : ''}${iso === today ? ' dc-today' : ''}`} role="cell">
                      <span className="dc-num">{dayNum}</span>
                    </div>
                  )
                }
                const isSel = selected === iso
                const inSel = !isSel && slots.some(x => selectedKeys.has(x.dep.key))
                const hasStart = slots.some(x => x.isStart)
                const colors = slots.map(x => x.dep.color).filter((c, i, a) => a.indexOf(c) === i)
                const cellStyle = {
                  background: fill(colors.map(c => rgba(c, isSel ? 1 : inSel ? 0.3 : 0.14))),
                  borderColor: colors.length === 1 ? rgba(colors[0], isSel ? 1 : 0.55) : 'rgba(30,28,25,.18)',
                  boxShadow: `0 3px 10px ${rgba(colors[0], isSel ? 0.35 : 0.16)}`,
                }
                return (
                  <div key={iso} className="dc-cell" role="cell">
                    <button
                      type="button"
                      className={`dc-day${hasStart ? ' dc-start' : ''}${isSel ? ' dc-sel' : ''}${inSel ? ' dc-insel' : ''}`}
                      aria-pressed={isSel}
                      aria-label={`${longDate(iso)}: ${slots.map(x => `${x.dep.tourName} — ${x.isStart ? 'departure day' : x.isEnd ? 'last day' : `day ${x.dayNo} of ${x.dep.days}`}`).join('; ')}`}
                      style={cellStyle}
                      onClick={() => setSelected(isSel ? null : iso)}
                    >
                      <span className="dc-num">{dayNum}</span>
                    </button>
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        <div className="dc-foot">
          <div className="dc-legend" aria-hidden="true">
            {groupTours
              .map((t, ti) => ({ t, color: TOUR_COLORS[ti % TOUR_COLORS.length] }))
              .filter(({ t }) => filter === 'all' || t.slug === filter)
              .map(({ t, color }) => (
                <span key={t.slug}><span className="dc-legend-bar" style={{ background: rgba(color, 0.14), borderColor: rgba(color, 0.55) }} /> {shortNames?.[t.slug] ?? defaultShort(t.name)}</span>
              ))}
          </div>
          {!monthHasDepartures && (
            <p className="dc-empty-msg">
              {upcoming.length ? 'No scheduled group departures this month.' : 'No upcoming group departures are scheduled at the moment.'}
            </p>
          )}
          {monthHasDepartures && !selected && <p className="dc-hint">{`Select a highlighted date to see the ${noun} details. Coloured days show each ${noun}'s full dates.`}</p>}
        </div>

        {selectedDeps.length > 0 && (
          <div className="dc-details" aria-live="polite">
            {selectedDeps.map(d => (
              <div key={d.key} className="dc-card" style={{ borderLeftColor: d.color }}>
                <div className="dc-card-main">
                  <h4 className="dc-card-name">{d.tourName}</h4>
                  <dl className="dc-card-meta">
                    <div><dt>Dates</dt><dd>{d.range}</dd></div>
                    <div><dt>Duration</dt><dd>{d.days} days</dd></div>
                    <div><dt>From</dt><dd><strong>{fmtPrice(d)}</strong> per person</dd></div>
                  </dl>
                </div>
                <Link href={`/en/tours/${d.slug}`} className="dc-btn">
                  View {noun.charAt(0).toUpperCase() + noun.slice(1)} Details <Arrow />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {cta && (
        <div className="dc-cta">
          <div>
            <h3>{cta.heading}</h3>
            <p>{cta.text}</p>
          </div>
          <Link href={cta.href} className="dc-cta-btn">{cta.label} <Arrow /></Link>
        </div>
      )}
    </section>
  )
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )
}

const CSS = `
  .dc-filter{display:flex;flex-wrap:wrap;gap:8px;margin:28px 0 20px;}
  .dc-chip{font:inherit;font-size:13.5px;font-weight:500;color:#4a463f;background:#fff;border:1px solid rgba(30,28,25,.14);border-radius:99px;padding:8px 16px;cursor:pointer;transition:background .18s,border-color .18s,color .18s;}
  .dc-chip:hover{border-color:#2E4034;color:#1E1C19;}
  .dc-chip[aria-pressed=true]{background:#2E4034;border-color:#2E4034;color:#fff;}
  .dc-chip:focus-visible,.dc-nav:focus-visible,.dc-day:focus-visible,.dc-btn:focus-visible,.dc-cta-btn:focus-visible{outline:2.5px solid #C75A37;outline-offset:2px;}

  .dc-cal{background:#FAF8F3;border:1px solid rgba(30,28,25,.08);border-radius:10px;padding:24px 28px 26px;max-width:760px;}
  .dc-cal-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;}
  .dc-month{font-family:var(--font-spectral),serif;font-size:22px;font-weight:500;color:#1E1C19;margin:0;}
  .dc-nav{width:38px;height:38px;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;border:1px solid rgba(30,28,25,.14);background:#fff;color:#23332A;cursor:pointer;transition:background .18s,border-color .18s;}
  .dc-nav:hover:not(:disabled){background:#23332A;border-color:#23332A;color:#fff;}
  .dc-nav:disabled{opacity:.35;cursor:default;}

  .dc-row{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;}
  .dc-row+.dc-row{margin-top:6px;}
  .dc-wd{font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#A8A296;text-align:center;padding:4px 0 6px;}
  .dc-cell{height:60px;display:flex;align-items:stretch;justify-content:stretch;}
  .dc-cell>.dc-num{margin:auto;font-size:14px;color:#6b6459;}
  .dc-past>.dc-num{color:#cfcac1;}
  .dc-today>.dc-num{font-weight:600;color:#1E1C19;text-decoration:underline;text-decoration-color:#C75A37;text-underline-offset:4px;}
  .dc-day{flex:1;min-width:0;font:inherit;display:flex;align-items:center;justify-content:center;padding:0;border-radius:10px;border:1px solid transparent;color:#1E1C19;cursor:pointer;transition:background .18s,border-color .18s,box-shadow .18s,transform .18s;}
  .dc-day .dc-num{font-size:14px;font-weight:500;}
  .dc-day.dc-start .dc-num{font-weight:700;}
  .dc-day:hover{transform:translateY(-1px);filter:saturate(1.15);}
  .dc-day.dc-sel{color:#fff;}
  .dc-chip-dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:7px;vertical-align:1px;}
  .dc-chip[aria-pressed=true] .dc-chip-dot{box-shadow:0 0 0 1.5px #fff;}

  .dc-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 24px;margin-top:18px;}
  .dc-legend{display:flex;flex-wrap:wrap;gap:8px 20px;font-size:12.5px;color:#6b6459;}
  .dc-legend>span{display:inline-flex;align-items:center;gap:8px;}
  .dc-legend-bar{width:14px;height:14px;border-radius:4px;border:1px solid;}
  .dc-hint,.dc-empty-msg{font-size:13.5px;color:#7a7469;margin:0;}

  .dc-details{margin-top:20px;display:grid;gap:12px;}
  .dc-card{background:#fff;border:1px solid rgba(30,28,25,.1);border-left:3px solid #2E4034;border-radius:8px;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;gap:16px 28px;flex-wrap:wrap;animation:dc-in .22s ease;}
  @keyframes dc-in{from{opacity:0;transform:translateY(4px);}to{opacity:1;transform:none;}}
  .dc-card-name{font-family:var(--font-spectral),serif;font-size:19px;font-weight:500;color:#1E1C19;margin:0 0 8px;}
  .dc-card-meta{display:flex;flex-wrap:wrap;gap:6px 24px;margin:0;font-size:13.5px;color:#4a463f;}
  .dc-card-meta dt{font-size:10.5px;letter-spacing:1.5px;text-transform:uppercase;color:#A8A296;margin-bottom:2px;}
  .dc-card-meta dd{margin:0;}
  .dc-card-meta strong{color:#1E1C19;font-weight:600;}
  .dc-btn,.dc-cta-btn{display:inline-flex;align-items:center;gap:8px;background:#C75A37;color:#fff;text-decoration:none;padding:12px 20px;border-radius:6px;font-size:14px;font-weight:500;white-space:nowrap;transition:background .18s;}
  .dc-btn:hover{background:#9B4E30;}

  .dc-cta{margin-top:28px;max-width:760px;display:flex;align-items:center;justify-content:space-between;gap:16px 32px;flex-wrap:wrap;padding:22px 0 0;border-top:1px dashed rgba(30,28,25,.14);}
  .dc-cta>div{flex:1 1 320px;}
  .dc-cta h3{font-family:var(--font-spectral),serif;font-size:19px;font-weight:500;color:#1E1C19;margin:0 0 4px;}
  .dc-cta p{font-size:14.5px;line-height:1.6;color:#6b6459;margin:0;}
  .dc-cta-btn{background:transparent;color:#2E4034;border:1px solid #2E4034;}
  .dc-cta-btn:hover{background:#2E4034;color:#fff;}

  @media (max-width:640px){
    .dc-filter{gap:6px;}
    .dc-chip{font-size:13px;padding:7px 13px;}
    .dc-cal{padding:16px 12px 18px;border-radius:10px;}
    .dc-month{font-size:19px;}
    .dc-nav{width:34px;height:34px;}
    .dc-row{gap:4px;}
    .dc-row+.dc-row{margin-top:4px;}
    .dc-wd{font-size:10px;letter-spacing:.5px;}
    .dc-cell{height:42px;}
    .dc-day{border-radius:8px;}
    .dc-day .dc-num,.dc-cell>.dc-num{font-size:13px;}
    .dc-card{padding:16px;gap:14px;}
    .dc-btn{width:100%;justify-content:center;}
  }
  @media (prefers-reduced-motion:reduce){
    .dc-day,.dc-card{transition:none;animation:none;}
    .dc-day:hover{transform:none;}
  }
`
