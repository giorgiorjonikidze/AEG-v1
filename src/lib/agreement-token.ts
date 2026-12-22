// ── Signed agreement links (server only) ─────────────────────────────────────
// A link is  /en/agreement?b=<payload>.<signature>  where payload is the booking
// as base64url JSON and signature = HMAC-SHA256(payload, AGREEMENT_SECRET).
// Nobody can change the price, dates or group size without breaking the
// signature, and no booking data has to live in this (public) repository.
// Links that carry traveller details (names, passport numbers) are encrypted:
// the payload is  e~<base64url(iv | AES-256-GCM ciphertext | tag)>,  so those
// details never appear readable in a URL, browser history or server log.
// Links are made with:  node scripts/agreement-link.mjs --help

import { createDecipheriv, createHash, createHmac, timingSafeEqual } from 'crypto'
import type { Booking } from '@/data/agreement'
import { PROGRAMMES } from '@/data/agreement-programmes'

function secret(): string {
  const s = process.env.AGREEMENT_SECRET
  if (!s || s.length < 32) throw new Error('AGREEMENT_SECRET is not set (min. 32 characters).')
  return s
}

function sign(payload: string): string {
  return createHmac('sha256', secret()).update(payload).digest('base64url')
}

function decrypt(payload: string): string {
  const raw = Buffer.from(payload.slice(2), 'base64url')
  const key = createHash('sha256').update('agreement-enc:' + secret()).digest()
  const d = createDecipheriv('aes-256-gcm', key, raw.subarray(0, 12))
  d.setAuthTag(raw.subarray(raw.length - 16))
  return Buffer.concat([d.update(raw.subarray(12, raw.length - 16)), d.final()]).toString('utf8')
}

const ISO = /^\d{4}-\d{2}-\d{2}$/
const isStr = (v: unknown, max: number) => typeof v === 'string' && v.length > 0 && v.length <= max
const isPerson = (v: unknown, passportOptional = false): boolean => {
  if (!v || typeof v !== 'object') return false
  const o = v as Record<string, unknown>
  return isStr(o.name, 80) && (isStr(o.passport, 30) || (passportOptional && o.passport === '')) && (o.dob === undefined || (typeof o.dob === 'string' && ISO.test(o.dob)))
    && (o.contact === undefined || isStr(o.contact, 120))
    && (o.email === undefined || isStr(o.email, 120)) && (o.phone === undefined || isStr(o.phone, 30))
}
const isNum = (v: unknown, min = 0) => typeof v === 'number' && Number.isFinite(v) && v >= min

function isBooking(v: unknown): v is Booking {
  if (!v || typeof v !== 'object') return false
  const b = v as Record<string, unknown>
  return typeof b.ref === 'string' && b.ref.length <= 40
    && typeof b.tour === 'string' && b.tour.length <= 140
    && typeof b.start === 'string' && ISO.test(b.start)
    && typeof b.end === 'string' && ISO.test(b.end)
    && (b.people === undefined || isNum(b.people))
    && isNum(b.price) && isNum(b.deposit) && isNum(b.second) && isNum(b.balance)
    && (b.mode === undefined || b.mode === 'group')
    && (b.payer === undefined || (b.payer === true && b.mode === 'group'))
    && (b.programme === undefined || (typeof b.programme === 'string' && Object.prototype.hasOwnProperty.call(PROGRAMMES, b.programme)))
    && (b.lead === undefined || isPerson(b.lead))
    && (b.members === undefined || (Array.isArray(b.members) && b.members.length >= 1 && b.members.length <= 30 && b.members.every(m => isPerson(m, b.payer === true))))
    && isNum(b.exp)
}

export type TokenResult = { ok: true; booking: Booking } | { ok: false; reason: 'invalid' | 'expired' | 'config' }

export function readAgreementToken(token: string | undefined | null): TokenResult {
  if (!token || token.length > 6000) return { ok: false, reason: 'invalid' }
  const [payload, sig] = token.split('.')
  if (!payload || !sig) return { ok: false, reason: 'invalid' }
  let expected: string
  try { expected = sign(payload) } catch { return { ok: false, reason: 'config' } }
  const a = Buffer.from(sig), e = Buffer.from(expected)
  if (a.length !== e.length || !timingSafeEqual(a, e)) return { ok: false, reason: 'invalid' }
  let data: unknown
  try { data = JSON.parse(payload.startsWith('e~') ? decrypt(payload) : Buffer.from(payload, 'base64url').toString('utf8')) } catch { return { ok: false, reason: 'invalid' } }
  if (!isBooking(data)) return { ok: false, reason: 'invalid' }
  if (data.exp * 1000 < Date.now()) return { ok: false, reason: 'expired' }
  return { ok: true, booking: data }
}
