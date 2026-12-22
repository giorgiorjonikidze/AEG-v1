#!/usr/bin/env node
// Make a personal Tour Agreement signing link for one booking.
//
//   node scripts/agreement-link.mjs \
//     --code WG --kind 4WD \
//     --tour "West Georgia Self-Drive 4x4 Expedition - 8 days / 7 nights" \
//     --start 2027-06-27 --end 2027-07-04 \
//     --price 920 --deposit 276 --second 276 --balance 368 \
//     [--num 0427] [--group [--travellers list.json] [--payer --people 4]]
//     [--programme <id>] [--days 60] [--base http://localhost:3000]
//
// Booking reference = AEG-<code>-<kind>-<4 digits>, e.g. AEG-WG-4WD-0427:
//   --code  tour initials (WG = West Georgia, EG = East Georgia, ...)
//   --kind  tour type (4WD = off-road / overland, TREK, CLIMB, ...)
//   --num   4-digit number; if omitted, a random unused-looking one is picked.
// (Or pass a ready-made --ref instead of --code/--kind/--num.)
// --group: one agreement for the whole group - the lead traveller fills in
//   their own details, adds every other traveller (name, passport, contact)
//   and signs alone.
// --travellers list.json (with --group): the Company fills in the group list
//   from the passports, so the lead only checks it and signs. The file is
//   { "lead": { "name", "passport", "dob": "YYYY-MM-DD", "email"?, "phone"? },
//     "members": [ { "name", "passport", "dob" }, ... ] }
//   Keep it OUT of this public repo. The link is then encrypted, so no name or
//   passport number is readable in the URL.
// --payer (with --group): the person who signs books and pays but does NOT
//   travel (e.g. a gift). They fill in their own details and the list of
//   travellers (name, date of birth, passport - passport may follow later).
//   --people N opens the form with N empty traveller rows.
//   --travellers list.json with --payer: { "members": [ { "name", "dob", "passport"? } ] }
//   (no lead - the client fills in their own details); passport may be "" (to follow).
// --programme <id>: a tailor-made tour not on the website. The agreement then
//   carries its full itinerary, inclusions and own payment / cancellation
//   terms from src/data/agreement-programmes.ts.
// Without --group each traveller signs individually; travellers on the same
// booking can share one link and reference, and each signed PDF names its signer.
//
// Reads AGREEMENT_SECRET from the environment or .env.local. The same secret
// must be set on the server (Vercel) or the link is rejected.

import { createCipheriv, createHash, createHmac, randomBytes } from 'crypto'
import { readFileSync } from 'fs'

const args = {}
const argv = process.argv.slice(2)
for (let i = 0; i < argv.length; i++) {
  if (argv[i].startsWith('--')) {
    const key = argv[i].slice(2)
    const next = argv[i + 1]
    if (next === undefined || next.startsWith('--')) args[key] = true
    else { args[key] = next; i++ }
  }
}

if (args.help) {
  console.log(readFileSync(new URL(import.meta.url)).toString().split("\n").slice(1, 42).join('\n'))
  process.exit(0)
}

let secret = process.env.AGREEMENT_SECRET
if (!secret) {
  try {
    const env = readFileSync(new URL('../.env.local', import.meta.url), 'utf8')
    secret = env.match(/^AGREEMENT_SECRET=(.+)$/m)?.[1]?.trim().replace(/^["']|["']$/g, '')
  } catch { /* no .env.local */ }
}
if (!secret) { console.error('AGREEMENT_SECRET not found (env or .env.local).'); process.exit(1) }

const need = ['tour', 'start', 'end', 'price', 'deposit', 'second', 'balance']
const missing = need.filter(k => args[k] === undefined || args[k] === true)
if (missing.length) { console.error('Missing: --' + missing.join(', --') + '   (see --help)'); process.exit(1) }

const num = k => {
  const v = Number(args[k])
  if (!Number.isFinite(v) || v < 0) { console.error(`--${k} must be a number`); process.exit(1) }
  return v
}
const days = args.days ? num('days') : 60

function makeRef() {
  if (args.ref && args.ref !== true) return String(args.ref).toUpperCase()
  const part = k => {
    const v = args[k]
    if (!v || v === true || !/^[A-Za-z0-9]{1,6}$/.test(v)) { console.error(`--${k} is required (letters/digits, e.g. --code WG --kind 4WD), or pass --ref`); process.exit(1) }
    return String(v).toUpperCase()
  }
  const code = part('code'), kind = part('kind')
  let n
  if (args.num && args.num !== true) {
    if (!/^\d{1,4}$/.test(args.num)) { console.error('--num must be up to 4 digits'); process.exit(1) }
    n = String(args.num).padStart(4, '0')
  } else {
    n = String(Math.floor(Math.random() * 9000) + 1000)
  }
  return `AEG-${code}-${kind}-${n}`
}
function travellers() {
  const f = args.travellers
  if (!f) return {}
  if (f === true || !args.group) { console.error('--travellers needs a file, and --group'); process.exit(1) }
  const t = JSON.parse(readFileSync(f, 'utf8'))
  const iso = /^\d{4}-\d{2}-\d{2}$/
  if (args.payer) {
    // Client link: only the travellers are fixed; the client fills in their own details.
    const ok = p => p && typeof p.name === 'string' && /\s/.test(p.name.trim()) && iso.test(p.dob) && (!p.passport || /^[A-Z0-9 -]{5,30}$/.test(String(p.passport)))
    if (!Array.isArray(t.members) || !t.members.length || !t.members.every(ok)) {
      console.error('Travellers file (--payer): need members, each with name and dob YYYY-MM-DD; passport optional (A-Z 0-9)'); process.exit(1)
    }
    return { members: t.members.map(p => ({ name: p.name.trim(), passport: p.passport ? String(p.passport) : '', dob: p.dob })) }
  }
  const ok = p => p && typeof p.name === 'string' && /\s/.test(p.name.trim()) && /^[A-Z0-9 -]{5,30}$/.test(String(p.passport)) && iso.test(p.dob)
  if (!ok(t.lead) || !Array.isArray(t.members) || !t.members.length || !t.members.every(ok)) {
    console.error('Travellers file: need lead + members, each with name, passport (A-Z 0-9), dob YYYY-MM-DD'); process.exit(1)
  }
  const pick = p => ({ name: p.name.trim(), passport: String(p.passport), dob: p.dob })
  const lead = pick(t.lead)
  if (t.lead.email) lead.email = String(t.lead.email).trim()
  if (t.lead.phone) lead.phone = String(t.lead.phone).trim()
  return { lead, members: t.members.map(pick) }
}

const booking = {
  ref: makeRef(),
  tour: String(args.tour),
  start: String(args.start),
  end: String(args.end),
  price: num('price'),
  deposit: num('deposit'),
  second: num('second'),
  balance: num('balance'),
  ...(args.group ? { mode: 'group' } : {}),
  ...(args.payer ? (args.group ? { payer: true } : (console.error('--payer needs --group'), process.exit(1))) : {}),
  ...(args.people && args.people !== true ? { people: num('people') } : {}),
  ...(args.programme && args.programme !== true ? { programme: String(args.programme) } : {}),
  ...travellers(),
  exp: Math.floor(Date.now() / 1000) + days * 86400,
}

function encrypt(text) {
  const key = createHash('sha256').update('agreement-enc:' + secret).digest()
  const iv = randomBytes(12)
  const c = createCipheriv('aes-256-gcm', key, iv)
  const ct = Buffer.concat([c.update(text, 'utf8'), c.final()])
  return 'e~' + Buffer.concat([iv, ct, c.getAuthTag()]).toString('base64url')
}
const json = JSON.stringify(booking)
const payload = booking.members ? encrypt(json) : Buffer.from(json).toString('base64url')
const sig = createHmac('sha256', secret).update(payload).digest('base64url')
const base = (args.base && args.base !== true ? String(args.base) : 'https://adventureexpertsgeorgia.com').replace(/\/$/, '')
console.log(`${base}/en/agreement?b=${payload}.${sig}`)
if (booking.members) console.error(booking.lead ? `Travellers: ${booking.lead.name} (lead, signs) + ${booking.members.length} listed` : `Travellers: ${booking.members.length} listed; the client fills in their own details and signs`)
if (booking.programme) console.error(`Programme: ${booking.programme} (must exist in src/data/agreement-programmes.ts)`)
console.error(`${booking.payer ? 'CLIENT (non-travelling) agreement - ' : booking.mode === 'group' ? 'GROUP agreement - ' : ''}Booking reference: ${booking.ref}  (link valid for ${days} days)`)
