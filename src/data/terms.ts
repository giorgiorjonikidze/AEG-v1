// ── General Terms & Conditions — single source of truth ─────────────────────
// The Terms page (/en/terms) and any form or email that refers to the Terms read
// these values, so the version a customer saw can be recorded with a booking.
//
// ▶ WHEN THE TERMS CHANGE: bump TERMS_VERSION and set TERMS_EFFECTIVE to the day
//   the new text goes live. Existing bookings keep the version they accepted.

export const TERMS_VERSION = '1.0'
/** Human-readable date the current version takes effect (set on publication). */
export const TERMS_EFFECTIVE = '7 December 2026'
export const TERMS_PATH = '/en/terms'

/** Company identity — only verified facts. */
export const COMPANY = {
  tradingName: 'Adventure Experts Georgia',
  idCode: '400492846',
  city: 'Tbilisi',
  country: 'Georgia',
}

/**
 * All bookings are split into two groups: multi-day tours and day tours.
 * Multi-day tours use the 30/30/40 schedule and the cancellation scale below
 * (owner decision 2026-12-07: one rule for every multi-day tour, no split by activity).
 */
export const MULTIDAY_SCOPE = 'all multi-day tours — whether a group departure or a private trip, and whatever the activity (for example trekking, mountaineering, cycling or a self-drive 4×4 expedition)'
export const MULTIDAY_SCOPE_TITLE = 'Multi-day tours'

/**
 * Payment schedule for the products in MULTIDAY_SCOPE
 * (owner-confirmed 2026-12-07).
 */
export const MULTIDAY_PAYMENT = [
  { share: '30%', when: 'When you accept our written offer — this confirms your booking' },
  { share: '30%', when: 'One month before the trip starts' },
  { share: '40%', when: 'On arrival in Georgia, before the trip begins' },
]

/**
 * Customer cancellation scale for the products in MULTIDAY_SCOPE
 * (owner decision 2026-12-07). Charges never exceed what has already been paid.
 * Periods are measured to the scheduled start of the trip, Georgian time.
 */
export const MULTIDAY_CANCELLATION = [
  { when: 'More than 60 days before the start', charge: 'No charge', refund: 'Full refund of the 30% booking payment' },
  { when: '60 days to 30 days before the start', charge: 'The 30% booking payment', refund: 'Nothing further is due from you' },
  { when: 'Less than 30 days, but more than 72 hours, before the start', charge: 'The 30% booking payment', refund: 'Full refund of the second 30% payment' },
  { when: '72 hours or less before the start, or no-show', charge: 'Both payments made (60%)', refund: 'No refund; the final 40% is not charged' },
]

/**
 * Payment schedule for day tours (owner decision 2026-12-07: deposit + rest on the day).
 * 30% deposit owner-confirmed 2026-12-07.
 */
export const DAY_PAYMENT = [
  { share: '30%', when: 'When you accept our written offer — this confirms your booking' },
  { share: '70%', when: 'On the day, before the tour starts' },
]

/**
 * Customer cancellation scale for day tours (owner decision 2026-12-07).
 * Measured to the scheduled start time of the tour, Georgian time.
 */
export const DAY_CANCELLATION = [
  { when: '48 hours or more before the start', refund: 'Full refund of everything you have paid' },
  { when: 'Less than 48 hours before the start, or no-show', refund: 'The deposit is not refunded; the rest is not charged' },
]

/**
 * Notice we give if a departure is cancelled because the minimum number of
 * participants is not reached (mirrors Law of Georgia on Tourism, Art. 21(3)).
 */
export const MIN_GROUP_NOTICE = [
  { length: 'Trips of more than 6 days', notice: 'At least 20 days before the start' },
  { length: 'Trips of 2 to 6 days', notice: 'At least 7 days before the start' },
  { length: 'Trips of less than 2 days', notice: 'At least 48 hours before the start' },
]

/** Days within which we pay refunds that are due. */
export const REFUND_DAYS = 14
