#!/usr/bin/env node
// Make a personal Tour Agreement signing link for one booking.
//
//   node scripts/agreement-link.mjs \
//     --code WG --kind 4WD \
//     --tour "West Georgia Self-Drive 4x4 Expedition - 8 days / 7 nights" \
//     --start 2027-06-27 --end 2027-07-04 \
//     --price 920 --deposit 276 --second 276 --balance 368 \
//     [--num 0427] [--days 60] [--base http://localhost:3000]
//
// Booking reference = AEG-<code>-<kind>-<4 digits>, e.g. AEG-WG-4WD-0427:
//   --code  tour initials (WG = West Georgia, EG = East Georgia, ...)
//   --kind  tour type (4WD = off-road / overland, TREK, CLIMB, ...)
//   --num   4-digit number; if omitted, a random unused-looking one is picked.
// (Or pass a ready-made --ref instead of --code/--kind/--num.)
// Each traveller signs their own individual agreement; travellers on the same
// booking can share one link and reference, and each signed PDF names its signer.
//
// Reads AGREEMENT_SECRET from the environment or .env.local. The same secret
// must be set on the server (Vercel) or the link is rejected.

import { createHmac } from 'crypto'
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
  console.log(readFileSync(new URL(import.meta.url)).toString().split('\n').slice(1, 21).join('\n'))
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
const booking = {
  ref: makeRef(),
  tour: String(args.tour),
  start: String(args.start),
  end: String(args.end),
  price: num('price'),
  deposit: num('deposit'),
  second: num('second'),
  balance: num('balance'),
  exp: Math.floor(Date.now() / 1000) + days * 86400,
}

const payload = Buffer.from(JSON.stringify(booking)).toString('base64url')
const sig = createHmac('sha256', secret).update(payload).digest('base64url')
const base = (args.base && args.base !== true ? String(args.base) : 'https://adventureexpertsgeorgia.com').replace(/\/$/, '')
console.log(`${base}/en/agreement?b=${payload}.${sig}`)
console.error(`Booking reference: ${booking.ref}  (link valid for ${days} days)`)
