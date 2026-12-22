import { Resend } from 'resend'
import { createHash } from 'crypto'
import { readAgreementToken } from '@/lib/agreement-token'
import { renderAgreementPdf } from '@/lib/agreement-pdf'
import { AGREEMENT_VERSION, HIKING_LEVELS, UNDER_18_MESSAGE, isAdult, agreementText, buildAgreement, prettyDate, signerStatement, type GroupMember, type ParticipantDetails } from '@/data/agreement'
import { buildAgreementKa, signerStatementKa } from '@/data/agreement-ka'
import { hasCountryCode, PHONE_COUNTRY_CODE_ERROR } from '@/lib/phone'

// Builds a PDF and sends email — server only, never cached.
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const BUSINESS_INBOX = 'info@adventureexpertsgeorgia.com'
const FROM_ADDRESS = 'Adventure Experts Georgia <inquiries@adventureexpertsgeorgia.com>'
const MAX_SIGNATURE_BYTES = 400_000

type Body = {
  token?: string
  name?: string
  passport?: string
  dob?: string
  email?: string
  phone?: string
  emergencyName?: string
  emergencyPhone?: string
  health?: string
  hiking?: string
  diet?: string
  agree?: boolean
  signature?: string  // data:image/png;base64,...
  members?: unknown   // group links: [{ name, passport, contact }]
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
const MAX_MEMBERS = 30

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().replace(/\s+/g, ' ').slice(0, max) : '')

function esc(v: unknown): string {
  return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function tbilisiNow(d: Date): string {
  try {
    return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Tbilisi' }).format(d) + ' (Tbilisi time)'
  } catch { return d.toISOString() }
}

function slug(s: string): string {
  return s.normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 40) || 'signer'
}

export async function POST(req: Request) {
  let body: Body
  try { body = (await req.json()) as Body } catch { return Response.json({ error: 'Invalid request.' }, { status: 400 }) }

  const t = readAgreementToken(body.token)
  if (!t.ok) {
    const msg = t.reason === 'expired' ? 'This signing link has expired. Please ask us for a new one.'
      : t.reason === 'config' ? 'Online signing is not configured yet. Please contact us.'
      : 'This signing link is not valid. Please use the exact link we sent you.'
    return Response.json({ error: msg }, { status: t.reason === 'config' ? 503 : 400 })
  }
  const b = t.booking

  // ── Validate (never trust the client) ──
  const group = b.mode === 'group'
  const payer = group && !!b.payer
  const role = payer ? 'client' as const : group ? 'lead' as const : 'participant' as const
  const name = str(body.name, 80)
  const passport = str(body.passport, 30).toUpperCase()
  const dob = str(body.dob, 10)
  const email = str(body.email, 120)
  const phone = str(body.phone, 30)
  const emergencyName = str(body.emergencyName, 80)
  const emergencyPhone = str(body.emergencyPhone, 30)
  // Group links don't ask health / hiking / diet.
  const health = group ? '' : str(body.health, 500)
  const hiking = group ? '' : str(body.hiking, 80)
  const diet = group ? '' : str(body.diet, 200)

  if (name.length < 3 || !/\s/.test(name)) return Response.json({ error: 'Please enter your full name (first and last name) as in your passport.' }, { status: 400 })
  if (!/^[A-Z0-9 -]{5,30}$/.test(passport)) return Response.json({ error: 'Please check your passport number.' }, { status: 400 })
  const dobMs = Date.parse(dob)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob) || Number.isNaN(dobMs) || dobMs > Date.now() || dobMs < Date.parse('1920-01-01')) {
    return Response.json({ error: 'Please check your date of birth.' }, { status: 400 })
  }
  if (!isAdult(dob, new Date().toISOString().slice(0, 10))) return Response.json({ error: UNDER_18_MESSAGE }, { status: 400 })
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return Response.json({ error: "That email address doesn't look right." }, { status: 400 })
  if (!hasCountryCode(phone)) return Response.json({ error: PHONE_COUNTRY_CODE_ERROR }, { status: 400 })
  if (!payer && (!emergencyName || !emergencyPhone)) return Response.json({ error: 'Please add an emergency contact (name and phone).' }, { status: 400 })
  if (!group && !health) return Response.json({ error: 'Please tell us about your health, or write “None”.' }, { status: 400 })
  if (!group && !HIKING_LEVELS.some(h => h.v === hiking)) return Response.json({ error: 'Please choose your hiking level.' }, { status: 400 })
  if (body.agree !== true) return Response.json({ error: 'Please tick the confirmation box.' }, { status: 400 })

  const sig = typeof body.signature === 'string' ? body.signature : ''
  const m = /^data:image\/png;base64,([A-Za-z0-9+/=]+)$/.exec(sig)
  if (!m) return Response.json({ error: 'Please sign in the signature box.' }, { status: 400 })
  const signaturePng = Buffer.from(m[1], 'base64')
  if (signaturePng.length < 500 || signaturePng.length > MAX_SIGNATURE_BYTES || signaturePng.readUInt32BE(0) !== 0x89504e47) {
    return Response.json({ error: 'Please sign in the signature box again.' }, { status: 400 })
  }

  // Group links: the lead traveller lists every other traveller.
  // If the Company already listed the travellers in the signed link, that list is used as is.
  let members: GroupMember[] | undefined
  if (group && b.members) {
    members = b.members.map(({ name, passport, dob }) => ({ name, passport, dob }))
  } else if (group) {
    if (!Array.isArray(body.members) || body.members.length < 1) return Response.json({ error: payer ? 'Please add at least one traveller.' : 'Please add at least one other traveller.' }, { status: 400 })
    if (body.members.length > MAX_MEMBERS) return Response.json({ error: `Please list at most ${MAX_MEMBERS} other travellers.` }, { status: 400 })
    members = []
    const list = body.members as unknown[]
    for (let i = 0; i < list.length; i++) {
      const raw = list[i]
      const o = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
      const mName = str(o.name, 80), mPass = str(o.passport, 30).toUpperCase(), mContact = str(o.contact, 120)
      const who = `Traveller ${i + (payer ? 1 : 2)}`
      if (mName.length < 3 || !/\s/.test(mName)) return Response.json({ error: `${who}: please enter the full name as in the passport.` }, { status: 400 })
      if (payer) {
        // The client lists the travellers: name + date of birth; the passport number may follow later.
        const mDob = str(o.dob, 10)
        const ms = Date.parse(mDob)
        if (!/^\d{4}-\d{2}-\d{2}$/.test(mDob) || Number.isNaN(ms) || ms > Date.now() || ms < Date.parse('1920-01-01')) return Response.json({ error: `${who}: please check the date of birth.` }, { status: 400 })
        if (!isAdult(mDob, new Date().toISOString().slice(0, 10))) return Response.json({ error: `${who}: travellers must be 18 or older. For younger travellers, please message us.` }, { status: 400 })
        if (mPass && !/^[A-Z0-9 -]{5,30}$/.test(mPass)) return Response.json({ error: `${who}: please check the passport number, or leave it empty for now.` }, { status: 400 })
        members.push({ name: mName, passport: mPass, dob: mDob })
        continue
      }
      if (!/^[A-Z0-9 -]{5,30}$/.test(mPass)) return Response.json({ error: `${who}: please check the passport number.` }, { status: 400 })
      if (!EMAIL_RE.test(mContact) && !hasCountryCode(mContact)) return Response.json({ error: `${who}: please add an email, or a phone number with country code.` }, { status: 400 })
      members.push({ name: mName, passport: mPass, contact: mContact })
    }
  }

  // ── Build the exact text signed, and the PDF ──
  const emergency = payer ? '' : `${emergencyName}, ${emergencyPhone}`
  const participant: ParticipantDetails = { name, passport, dob, email, phone, emergency }
  const sections = buildAgreement(b, participant, members)
  const sectionsKa = buildAgreementKa(b, participant, members)
  const fingerprint = createHash('sha256').update(agreementText(sections) + '\n---\n' + agreementText(sectionsKa)).digest('hex')
  const now = new Date()
  const signedAt = tbilisiNow(now)
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'unknown'
  const userAgent = (req.headers.get('user-agent') || 'unknown').slice(0, 300)

  let pdf: Uint8Array
  try {
    pdf = await renderAgreementPdf(b, sections, sectionsKa, {
      role, name, passport, dob, email, phone, emergency, health, hiking, diet,
      statement: signerStatement(name, group, payer),
      statementKa: signerStatementKa(name, group, payer),
      signaturePng, signedAt, signedAtIso: now.toISOString(), ip, userAgent,
      version: AGREEMENT_VERSION, fingerprint,
    })
  } catch (err) {
    console.error('[agreement] PDF render failed:', err)
    return Response.json({ error: 'We could not create your signed copy. Please try again.' }, { status: 500 })
  }
  const pdfB64 = Buffer.from(pdf).toString('base64')
  const filename = `Tour-Agreement-${b.ref}-${slug(name)}.pdf`

  // ── Email: the business copy MUST arrive; the signer's copy is best-effort ──
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[agreement] RESEND_API_KEY is not set.')
    return Response.json({ error: 'Email is not configured yet. Please contact us on WhatsApp.' }, { status: 503 })
  }
  const resend = new Resend(apiKey)
  const roleLabel = payer ? 'Client (not travelling)' : group ? 'Lead traveller' : 'Participant'
  const rows: Array<[string, string]> = [
    ['Booking', b.ref], ['Tour', b.tour], ['Dates', `${prettyDate(b.start)} – ${prettyDate(b.end)}`],
    ['Signed as', roleLabel], ['Name', name], ['Passport', passport], ['Date of birth', prettyDate(dob)],
    ['Email', email], ['Phone', phone], ...(payer ? [] : [['Emergency contact', emergency]] as Array<[string, string]>),
    ...(group ? [] : [['Health conditions', health], ['Hiking ability', hiking]] as Array<[string, string]>),
    ...(diet ? [['Allergies / diet', diet] as [string, string]] : []),
    ['Signed at', signedAt],
    ...(members ? [(payer ? ['Travellers', String(members.length)] : ['Group size', `${members.length + 1} (lead + ${members.length})`]) as [string, string],
      ...members.map((m, i) => [`Traveller ${i + (payer ? 1 : 2)}`, [m.name, m.passport || (payer ? 'passport to follow' : ''), m.dob ? prettyDate(m.dob) : m.contact].filter(Boolean).join(' · ')] as [string, string])] : []),
  ]
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;padding:24px 8px">
    <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C75A37;font-weight:700;margin-bottom:8px">Tour Agreement signed</div>
    <h1 style="font-size:20px;margin:0 0 16px;color:#1E1C19">${esc(name)} — ${esc(roleLabel)}</h1>
    <table style="border-collapse:collapse;width:100%">${rows.map(([k, v]) => `<tr><td style="padding:6px 14px 6px 0;color:#8C8576;font-size:13px;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0;color:#1E1C19;font-size:14px;font-weight:600">${esc(v)}</td></tr>`).join('')}</table>
    <p style="font-size:13px;color:#79736A;margin-top:18px">The signed PDF is attached.</p></div>`

  try {
    const { error } = await resend.emails.send({
      from: FROM_ADDRESS, to: BUSINESS_INBOX, replyTo: email,
      subject: payer ? `Signed CLIENT agreement ${b.ref}: ${name} for ${members!.length} travellers` : group ? `Signed GROUP agreement ${b.ref}: ${name} + ${members!.length} (${members!.length + 1} people)` : `Signed agreement ${b.ref}: ${name} (${roleLabel.toLowerCase()})`,
      html, text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
      attachments: [{ filename, content: pdfB64 }],
    })
    if (error) {
      console.error('[agreement] Resend error (business):', error)
      return Response.json({ error: 'We could not send your signed agreement just now. Please try again in a minute.' }, { status: 502 })
    }
  } catch (err) {
    console.error('[agreement] send failed (business):', err)
    return Response.json({ error: 'We could not send your signed agreement just now. Please try again in a minute.' }, { status: 502 })
  }

  let copySent = false
  try {
    const first = esc(name.split(' ')[0])
    const { error } = await resend.emails.send({
      from: FROM_ADDRESS, to: email, replyTo: BUSINESS_INBOX,
      subject: `Your signed Tour Agreement — ${b.tour}`,
      html: `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;padding:24px 8px;color:#3f3b34;font-size:15px;line-height:1.6">
        <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C75A37;font-weight:700;margin-bottom:14px">Adventure Experts Georgia</div>
        <p>Hi ${first},</p>
        <p>Thank you for signing the Tour Agreement for <strong>${esc(b.tour)}</strong> (${esc(prettyDate(b.start))} – ${esc(prettyDate(b.end))}). Your signed copy is attached — please keep it for your records.</p>
        <p>Questions? Just reply to this email or message us on WhatsApp: <a href="https://wa.me/995511502289" style="color:#C75A37">+995 511 50 22 89</a>.</p>
        <p>See you in Georgia!<br/>The Adventure Experts Georgia Team</p></div>`,
      text: `Hi ${name.split(' ')[0]},\n\nThank you for signing the Tour Agreement for ${b.tour}. Your signed copy is attached.\n\nThe Adventure Experts Georgia Team`,
      attachments: [{ filename, content: pdfB64 }],
    })
    copySent = !error
    if (error) console.error('[agreement] copy to signer failed (non-fatal):', error)
  } catch (err) {
    console.error('[agreement] copy to signer threw (non-fatal):', err)
  }

  return Response.json({ ok: true, filename, pdf: pdfB64, copySent })
}
