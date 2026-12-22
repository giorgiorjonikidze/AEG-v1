'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { hasCountryCode, PHONE_COUNTRY_CODE_ERROR } from '@/lib/phone'
import { HIKING_LEVELS, UNDER_18_MESSAGE, isAdult, prettyDate, type Booking, type GroupMember } from '@/data/agreement'

type Member = { id: number; name: string; passport: string; contact: string; dob: string }
const MAX_MEMBERS = 30
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

type Fields = {
  name: string; passport: string; dob: string; email: string; phone: string
  emergencyName: string; emergencyPhone: string; health: string; hiking: string; diet: string
}
const EMPTY: Fields = { name: '', passport: '', dob: '', email: '', phone: '', emergencyName: '', emergencyPhone: '', health: '', hiking: '', diet: '' }


// ── Signature pad: pointer events, crisp on retina, exports a trimmed PNG ──
function SignaturePad({ onChange, invalid }: { onChange: (png: string | null) => void; invalid: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)
  const last = useRef<{ x: number; y: number } | null>(null)
  const inked = useRef(0)   // total stroke length, to tell a signature from a tap
  const [empty, setEmpty] = useState(true)

  const setup = useCallback(() => {
    const c = canvasRef.current
    if (!c) return
    const r = c.getBoundingClientRect()
    const dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1))
    c.width = Math.round(r.width * dpr)
    c.height = Math.round(r.height * dpr)
    const ctx = c.getContext('2d')!
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#1E1C19'; ctx.lineWidth = 2.4
    inked.current = 0; setEmpty(true); onChange(null)
  }, [onChange])

  useEffect(() => {
    setup()
    // A resize (e.g. phone rotation) clears the canvas, so reset cleanly.
    let w = window.innerWidth
    const onResize = () => { if (window.innerWidth !== w) { w = window.innerWidth; setup() } }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [setup])

  const pos = (e: React.PointerEvent) => {
    const r = canvasRef.current!.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  const exportPng = () => {
    const c = canvasRef.current!
    const ctx = c.getContext('2d')!
    const { width, height } = c
    const data = ctx.getImageData(0, 0, width, height).data
    let minX = width, minY = height, maxX = -1, maxY = -1
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] > 10) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y }
    }
    if (maxX < 0) return null
    const pad = 12
    minX = Math.max(0, minX - pad); minY = Math.max(0, minY - pad)
    maxX = Math.min(width - 1, maxX + pad); maxY = Math.min(height - 1, maxY + pad)
    const out = document.createElement('canvas')
    const scale = Math.min(1, 900 / (maxX - minX + 1))
    out.width = Math.round((maxX - minX + 1) * scale); out.height = Math.round((maxY - minY + 1) * scale)
    out.getContext('2d')!.drawImage(c, minX, minY, maxX - minX + 1, maxY - minY + 1, 0, 0, out.width, out.height)
    return out.toDataURL('image/png')
  }

  const down = (e: React.PointerEvent) => {
    e.preventDefault()
    canvasRef.current!.setPointerCapture(e.pointerId)
    drawing.current = true
    const p = pos(e); last.current = p
    const ctx = canvasRef.current!.getContext('2d')!
    ctx.beginPath(); ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2); ctx.fillStyle = '#1E1C19'; ctx.fill()
  }
  const move = (e: React.PointerEvent) => {
    if (!drawing.current || !last.current) return
    e.preventDefault()
    const ctx = canvasRef.current!.getContext('2d')!
    const p = pos(e)
    ctx.beginPath(); ctx.moveTo(last.current.x, last.current.y); ctx.lineTo(p.x, p.y); ctx.stroke()
    inked.current += Math.hypot(p.x - last.current.x, p.y - last.current.y)
    last.current = p
  }
  const up = () => {
    if (!drawing.current) return
    drawing.current = false; last.current = null
    if (inked.current > 40) { setEmpty(false); onChange(exportPng()) }
  }

  return (
    <div className={`ag-pad${invalid ? ' is-invalid' : ''}`}>
      <canvas
        ref={canvasRef}
        aria-label="Signature box: draw your signature with your finger or mouse"
        role="img"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up}
      />
      <div className="ag-pad-line" aria-hidden="true"><span>✕</span></div>
      {empty && <p className="ag-pad-hint" aria-hidden="true">Sign here</p>}
      <button type="button" className="ag-pad-clear" onClick={setup} disabled={empty}>Clear</button>
    </div>
  )
}

type Props = { token: string; group?: boolean; payer?: boolean; rows?: number; lead?: Booking['lead']; fixedMembers?: GroupMember[] }

export default function AgreementForm({ token, group = false, payer = false, rows, lead, fixedMembers }: Props) {
  const [f, setF] = useState<Fields>(lead ? { ...EMPTY, name: lead.name, passport: lead.passport, dob: lead.dob, email: lead.email || '', phone: lead.phone || '' } : EMPTY)
  const fixed = group && !!fixedMembers?.length
  const startRows = payer ? Math.min(MAX_MEMBERS, Math.max(1, Math.floor(rows || 1))) : 1
  const nextId = useRef(startRows + 1)
  const [members, setMembers] = useState<Member[]>(() => Array.from({ length: startRows }, (_, i) => ({ id: i + 1, name: '', passport: '', contact: '', dob: '' })))
  const setMember = (id: number, k: 'name' | 'passport' | 'contact' | 'dob', v: string) =>
    setMembers(ms => ms.map(m => (m.id === id ? { ...m, [k]: v } : m)))
  const addMember = () => {
    if (members.length >= MAX_MEMBERS) return
    const id = nextId.current++
    setMembers(ms => [...ms, { id, name: '', passport: '', contact: '', dob: '' }])
    setTimeout(() => document.getElementById(`ag-m${id}-name`)?.focus(), 30)
  }
  const removeMember = (id: number) => setMembers(ms => ms.filter(m => m.id !== id))
  const [agree, setAgree] = useState(false)
  const [signature, setSignature] = useState<string | null>(null)
  const [tried, setTried] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<{ url: string; filename: string; copySent: boolean; email: string } | null>(null)
  const topRef = useRef<HTMLDivElement>(null)

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF(p => ({ ...p, [k]: e.target.value }))
  const onSig = useCallback((png: string | null) => setSignature(png), [])

  const errors: Record<string, string> = {}
  if (f.name.trim().length < 3 || !/\s/.test(f.name.trim())) errors.name = 'Your first and last name, as in your passport.'
  if (!/^[A-Za-z0-9 -]{5,30}$/.test(f.passport.trim())) errors.passport = 'Please check your passport number.'
  if (!f.dob) errors.dob = 'Please add your date of birth.'
  else if (!isAdult(f.dob, new Date().toISOString().slice(0, 10))) errors.dob = UNDER_18_MESSAGE
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) errors.email = 'Please check your email address.'
  if (!hasCountryCode(f.phone)) errors.phone = PHONE_COUNTRY_CODE_ERROR
  if (!payer && !f.emergencyName.trim()) errors.emergencyName = 'Who should we call in an emergency?'
  if (!payer && !hasCountryCode(f.emergencyPhone)) errors.emergencyPhone = PHONE_COUNTRY_CODE_ERROR
  if (!group && !f.health.trim()) errors.health = 'Please tell us about your health, or write “None”.'
  if (!group && !f.hiking) errors.hiking = 'Please choose your hiking level.'
  if (group && !fixed) {
    if (members.length === 0) errors.members = payer ? 'Please add at least one traveller.' : 'Please add at least one other traveller.'
    const today = new Date().toISOString().slice(0, 10)
    for (const m of members) {
      if (m.name.trim().length < 3 || !/\s/.test(m.name.trim())) errors[`m${m.id}-name`] = 'First and last name, as in the passport.'
      if (payer) {
        if (m.passport.trim() && !/^[A-Za-z0-9 -]{5,30}$/.test(m.passport.trim())) errors[`m${m.id}-passport`] = 'Please check the passport number, or leave it empty for now.'
        if (!m.dob) errors[`m${m.id}-dob`] = 'Please add the date of birth.'
        else if (!isAdult(m.dob, today)) errors[`m${m.id}-dob`] = 'Travellers must be 18 or older. For younger travellers, please message us.'
      } else {
        if (!/^[A-Za-z0-9 -]{5,30}$/.test(m.passport.trim())) errors[`m${m.id}-passport`] = 'Please check the passport number.'
        if (!EMAIL_RE.test(m.contact.trim()) && !hasCountryCode(m.contact)) errors[`m${m.id}-contact`] = 'An email, or a phone number with country code.'
      }
    }
  }
  if (!agree) errors.agree = 'Please confirm you accept the agreement.'
  if (!signature) errors.signature = 'Please sign in the box above.'
  const err = (k: string) => (tried ? errors[k] : undefined)
  const groupSize = (fixed ? fixedMembers!.length : members.length) + (payer ? 0 : 1)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setTried(true); setError('')
    const firstBad = Object.keys(errors)[0]
    if (firstBad) {
      const el = document.querySelector<HTMLElement>(`[data-field="${firstBad}"]`)
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      el?.querySelector<HTMLElement>('input,textarea')?.focus({ preventScroll: true })
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('/api/agreement', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token, ...f, agree, signature,
          ...(group && !fixed ? { members: members.map(({ name, passport, contact, dob }) => (payer ? { name, passport, dob } : { name, passport, contact })) } : {}),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) throw new Error(data.error || 'Something went wrong. Please try again.')
      const bytes = Uint8Array.from(atob(data.pdf), c => c.charCodeAt(0))
      const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }))
      setResult({ url, filename: data.filename, copySent: !!data.copySent, email: f.email.trim() })
      setStatus('done')
      setTimeout(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    } catch (ex) {
      setError(ex instanceof Error ? ex.message : 'Something went wrong. Please try again.')
      setStatus('idle')
    }
  }

  if (status === 'done' && result) {
    return (
      <div ref={topRef} className="ag-done" role="status">
        <div className="ag-done-icon" aria-hidden="true">✓</div>
        <h2>{payer ? 'Thank you — the agreement is signed' : group ? 'Thank you — the group agreement is signed' : 'Thank you — your agreement is signed'}</h2>
        <p>{result.copySent ? <>We&apos;ve emailed your signed copy to <strong>{result.email}</strong>. </> : null}We have received it too. You can also download it now.</p>
        <a className="ag-btn" href={result.url} download={result.filename}>Download signed PDF</a>
        {!group && <p className="ag-done-small">Travelling with friends? Share this same link with them — each person signs on their own phone.</p>}
      </div>
    )
  }

  const field = (k: keyof Fields, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, hint?: string) => (
    <div className="ag-field" data-field={k}>
      <label htmlFor={`ag-${k}`}>{label}</label>
      <input id={`ag-${k}`} className="ag-input" value={f[k]} onChange={set(k)} aria-invalid={!!err(k)} aria-describedby={err(k) || hint ? `ag-${k}-m` : undefined} {...props} />
      {(err(k) || hint) && <p id={`ag-${k}-m`} className={err(k) ? 'ag-err' : 'ag-hint'}>{err(k) || hint}</p>}
    </div>
  )

  return (
    <form id="sign" className="ag-form" onSubmit={submit} noValidate aria-label="Sign the Tour Agreement">
      <h2 className="ag-step-h"><span>2</span>{payer ? 'Your details (the client)' : group ? 'Your details (lead traveller)' : 'Your details'}</h2>

      <div className="ag-grid">
        {field('name', 'Full name (as in passport)', { autoComplete: 'name', autoCapitalize: 'words' })}
        {field('passport', payer ? 'Passport or ID card number' : 'Passport number', { autoCapitalize: 'characters', autoCorrect: 'off', spellCheck: false })}
        {field('dob', 'Date of birth', { type: 'date', max: new Date().toISOString().slice(0, 10), min: '1920-01-01' })}
        {field('email', 'Email', { type: 'email', autoComplete: 'email', inputMode: 'email' }, 'We send your signed copy here.')}
        {field('phone', 'Phone / WhatsApp', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '+44 7700 900123' })}
      </div>

      {!payer && <fieldset className="ag-set">
        <legend>Emergency contact</legend>
        <div className="ag-grid">
          {field('emergencyName', 'Name and relationship', { placeholder: 'e.g. Anna Smith, sister' })}
          {field('emergencyPhone', 'Their phone', { type: 'tel', inputMode: 'tel', placeholder: '+44 7700 900456' })}
        </div>
      </fieldset>}

      {!group && <fieldset className="ag-set">
        <legend>Health and fitness</legend>
        <div className="ag-field" data-field="health">
          <label htmlFor="ag-health">Health conditions</label>
          <textarea id="ag-health" className="ag-input" rows={3} value={f.health} onChange={set('health')} maxLength={500}
            aria-invalid={!!err('health')} aria-describedby="ag-health-m" placeholder="e.g. asthma (I carry an inhaler), knee injury, heart condition, pregnancy — or “None”" />
          <p id="ag-health-m" className={err('health') ? 'ag-err' : 'ag-hint'}>{err('health') || 'Anything the guide should know to keep you safe, including regular medication. Write “None” if nothing.'}</p>
        </div>
        <div className="ag-field" data-field="hiking">
          <span className="ag-label" id="ag-hiking-l">How much hiking can you do?</span>
          <div className={`ag-opts${err('hiking') ? ' is-invalid' : ''}`} role="radiogroup" aria-labelledby="ag-hiking-l">
            {HIKING_LEVELS.map(h => (
              <button key={h.v} type="button" role="radio" aria-checked={f.hiking === h.v} onClick={() => setF(p => ({ ...p, hiking: h.v }))}>
                <strong>{h.t}</strong><span>{h.d}</span>
              </button>
            ))}
          </div>
          {err('hiking') && <p className="ag-err">{err('hiking')}</p>}
        </div>
        <div className="ag-field" data-field="diet">
          <label htmlFor="ag-diet">Allergies or diet <em>(optional)</em></label>
          <input id="ag-diet" className="ag-input" value={f.diet} onChange={set('diet')} maxLength={200} placeholder="e.g. vegetarian, nut allergy" />
        </div>
        <p className="ag-hint">Used only to look after you on this tour.</p>
      </fieldset>}

      {fixed && (
        <section className="ag-group" aria-labelledby="ag-group-h">
          <h2 id="ag-group-h" className="ag-step-h"><span>3</span>{payer ? 'The travellers' : 'Your group'}</h2>
          <p className="ag-hint ag-group-intro">{payer
            ? 'We have listed the travellers. Please check the names and dates of birth. If anything is wrong, message us before signing. Passport numbers we don\'t have yet can be sent to us later. They don\'t need to sign, and we will not contact them.'
            : <>We listed everyone travelling with you from the passports you sent. Please check the names and numbers. If anything is wrong, message us before signing. They don&apos;t need to sign — you sign once for the whole group.</>}</p>
          <ol className="ag-fixed" start={payer ? 1 : 2}>
            {fixedMembers!.map((m, i) => (
              <li key={i}><strong>{m.name}</strong><span>{payer
                ? [m.dob ? `born ${prettyDate(m.dob)}` : '', m.passport ? `passport ${m.passport}` : 'passport to follow'].filter(Boolean).join(' · ')
                : `${m.passport}${m.dob ? ` · born ${prettyDate(m.dob)}` : ''}`}</span></li>
            ))}
          </ol>
          <p className="ag-group-total">{payer ? <><strong>{groupSize}</strong> {groupSize === 1 ? 'traveller' : 'travellers'}</> : <>Group of <strong>{groupSize}</strong> (including you)</>}</p>
        </section>
      )}

      {group && !fixed && (
        <section className="ag-group" aria-labelledby="ag-group-h" data-field="members">
          <h2 id="ag-group-h" className="ag-step-h"><span>3</span>{payer ? 'The travellers' : 'Your group'}</h2>
          <p className="ag-hint ag-group-intro">{payer
            ? 'Add everyone who will travel: full name as in the passport and date of birth. The passport number can follow later: leave it empty and send it to us when you have it. They don\'t need to sign, and we will not contact them.'
            : <>Add everyone else travelling with you. They don&apos;t need to sign — you sign once for the whole group.</>}</p>
          <ol className="ag-members">
            {members.map((m, i) => (
              <li key={m.id} className="ag-member">
                <div className="ag-member-top">
                  <strong>Traveller {i + (payer ? 1 : 2)}</strong>
                  <button type="button" className="ag-member-remove" onClick={() => removeMember(m.id)} aria-label={`Remove traveller ${i + (payer ? 1 : 2)}`}>Remove</button>
                </div>
                <div className="ag-grid">
                  {(payer ? (['name', 'dob', 'passport'] as const) : (['name', 'passport', 'contact'] as const)).map(k => {
                    const key = `m${m.id}-${k}`
                    const label = k === 'name' ? 'Full name (as in passport)' : k === 'dob' ? 'Date of birth' : k === 'passport' ? (payer ? 'Passport number (optional now)' : 'Passport number') : 'Email or phone'
                    return (
                      <div key={k} className="ag-field" data-field={key}>
                        <label htmlFor={`ag-${key}`}>{label}</label>
                        <input id={`ag-${key}`} className="ag-input" value={m[k]} onChange={e => setMember(m.id, k, e.target.value)}
                          aria-invalid={!!err(key)} aria-describedby={err(key) ? `ag-${key}-m` : undefined}
                          {...(k === 'name' ? { autoCapitalize: 'words' } : k === 'dob' ? { type: 'date', max: new Date().toISOString().slice(0, 10), min: '1920-01-01' } : k === 'passport' ? { autoCapitalize: 'characters', autoCorrect: 'off', spellCheck: false } : { placeholder: 'Email or +44 phone' })} />
                        {err(key) && <p id={`ag-${key}-m`} className="ag-err">{err(key)}</p>}
                      </div>
                    )
                  })}
                </div>
              </li>
            ))}
          </ol>
          {err('members') && <p className="ag-err">{err('members')}</p>}
          <button type="button" className="ag-add" onClick={addMember} disabled={members.length >= MAX_MEMBERS}>{payer ? '+ Add traveller' : '+ Add participant'}</button>
          <p className="ag-group-total">{payer ? <><strong>{groupSize}</strong> {groupSize === 1 ? 'traveller' : 'travellers'}</> : <>Group of <strong>{groupSize}</strong> (including you)</>}</p>
        </section>
      )}

      <h2 className="ag-step-h"><span>{group ? 4 : 3}</span>Sign</h2>

      <label className={`ag-check${err('agree') ? ' is-invalid' : ''}`} data-field="agree">
        <input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} />
        <span>{payer
          ? `I have read the Tour Agreement above and accept it on behalf of the travellers ${fixed ? 'in the list' : 'I listed'}, including the cancellation rules, rules of conduct and risks (Sections 4, 6 and 7). I will make sure they know the rules before the tour starts.`
          : group
          ? `I have read the Tour Agreement above and accept it on behalf of everyone in my group, including the cancellation rules, rules of conduct and risks (Sections 4, 6 and 7). The travellers ${fixed ? 'in the list' : 'I listed'} have agreed to it, and I will share it with them.`
          : 'I have read the Tour Agreement above and accept it, including the cancellation rules, rules of conduct and risks (Sections 4, 6 and 7).'}</span>
      </label>

      <div className="ag-field" data-field="signature">
        <span className="ag-label">Your signature</span>
        <SignaturePad onChange={onSig} invalid={!!err('signature')} />
        {err('signature') ? <p className="ag-err">{err('signature')}</p> : <p className="ag-hint">Draw with your finger (or mouse). This is your electronic signature on the agreement.</p>}
      </div>

      {error && <p className="ag-alert" role="alert">{error}</p>}
      {tried && Object.keys(errors).length > 0 && !error && <p className="ag-alert" role="alert">Please check the highlighted fields.</p>}

      <button type="submit" className="ag-btn ag-submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Signing…' : group && !payer ? 'Sign for the group' : 'Sign the agreement'}
      </button>
      <p className="ag-hint ag-center">Your details are sent securely to Adventure Experts Georgia and used only for this tour.</p>
    </form>
  )
}
