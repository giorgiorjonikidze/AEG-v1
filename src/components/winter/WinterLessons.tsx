'use client'
// Winter page: lesson packages + price tables (#act-lessons) and the on-page
// booking request form (#act-book). Request-to-book: the form emails us via
// /api/enquiry; we confirm and send a 30% deposit payment link.

import { useMemo, useRef, useState } from 'react'
import { submitEnquiry } from '@/lib/enquiry'
import {
  PACKAGES, DURATIONS, TIERS, PRIVATE_PRICES, KIDS_GROUP_PRICES, LEVELS, DEPOSIT_RATE,
  lessonPrice, formatGel, type LessonKind, type LessonDuration,
} from '@/data/winter'

const css = `
  .wl-pkgs{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;}
  .wl-pkg{background:#fff;border:1px solid #ECE8DE;border-radius:14px;padding:22px 20px 20px;display:flex;flex-direction:column;gap:10px;box-shadow:0 1px 3px rgba(30,28,25,.05);transition:transform .3s ease,box-shadow .3s ease;}
  .wl-pkg:hover{transform:translateY(-4px);box-shadow:0 18px 40px -18px rgba(30,28,25,.28);}
  .wl-pkg-ico{width:40px;height:40px;border-radius:10px;background:#2E4034;display:flex;align-items:center;justify-content:center;}
  .wl-pkg-eyebrow{font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:#A8A296;font-weight:600;}
  .wl-pkg-name{font-family:var(--font-spectral),serif;font-size:21px;font-weight:500;color:#1E1C19;margin:0;line-height:1.2;}
  .wl-pkg-desc{font-size:14px;line-height:1.55;color:#6b6459;margin:0;}
  .wl-pkg-list{list-style:none;margin:2px 0 0;padding:0;display:flex;flex-direction:column;gap:6px;}
  .wl-pkg-list li{display:flex;gap:8px;font-size:13.5px;color:#4a463f;line-height:1.4;}
  .wl-pkg-foot{margin-top:auto;padding-top:14px;border-top:1px solid #F1EDE3;display:flex;align-items:flex-end;justify-content:space-between;gap:10px;}
  .wl-pkg-price{font-size:12.5px;color:#A8A296;line-height:1.3;}
  .wl-pkg-price strong{display:block;font-family:var(--font-spectral),serif;font-size:20px;color:#1E1C19;font-weight:600;}
  .wl-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;background:#C75A37;color:#fff;border:none;cursor:pointer;padding:10px 14px;border-radius:10px;font-size:13.5px;font-weight:600;font-family:inherit;white-space:nowrap;}
  .wl-btn:hover{background:#B44F2F;}
  .wl-btn:focus-visible,.wl-opt:focus-visible,.wl-input:focus-visible{outline:2.5px solid #C75A37;outline-offset:2px;}

  .wl-tables{display:grid;grid-template-columns:1.6fr 1fr;gap:20px;margin-top:28px;}
  .wl-table-card{min-width:0;background:#FAF8F3;border:1px solid rgba(30,28,25,.08);border-radius:12px;padding:22px 22px 18px;}
  .wl-table-card h3{font-size:15px;font-weight:600;color:#1E1C19;margin:0 0 4px;}
  .wl-table-card p{font-size:13px;color:#7a7469;margin:0 0 14px;line-height:1.5;}
  .wl-table-wrap{overflow-x:auto;}
  .wl-table{width:100%;border-collapse:collapse;font-size:14px;min-width:380px;}
  .wl-table th{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#A8A296;font-weight:600;text-align:right;padding:8px 10px;border-bottom:1px solid rgba(30,28,25,.1);}
  .wl-table th:first-child,.wl-table td:first-child{text-align:left;padding-left:0;}
  .wl-table td{padding:11px 10px;text-align:right;color:#1E1C19;font-weight:600;border-bottom:1px solid rgba(30,28,25,.06);font-variant-numeric:tabular-nums;}
  .wl-table td:first-child{font-weight:500;color:#4a463f;}
  .wl-table tr:last-child td{border-bottom:none;}
  .wl-note{font-size:13px;color:#7a7469;line-height:1.6;margin:16px 0 0;}

  .wl-book{display:grid;grid-template-columns:1fr 340px;gap:28px;align-items:start;}
  .wl-form{background:#fff;border:1px solid rgba(30,28,25,.08);border-radius:18px;box-shadow:0 28px 80px -40px rgba(30,28,25,.34);padding:28px 30px 30px;}
  .wl-step{padding:0 0 22px;margin:0 0 22px;border-bottom:1px solid rgba(30,28,25,.07);}
  .wl-step:last-of-type{border-bottom:none;margin-bottom:0;padding-bottom:0;}
  .wl-step-h{display:flex;align-items:center;gap:10px;font-size:15px;font-weight:600;color:#1E1C19;margin:0 0 14px;}
  .wl-step-n{width:24px;height:24px;border-radius:50%;background:#2E4034;color:#fff;font-size:12px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex:none;}
  .wl-opts{display:grid;gap:10px;}
  .wl-opts-4{grid-template-columns:repeat(4,1fr);}
  .wl-opts-3{grid-template-columns:repeat(3,1fr);}
  .wl-opts-2{grid-template-columns:repeat(2,1fr);}
  .wl-opt{text-align:left;background:#FAF8F3;border:1.5px solid rgba(30,28,25,.1);border-radius:11px;padding:11px 12px;cursor:pointer;font-family:inherit;color:#1E1C19;transition:border-color .15s,background .15s;}
  .wl-opt:hover{border-color:rgba(199,90,55,.5);}
  .wl-opt[aria-pressed="true"]{border-color:#C75A37;background:#FDF3EE;}
  .wl-opt-t{display:block;font-size:14px;font-weight:600;}
  .wl-opt-s{display:block;font-size:12px;color:#7a7469;margin-top:3px;line-height:1.35;}
  .wl-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
  .wl-field{display:flex;flex-direction:column;gap:6px;}
  .wl-label{font-size:12.5px;font-weight:600;color:#4F4A42;}
  .wl-hint{font-size:12px;color:#A8A296;line-height:1.4;}
  .wl-input{width:100%;box-sizing:border-box;border:1.5px solid rgba(30,28,25,.14);border-radius:10px;padding:11px 12px;font-size:14.5px;font-family:inherit;color:#1E1C19;background:#fff;}
  textarea.wl-input{resize:vertical;min-height:84px;}
  .wl-stepper{display:flex;align-items:center;gap:10px;}
  .wl-stepper button{width:40px;height:40px;border-radius:10px;border:1.5px solid rgba(30,28,25,.14);background:#fff;cursor:pointer;font-size:20px;color:#1E1C19;font-family:inherit;}
  .wl-stepper button:disabled{opacity:.35;cursor:not-allowed;}
  .wl-stepper output{min-width:34px;text-align:center;font-size:17px;font-weight:700;}
  .wl-checks{display:flex;flex-wrap:wrap;gap:10px 18px;}
  .wl-check{display:inline-flex;align-items:center;gap:8px;font-size:14px;color:#1E1C19;cursor:pointer;}
  .wl-check input{width:17px;height:17px;accent-color:#C75A37;}
  .wl-err{font-size:12.5px;color:#B4441F;font-weight:500;margin-top:4px;}
  .wl-submit{width:100%;margin-top:22px;padding:15px 18px;font-size:15.5px;border-radius:12px;}
  .wl-submit:disabled{opacity:.6;cursor:wait;}
  .wl-fine{font-size:12px;color:#A8A296;margin:10px 0 0;line-height:1.5;text-align:center;}

  .wl-sum{position:sticky;top:150px;background:#23332A;color:#fff;border-radius:16px;padding:24px 24px 22px;}
  .wl-sum h3{font-family:var(--font-spectral),serif;font-size:20px;font-weight:500;margin:0 0 16px;}
  .wl-sum-row{display:flex;justify-content:space-between;gap:12px;font-size:13.5px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.1);color:rgba(255,255,255,.75);}
  .wl-sum-row span:last-child{color:#fff;font-weight:600;text-align:right;}
  .wl-sum-total{display:flex;justify-content:space-between;align-items:baseline;margin-top:14px;}
  .wl-sum-total span:first-child{font-size:13px;color:rgba(255,255,255,.7);}
  .wl-sum-total strong{font-family:var(--font-spectral),serif;font-size:30px;font-weight:600;}
  .wl-sum-split{margin-top:12px;background:rgba(255,255,255,.07);border-radius:10px;padding:12px 14px;font-size:13px;line-height:1.7;color:rgba(255,255,255,.85);}
  .wl-sum-split b{color:#fff;}
  .wl-sum-note{font-size:12px;color:rgba(255,255,255,.55);line-height:1.5;margin:14px 0 0;}

  .wl-done{background:#fff;border:1px solid rgba(30,28,25,.08);border-radius:18px;padding:40px 32px;text-align:center;}
  .wl-done h3{font-family:var(--font-spectral),serif;font-size:26px;font-weight:500;margin:14px 0 8px;color:#1E1C19;}
  .wl-done p{font-size:15px;color:#6b6459;line-height:1.6;margin:0 auto;max-width:520px;}

  @media(max-width:1100px){.wl-pkgs{grid-template-columns:repeat(2,1fr);}}
  @media(max-width:900px){
    .wl-tables,.wl-book{grid-template-columns:1fr;}
    .wl-sum{position:static;}
    .wl-opts-4{grid-template-columns:repeat(2,1fr);}
  }
  @media(max-width:640px){
    .wl-pkgs{grid-template-columns:1fr;}
    .wl-form{padding:22px 18px 24px;}
    .wl-row,.wl-opts-3{grid-template-columns:1fr;}
  }
`

const ICON: Record<LessonKind, JSX.Element> = {
  ski: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="16" cy="4" r="1.6"/><path d="m3 21 18-7"/><path d="m8 12 3-4 4 3 3-1"/><path d="m11 8-1 6 4 2"/></svg>,
  snowboard: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="14" cy="4" r="1.6"/><path d="M4 19c4 1 12-3 16-6"/><path d="m9 15 2-5 4 1 2-3"/><path d="M11 10 8 8"/></svg>,
  'kids-private': <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="6" r="3"/><path d="M8 21v-5l-2-3 3-3h6l3 3-2 3v5"/></svg>,
  'kids-group': <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="7" r="2.5"/><path d="M3 20v-4l2-4h4l2 4v4"/><path d="M13 20v-4l2-4h4l2 4v4"/></svg>,
}

function Tick() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2E4034" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none', marginTop: 2 }}><path d="M20 6 9 17l-5-5"/></svg>
}

type Mornings = 3 | 4 | 5 | 6
const MORNINGS: Mornings[] = [3, 4, 5, 6]
const TIMES = ['Morning', 'Midday', 'Afternoon', 'Flexible'] as const

function fromPrice(kind: LessonKind): string {
  if (kind === 'kids-group') return `${formatGel(KIDS_GROUP_PRICES[3])} / child`
  return formatGel(PRIVATE_PRICES['2h'][0])
}

function todayIso(): string {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

function prettyDate(iso: string): string {
  if (!iso) return ''
  const d = new Date(iso + 'T12:00:00')
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

export default function WinterLessons() {
  const [kind, setKind] = useState<LessonKind>('ski')
  const [duration, setDuration] = useState<LessonDuration>('2h')
  const [people, setPeople] = useState(1)
  const [mornings, setMornings] = useState<Mornings>(5)
  const [date, setDate] = useState('')
  const [time, setTime] = useState<(typeof TIMES)[number]>('Flexible')
  const [level, setLevel] = useState<string>('first-timer')
  const [meeting, setMeeting] = useState('')
  const [kidsAges, setKidsAges] = useState('')
  const [addOns, setAddOns] = useState({ transfer: false, rental: false, liftPass: false })
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [serverError, setServerError] = useState('')
  const mountedAt = useRef(Date.now())

  const pkg = PACKAGES.find(p => p.kind === kind)!
  const isKids = kind === 'kids-private' || kind === 'kids-group'
  const durations = kind === 'kids-private' ? DURATIONS.filter(d => d.id !== 'full') : DURATIONS
  const maxPeople = pkg.maxPeople
  const total = useMemo(() => lessonPrice(kind, { duration, people, mornings }), [kind, duration, people, mornings])
  const deposit = Math.round(total * DEPOSIT_RATE)
  const durationLabel = kind === 'kids-group'
    ? `${mornings} mornings · 10:00–13:00`
    : DURATIONS.find(d => d.id === duration)!.label

  function chooseKind(k: LessonKind) {
    setKind(k)
    const p = PACKAGES.find(x => x.kind === k)!
    setPeople(n => Math.min(n, p.maxPeople))
    if (k === 'kids-private' && duration === 'full') setDuration('2h')
    if (k === 'kids-group' && level === 'advanced') setLevel('intermediate')
  }

  function bookPackage(k: LessonKind) {
    chooseKind(k)
    const el = document.getElementById('act-book')
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 130, behavior: 'smooth' })
  }

  function validate(): boolean {
    const e: Record<string, string> = {}
    if (!date) e.date = 'Please choose a date.'
    if (!name.trim()) e.name = 'Please tell us your name.'
    if (!email.trim() && !phone.trim()) e.contact = 'Add an email or a WhatsApp / phone number.'
    if (email.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) e.contact = "That email address doesn't look right."
    if (isKids && !kidsAges.trim()) e.kidsAges = "Please add the children's ages."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    setServerError('')
    if (!validate()) return
    setSending(true)
    const addOnList = [
      addOns.transfer && 'Transfer from Tbilisi',
      addOns.rental && 'Equipment rental',
      addOns.liftPass && 'Lift pass',
    ].filter(Boolean).join(', ')
    const levelLabel = LEVELS.find(l => l.id === level)?.label ?? level
    const peopleLabel = kind === 'kids-group' ? `${people} ${people === 1 ? 'child' : 'children'}` : `${people} ${people === 1 ? 'person' : 'people'}`
    const details: Array<[string, string]> = [
      ['Lesson', pkg.name],
      ['Length', durationLabel],
      ['Participants', peopleLabel],
      ['Level', levelLabel],
      [kind === 'kids-group' ? 'Course start' : 'Lesson date', prettyDate(date)],
    ]
    if (kind !== 'kids-group') details.push(['Preferred time', time])
    if (isKids) details.push(["Children's ages", kidsAges.trim()])
    details.push(['Meeting point', meeting.trim() || 'To be agreed'])
    details.push(['Add-ons requested', addOnList || 'None'])
    details.push(['Price (list)', formatGel(total)])
    details.push(['Deposit 30%', formatGel(deposit)])

    const res = await submitEnquiry({
      source: 'tour',
      tourName: `Winter lesson — ${pkg.name}`,
      tourMeta: `${durationLabel} · ${peopleLabel} · ${formatGel(total)}`,
      bookingType: 'private',
      name: name.trim(),
      email: email.trim() || undefined,
      phone: phone.trim() || undefined,
      dates: prettyDate(date),
      travelers: people,
      details,
      message: message.trim() || undefined,
      elapsedMs: Date.now() - mountedAt.current,
    })
    setSending(false)
    if (res.ok) {
      setDone(true)
      document.getElementById('act-book')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      setServerError(res.error || 'Something went wrong. Please try again or message us on WhatsApp.')
    }
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* ── Lessons & prices ── */}
      <section id="act-lessons" className="act-section">
        <p className="act-eyebrow">Lessons & prices</p>
        <h2 className="act-h2">Choose your lesson</h2>
        <p className="act-sub">Private lessons are priced per instructor — one price for your whole group, so sharing makes it cheaper per person.</p>

        <div className="wl-pkgs">
          {PACKAGES.map(p => (
            <article key={p.kind} className="wl-pkg">
              <div className="wl-pkg-ico">{ICON[p.kind]}</div>
              <span className="wl-pkg-eyebrow">{p.eyebrow}</span>
              <h3 className="wl-pkg-name">{p.name}</h3>
              <p className="wl-pkg-desc">{p.description}</p>
              <ul className="wl-pkg-list">
                {p.points.map(pt => <li key={pt}><Tick />{pt}</li>)}
                <li><Tick />{p.ages}</li>
              </ul>
              <div className="wl-pkg-foot">
                <span className="wl-pkg-price">From<strong>{fromPrice(p.kind)}</strong></span>
                <button type="button" className="wl-btn" onClick={() => bookPackage(p.kind)}>Book this</button>
              </div>
            </article>
          ))}
        </div>

        <div className="wl-tables">
          <div className="wl-table-card">
            <h3>Private lessons — ski, snowboard & kids</h3>
            <p>Total price for the lesson, by group size. Everyone in a lesson should be at a similar level.</p>
            <div className="wl-table-wrap">
              <table className="wl-table">
                <thead>
                  <tr><th scope="col">Length</th>{TIERS.map(t => <th key={t.label} scope="col">{t.label}</th>)}</tr>
                </thead>
                <tbody>
                  {DURATIONS.map(d => (
                    <tr key={d.id}>
                      <td>{d.label}</td>
                      {PRIVATE_PRICES[d.id].map((v, i) => <td key={i}>{formatGel(v)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="wl-table-card">
            <h3>Kids ski group (ages 5–12)</h3>
            <p>Price per child. Mornings 10:00–13:00, max 6 children per instructor.</p>
            <div className="wl-table-wrap">
              <table className="wl-table" style={{ minWidth: 0 }}>
                <thead><tr><th scope="col">Course</th><th scope="col">Per child</th></tr></thead>
                <tbody>
                  {MORNINGS.map(m => (
                    <tr key={m}><td>{m} mornings</td><td>{formatGel(KIDS_GROUP_PRICES[m])}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <p className="wl-note">Snowboard lessons take up to 4 people; ski lessons up to 6. Full-day lessons are for adults and children 7+. Lift pass and equipment are not included. Prices in Georgian lari (₾).</p>
      </section>

      {/* ── Booking ── */}
      <section id="act-book" className="act-section">
        <p className="act-eyebrow">Book your lesson</p>
        <h2 className="act-h2">Request your lesson</h2>
        <p className="act-sub">Pick your lesson and date — we confirm your instructor within a few hours and send a secure link for the 30% deposit.</p>

        {done ? (
          <div className="wl-done" role="status">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#2E4034" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/></svg>
            <h3>Request sent — thank you, {name.trim().split(/\s+/)[0]}!</h3>
            <p>We&apos;ve received your request for a <strong>{pkg.name.toLowerCase()}</strong> on {prettyDate(date)}. We&apos;ll confirm your instructor within 3 hours and send a secure payment link for the {formatGel(deposit)} deposit.</p>
          </div>
        ) : (
          <div className="wl-book">
            <form className="wl-form" onSubmit={handleSubmit} noValidate>
              {/* 1 — lesson */}
              <div className="wl-step">
                <h3 className="wl-step-h"><span className="wl-step-n">1</span>Lesson</h3>
                <div className="wl-opts wl-opts-4">
                  {PACKAGES.map(p => (
                    <button key={p.kind} type="button" className="wl-opt" aria-pressed={kind === p.kind} onClick={() => chooseKind(p.kind)}>
                      <span className="wl-opt-t">{p.name.replace(' Lesson', '')}</span>
                      <span className="wl-opt-s">{p.ages}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2 — length & people */}
              <div className="wl-step">
                <h3 className="wl-step-h"><span className="wl-step-n">2</span>{kind === 'kids-group' ? 'Course length & children' : 'Length & group size'}</h3>
                {kind === 'kids-group' ? (
                  <div className="wl-opts wl-opts-4">
                    {MORNINGS.map(m => (
                      <button key={m} type="button" className="wl-opt" aria-pressed={mornings === m} onClick={() => setMornings(m)}>
                        <span className="wl-opt-t">{m} mornings</span>
                        <span className="wl-opt-s">{formatGel(KIDS_GROUP_PRICES[m])} / child</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className={`wl-opts ${durations.length === 3 ? 'wl-opts-3' : 'wl-opts-2'}`}>
                    {durations.map(d => (
                      <button key={d.id} type="button" className="wl-opt" aria-pressed={duration === d.id} onClick={() => setDuration(d.id)}>
                        <span className="wl-opt-t">{d.label}</span>
                        <span className="wl-opt-s">{d.note}</span>
                      </button>
                    ))}
                  </div>
                )}
                <div className="wl-field" style={{ marginTop: 16 }}>
                  <span className="wl-label" id="wl-people-l">{kind === 'kids-group' ? 'Number of children' : 'Number of people'}</span>
                  <div className="wl-stepper" role="group" aria-labelledby="wl-people-l">
                    <button type="button" aria-label="One less" disabled={people <= 1} onClick={() => setPeople(n => Math.max(1, n - 1))}>−</button>
                    <output aria-live="polite">{people}</output>
                    <button type="button" aria-label="One more" disabled={people >= maxPeople} onClick={() => setPeople(n => Math.min(maxPeople, n + 1))}>+</button>
                    <span className="wl-hint">Max {maxPeople}{kind === 'kids-group' ? ' per group' : ' per instructor'}</span>
                  </div>
                  {kind === 'kids-private' && <span className="wl-hint">Children aged 3–4 have one instructor each.</span>}
                  {kind === 'kids-group' && <span className="wl-hint">Groups run with at least 3 children of the same level. If a group doesn&apos;t fill, we offer a private lesson or a full refund.</span>}
                </div>
              </div>

              {/* 3 — when & where */}
              <div className="wl-step">
                <h3 className="wl-step-h"><span className="wl-step-n">3</span>When & where</h3>
                <div className="wl-row">
                  <div className="wl-field">
                    <label className="wl-label" htmlFor="wl-date">{kind === 'kids-group' ? 'Preferred start date' : 'Lesson date'}</label>
                    <input id="wl-date" type="date" className="wl-input" min={todayIso()} value={date} onChange={e => setDate(e.target.value)} aria-invalid={!!errors.date} />
                    {kind === 'kids-group'
                      ? <span className="wl-hint">New groups start every week during the season — we confirm the nearest start.</span>
                      : <span className="wl-hint">Several days? Choose the first and tell us the rest below.</span>}
                    {errors.date && <span className="wl-err">{errors.date}</span>}
                  </div>
                  {kind !== 'kids-group' ? (
                    <div className="wl-field">
                      <label className="wl-label" htmlFor="wl-time">Preferred time</label>
                      <select id="wl-time" className="wl-input" value={time} onChange={e => setTime(e.target.value as typeof time)}>
                        {TIMES.map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                  ) : (
                    <div className="wl-field">
                      <span className="wl-label">Time</span>
                      <div className="wl-input" style={{ background: '#FAF8F3', color: '#4a463f' }}>10:00 – 13:00 daily</div>
                    </div>
                  )}
                </div>
                <div className="wl-field" style={{ marginTop: 14 }}>
                  <label className="wl-label" htmlFor="wl-meet">Where should we meet you?</label>
                  <input id="wl-meet" className="wl-input" placeholder="Your hotel, the gondola base, or anywhere in Gudauri" value={meeting} onChange={e => setMeeting(e.target.value)} />
                </div>
              </div>

              {/* 4 — level */}
              <div className="wl-step">
                <h3 className="wl-step-h"><span className="wl-step-n">4</span>Level</h3>
                <div className="wl-opts wl-opts-4">
                  {LEVELS.filter(l => kind !== 'kids-group' || l.id !== 'advanced').map(l => (
                    <button key={l.id} type="button" className="wl-opt" aria-pressed={level === l.id} onClick={() => setLevel(l.id)}>
                      <span className="wl-opt-t">{l.label}</span>
                      <span className="wl-opt-s">{l.note}</span>
                    </button>
                  ))}
                </div>
                {isKids && (
                  <div className="wl-field" style={{ marginTop: 14 }}>
                    <label className="wl-label" htmlFor="wl-ages">Children&apos;s ages</label>
                    <input id="wl-ages" className="wl-input" placeholder="e.g. 6 and 9" value={kidsAges} onChange={e => setKidsAges(e.target.value)} aria-invalid={!!errors.kidsAges} />
                    {errors.kidsAges && <span className="wl-err">{errors.kidsAges}</span>}
                  </div>
                )}
              </div>

              {/* 5 — extras */}
              <div className="wl-step">
                <h3 className="wl-step-h"><span className="wl-step-n">5</span>Need anything else?</h3>
                <p className="wl-hint" style={{ margin: '-6px 0 12px' }}>Not included in the lesson price — tick what you&apos;d like and we&apos;ll send you a quote.</p>
                <div className="wl-checks">
                  <label className="wl-check"><input type="checkbox" checked={addOns.transfer} onChange={e => setAddOns(a => ({ ...a, transfer: e.target.checked }))} />Transfer from Tbilisi</label>
                  <label className="wl-check"><input type="checkbox" checked={addOns.rental} onChange={e => setAddOns(a => ({ ...a, rental: e.target.checked }))} />Equipment rental</label>
                  <label className="wl-check"><input type="checkbox" checked={addOns.liftPass} onChange={e => setAddOns(a => ({ ...a, liftPass: e.target.checked }))} />Lift pass</label>
                </div>
              </div>

              {/* 6 — contact */}
              <div className="wl-step">
                <h3 className="wl-step-h"><span className="wl-step-n">6</span>Your details</h3>
                <div className="wl-field">
                  <label className="wl-label" htmlFor="wl-name">Full name</label>
                  <input id="wl-name" className="wl-input" autoComplete="name" value={name} onChange={e => setName(e.target.value)} aria-invalid={!!errors.name} />
                  {errors.name && <span className="wl-err">{errors.name}</span>}
                </div>
                <div className="wl-row" style={{ marginTop: 14 }}>
                  <div className="wl-field">
                    <label className="wl-label" htmlFor="wl-email">Email</label>
                    <input id="wl-email" type="email" className="wl-input" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} />
                  </div>
                  <div className="wl-field">
                    <label className="wl-label" htmlFor="wl-phone">WhatsApp / phone</label>
                    <input id="wl-phone" type="tel" className="wl-input" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} />
                  </div>
                </div>
                {errors.contact && <span className="wl-err">{errors.contact}</span>}
                <div className="wl-field" style={{ marginTop: 14 }}>
                  <label className="wl-label" htmlFor="wl-msg">Anything we should know? <span style={{ fontWeight: 400, color: '#A8A296' }}>(optional)</span></label>
                  <textarea id="wl-msg" className="wl-input" placeholder="More days, mixed levels, goals for the lesson…" value={message} onChange={e => setMessage(e.target.value)} />
                </div>
              </div>

              {serverError && <p className="wl-err" role="alert" style={{ marginTop: 16 }}>{serverError}</p>}
              <button type="submit" className="wl-btn wl-submit" disabled={sending} aria-busy={sending}>
                {sending ? 'Sending…' : 'Send booking request'}
              </button>
              <p className="wl-fine">No payment now. We confirm availability first, then send a secure link for the 30% deposit. We&apos;ll only use your details to arrange your lesson.</p>
            </form>

            <aside className="wl-sum" aria-label="Booking summary">
              <h3>Your lesson</h3>
              <div className="wl-sum-row"><span>Lesson</span><span>{pkg.name}</span></div>
              <div className="wl-sum-row"><span>Length</span><span>{durationLabel}</span></div>
              <div className="wl-sum-row"><span>{kind === 'kids-group' ? 'Children' : 'People'}</span><span>{people}</span></div>
              <div className="wl-sum-row"><span>Date</span><span>{date ? prettyDate(date) : '—'}</span></div>
              <div className="wl-sum-total"><span>Total</span><strong>{formatGel(total)}</strong></div>
              {kind !== 'kids-group' && people > 1 && (
                <div style={{ textAlign: 'right', fontSize: 12.5, color: 'rgba(255,255,255,.6)' }}>≈ {formatGel(Math.round(total / people))} per person</div>
              )}
              <div className="wl-sum-split">
                <b>{formatGel(deposit)}</b> deposit (30%) after we confirm<br />
                <b>{formatGel(total - deposit)}</b> paid on the day
              </div>
              <p className="wl-sum-note">Free cancellation more than 72 h before the lesson. Lifts closed by weather? We reschedule or refund.</p>
            </aside>
          </div>
        )}
      </section>
    </>
  )
}
