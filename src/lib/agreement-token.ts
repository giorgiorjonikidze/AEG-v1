// ── Signed agreement links (server only) ─────────────────────────────────────
// A link is  /en/agreement?b=<payload>.<signature>  where payload is the booking
// as base64url JSON and signature = HMAC-SHA256(payload, AGREEMENT_SECRET).
// Nobody can change the price, dates or group size without breaking the
// signature, and no booking data has to live in this (public) repository.
// Links are made with:  node scripts/agreement-link.mjs --help

import { createHmac, timingSafeEqual } from 'crypto'
import type { Booking } from '@/data/agreement'

function secret(): string {
  const s = process.env.AGREEMENT_SECRET
  if (!s || s.length < 32) throw new Error('AGREEMENT_SECRET is not set (min. 32 characters).')
  return s
}

function sign(payload: string): string {
  return createHmac('sha256', secret()).update(payload).digest('base64url')
}

const ISO = /^\d{4}-\d{2}-\d{2}$/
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
    && isNum(b.exp)
}

export type TokenResult = { ok: true; booking: Booking } | { ok: false; reason: 'invalid' | 'expired' | 'config' }

export function readAgreementToken(token: string | undefined | null): TokenResult {
  if (!token || token.length > 2000) return { ok: false, reason: 'invalid' }
  const [payload, sig] = token.split('.')
  if (!payload || !sig) return { ok: false, reason: 'invalid' }
  let expected: string
  try { expected = sign(payload) } catch { return { ok: false, reason: 'config' } }
  const a = Buffer.from(sig), e = Buffer.from(expected)
  if (a.length !== e.length || !timingSafeEqual(a, e)) return { ok: false, reason: 'invalid' }
  let data: unknown
  try { data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) } catch { return { ok: false, reason: 'invalid' } }
  if (!isBooking(data)) return { ok: false, reason: 'invalid' }
  if (data.exp * 1000 < Date.now()) return { ok: false, reason: 'expired' }
  return { ok: true, booking: data }
}
