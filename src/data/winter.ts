// Winter — Gudauri ski & snowboard lessons (own instructor team).
// SINGLE SOURCE OF TRUTH for every price, limit, age rule, duration and
// booking term used by the Winter page, its booking form and /api/enquiry.
//
// Status: values marked PROVISIONAL are the current working rules and still
// need final business confirmation — change them here only.

export type ServiceId = 'ski' | 'snowboard' | 'kids-private' | 'kids-group'
export type Discipline = 'ski' | 'snowboard'
export type DurationId = '2h' | '3h' | 'full'
export type LevelId = 'first-time' | 'beginner' | 'intermediate' | 'advanced'
export type ExtraId = 'transfer' | 'rental' | 'liftpass'
export type Mornings = 3 | 4 | 5 | 6

export const CURRENCY = 'GEL'

/** Full day = 6 h on the mountain: 5 h instruction + 1 h lunch break. */
export const FULL_DAY = { totalHours: 6, instructionHours: 5, breakHours: 1 } as const

export const DURATIONS: Record<DurationId, { label: string; note: string; hours: number }> = {
  '2h':   { label: '2 hours',  note: 'A focused first lesson or technique session', hours: 2 },
  '3h':   { label: '3 hours',  note: 'Time to practise and progress', hours: 3 },
  'full': { label: 'Full day', note: `${FULL_DAY.instructionHours} h instruction + ${FULL_DAY.breakHours} h lunch break`, hours: FULL_DAY.totalHours },
}

/** Lessons run between these hours (24h clock, Tbilisi time). Start times are on the hour. */
export const LESSON_HOURS = { open: 10, close: 17 } as const

/** Private-lesson group-size tiers (inclusive). */
export const PRIVATE_TIERS = [
  { min: 1, max: 1, label: '1' },
  { min: 2, max: 2, label: '2' },
  { min: 3, max: 4, label: '3–4' },
  { min: 5, max: 6, label: '5–6' },
] as const

/** Price per lesson day for the WHOLE group (instructor service), by duration → tier.
 *  2026-12-04: every price lowered by 10 GEL (owner decision). */
export const PRIVATE_PRICES: Record<DurationId, [number, number, number, number]> = {
  '2h':   [275, 410, 545, 650],
  '3h':   [410, 550, 770, 905],
  'full': [780, 1015, 1310, 1490],
}

/** Kids Ski Group: price PER CHILD for the complete course. */
export const KIDS_GROUP = {
  prices: { 3: 560, 4: 730, 5: 890, 6: 1040 } as Record<Mornings, number>,
  mornings: [3, 4, 5, 6] as Mornings[],
  minAge: 5,
  maxAge: 12,
  maxChildrenPerInstructor: 6,
  /** PROVISIONAL — the group only runs with at least this many children of a similar level. */
  minToRun: 3,
  time: '10:00–13:00',
  hoursPerMorning: 3,
}

export interface ServiceConfig {
  id: ServiceId
  name: string
  short: string
  eyebrow: string
  description: string
  cta: string
  points: string[]
  fromPrice: number
  fromLabel: string
}

export const PRIVATE_RULES = {
  ski:       { maxPeople: 6, minAge: 7 },
  snowboard: { maxPeople: 4, minAge: 7 },
} as const

/** Kids Private — PROVISIONAL age rules. */
export const KIDS_PRIVATE = {
  durations: ['2h', '3h'] as DurationId[],
  maxAge: 12,
  disciplines: {
    ski:       { minAge: 3, maxChildren: 6 },
    snowboard: { minAge: 7, maxChildren: 4 },
  } as Record<Discipline, { minAge: number; maxChildren: number }>,
  /** Children up to this age get one instructor each (no sharing). */
  oneToOneMaxAge: 4,
}

export const SERVICES: ServiceConfig[] = [
  {
    id: 'ski',
    name: 'Private Ski Lesson',
    short: 'Private Ski',
    eyebrow: 'Ski · all levels',
    description: 'Personalized ski instruction, from your first turns to advanced on-piste technique. Learn at your own pace with an instructor focused on your development.',
    cta: 'Book Ski Lesson',
    points: ['2 hours, 3 hours or full day', 'Up to 6 participants of similar ability', 'Adults & children aged 7+', 'Meeting point agreed in Gudauri'],
    fromPrice: PRIVATE_PRICES['2h'][0],
    fromLabel: 'per lesson',
  },
  {
    id: 'snowboard',
    name: 'Private Snowboard Lesson',
    short: 'Private Snowboard',
    eyebrow: 'Snowboard · all levels',
    description: 'Develop balance, control and confidence on the board through personalized instruction adapted to your experience and riding goals.',
    cta: 'Book Snowboard Lesson',
    points: ['2 hours, 3 hours or full day', 'Up to 4 participants of similar ability', 'Adults & children aged 7+', 'Meeting point agreed in Gudauri'],
    fromPrice: PRIVATE_PRICES['2h'][0],
    fromLabel: 'per lesson',
  },
  {
    id: 'kids-private',
    name: 'Kids Private Lesson',
    short: 'Kids Private',
    eyebrow: 'Kids · ski or snowboard',
    description: 'Patient, age-appropriate instruction that helps children develop confidence, balance and fundamental snow sports skills through engaging, structured learning.',
    cta: 'Book Kids Lesson',
    points: ['2 or 3 hours', 'Skiing from age 3, snowboarding from age 7', 'Ages 3–4: one child per instructor', 'Siblings of similar ability may share'],
    fromPrice: PRIVATE_PRICES['2h'][0],
    fromLabel: 'per lesson',
  },
  {
    id: 'kids-group',
    name: 'Kids Ski Group',
    short: 'Kids Ski Group',
    eyebrow: 'Kids 5–12 · ski course',
    description: 'A structured multi-day ski program for children, combining skill development, confidence building and an enjoyable small-group learning experience.',
    cta: 'Book Kids Ski Group',
    points: ['Ages 5–12', '3–6 mornings, 10:00–13:00', 'Max 6 children per instructor', 'Runs with a minimum of 3 children'],
    fromPrice: KIDS_GROUP.prices[3],
    fromLabel: 'per child, full course',
  },
]

export const LEVELS: { id: LevelId; label: string; note: string }[] = [
  { id: 'first-time',   label: 'First time',   note: 'No previous skiing or snowboarding experience.' },
  { id: 'beginner',     label: 'Beginner',     note: 'Learning basic stopping, turning and speed control.' },
  { id: 'intermediate', label: 'Intermediate', note: 'Controlled turns on groomed slopes; improving technique.' },
  { id: 'advanced',     label: 'Advanced',     note: 'Confident on challenging groomed terrain; technical refinement.' },
]


/** Private lessons can be booked on consecutive days. */
export const MAX_LESSON_DAYS = 7

/** Season window (confirmed by the owner 2026-12-04): 20 December – 19 April.
 *  Requested lesson dates must fall inside it; actual operation still depends on snow and lifts. */
export const SEASON = {
  /** MM-DD, inclusive. The window wraps over New Year. */
  start: '12-20',
  end: '04-19',
  label: '20 December – 19 April',
  short: '20 Dec – 19 Apr',
  note: 'Lessons run from 20 December to 19 April, depending on snow conditions and resort operations.',
}

/** Booking terms — confirmed by the owner 2026-12-03. */
export const BOOKING_TERMS = {
  depositRate: 0.3,
  cancellationHours: 72,
  payment: '30% deposit after we confirm availability, via a secure payment link. The remaining 70% is paid on the day of your first lesson.',
  cancellation: 'Cancel more than 72 hours before your first lesson for a full refund of your deposit. Within 72 hours the deposit is non-refundable.',
  weather: 'If the lifts are closed because of weather, we move your lesson to another day or refund your deposit.',
}

/** Additional services we can arrange — quoted separately, never added to the lesson price. */
export const EXTRAS: { id: ExtraId; label: string }[] = [
  { id: 'transfer', label: 'Transfer from Tbilisi' },
  { id: 'rental',   label: 'Equipment rental' },
  { id: 'liftpass', label: 'Lift pass assistance' },
]

/** PROVISIONAL — current rule: mandatory for children, recommended for adults. */
export const HELMET_POLICY = 'Helmets are mandatory for all children during lessons and strongly recommended for adults.'

export const WHATSAPP_URL = 'https://wa.me/995511502289'

export const MIN_PRICE = PRIVATE_PRICES['2h'][0]

export function formatMoney(n: number): string {
  const opts = Number.isInteger(n) ? { maximumFractionDigits: 0 } : { minimumFractionDigits: 2, maximumFractionDigits: 2 }
  return `${n.toLocaleString('en-US', opts)} ${CURRENCY}`
}
