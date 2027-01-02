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

/** Full day = 10:00–17:00: 6 h instruction + 1 h break (owner decision 2026-12-04). Fixed time, no slot choice. */
export const FULL_DAY = { totalHours: 7, instructionHours: 6, breakHours: 1 } as const

export const DURATIONS: Record<DurationId, { label: string; note: string; hours: number }> = {
  '2h':   { label: '2 hours',  note: 'A focused first lesson or technique session', hours: 2 },
  '3h':   { label: '3 hours',  note: 'Time to practise and progress', hours: 3 },
  'full': { label: 'Full day', note: `10:00–17:00, ${FULL_DAY.instructionHours} h instruction + ${FULL_DAY.breakHours} h break`, hours: FULL_DAY.totalHours },
}

/** Lessons run between these hours (24h clock, Tbilisi time). Start times are on the hour. */
export const LESSON_HOURS = { open: 10, close: 17 } as const

/** Private-lesson group-size tiers (inclusive). */
export const PRIVATE_TIERS = [
  { min: 1, max: 1, label: '1' },
  { min: 2, max: 2, label: '2' },
  { min: 3, max: 3, label: '3' },
  { min: 4, max: 4, label: '4' },
  { min: 5, max: 5, label: '5' },
  { min: 6, max: 6, label: '6' },
] as const

/** Price per lesson day for the WHOLE group (instructor service), by duration → tier (1–6 people).
 *  2026-12-04: every price lowered by 10 GEL (owner decision).
 *  2026-12-09: tiers split per person; 1–3 unchanged, 4/5/6 raised (owner decision,
 *  after comparing with Plan Georgia and another Gudauri school — still below both).
 *  2026-12-27: every tier set 10 GEL below skigudauri.ge (owner decision); 4 = 3 and 6 = 5 people.
 *  2026-12-27: prices ending in 5 rounded down to the nearest 10 (owner decision). */
export const PRIVATE_PRICES: Record<DurationId, [number, number, number, number, number, number]> = {
  '2h':   [270, 410, 540, 620, 690, 750],
  '3h':   [410, 550, 770, 900, 1000, 1080],
  'full': [780, 1010, 1310, 1310, 1490, 1490],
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
  /** New courses start every Saturday (0 = Sunday … 6 = Saturday), on consecutive mornings. */
  startWeekday: 6,
  /** MM-DD: the last Saturday start of the season is on or before this day (groups run until the end of March). */
  lastStart: '03-31',
  startNote: 'New courses start every Saturday until the end of March.',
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
  durations: ['2h', '3h', 'full'] as DurationId[],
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
    description: 'From your first turns to advanced on-piste technique, at your own pace.',
    cta: 'Book Ski Lesson',
    points: ['2 h, 3 h or full day', 'Up to 6 people', 'Ages 7+'],
    fromPrice: PRIVATE_PRICES['2h'][0],
    fromLabel: '/ lesson for 1 person',
  },
  {
    id: 'snowboard',
    name: 'Private Snowboard Lesson',
    short: 'Private Snowboard',
    eyebrow: 'Snowboard · all levels',
    description: 'Balance, control and confident turns on the board, adapted to your level.',
    cta: 'Book Snowboard Lesson',
    points: ['2 h, 3 h or full day', 'Up to 4 people', 'Ages 7+'],
    fromPrice: PRIVATE_PRICES['2h'][0],
    fromLabel: '/ lesson for 1 person',
  },
  {
    id: 'kids-private',
    name: 'Kids Private Lesson',
    short: 'Kids Private',
    eyebrow: 'Kids · ski or snowboard',
    description: 'Patient, playful one-to-one coaching that builds confidence and basic skills.',
    cta: 'Book Kids Lesson',
    points: ['2 h, 3 h or full day', 'Ski from 3, snowboard from 7', 'Ages 3–4: one child per instructor'],
    fromPrice: PRIVATE_PRICES['2h'][0],
    fromLabel: '/ lesson for 1 child',
  },
  {
    id: 'kids-group',
    name: 'Kids Ski Group',
    short: 'Kids Ski Group',
    eyebrow: 'Kids 5–12 · ski course',
    description: 'A multi-morning ski course in a small group of children at a similar level.',
    cta: 'Book Kids Ski Group',
    points: ['Ages 5–12', 'Starts every Saturday', '3–6 mornings, 10:00–13:00'],
    fromPrice: KIDS_GROUP.prices[3],
    fromLabel: '/ child, full course',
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
  /** MM-DD: from this day the site starts promoting the coming season (pre-season booking). */
  promoFrom: '11-01',
  label: '20 December – 19 April',
  short: '20 Dec – 19 Apr',
  note: 'Lessons run from 20 December to 19 April, depending on snow conditions and resort operations.',
}

/** Booking terms — owner decision 2026-12-26: no deposit and no advance payment, so no cancellation
 *  or refund rules. The full price is paid on the day. */
export const BOOKING_TERMS = {
  payment: 'There is no deposit and no advance payment. Your booking is confirmed once we confirm the instructor, date and time to you in writing. The full lesson price is paid on the day, before the lesson starts, in cash to your instructor (GEL, or the equivalent in USD or EUR).',
  rescheduling: 'Need a different date or time? Just message us and we move your lesson, subject to instructor availability. If your plans change, please let us know as early as possible so we can free the instructor.',
  lateness: 'Please be at the meeting point 10 minutes early. Lessons end at the booked time even if you arrive late, and time spent waiting in lift queues or taking a child to the toilet or back to parents counts as lesson time.',
  weather: 'If the resort or the lifts needed for your lesson are closed, or your instructor decides conditions are unsafe, we cancel the lesson at no cost to you or move it to a new date. If the lifts are open and conditions are safe, lessons go ahead in snow, cold or wind.',
  changes: 'The number of participants cannot be changed after your booking is confirmed. Please check dates, times, group size and lesson length when we confirm your booking.',
}

/** Additional services we can arrange — quoted separately, never added to the lesson price. */
export const EXTRAS: { id: ExtraId; label: string }[] = [
  { id: 'transfer', label: 'Transfer from Tbilisi' },
  { id: 'rental',   label: 'Equipment rental' },
  { id: 'liftpass', label: 'Lift pass assistance' },
]

/** Owner decision 2026-12-04. */
export const HELMET_POLICY = 'A properly fitted helmet is mandatory for every participant during lessons.'

export const WHATSAPP_URL = 'https://wa.me/995511502289'

export const MIN_PRICE = PRIVATE_PRICES['2h'][0]

export function formatMoney(n: number): string {
  const opts = Number.isInteger(n) ? { maximumFractionDigits: 0 } : { minimumFractionDigits: 2, maximumFractionDigits: 2 }
  return `${n.toLocaleString('en-US', opts)} ${CURRENCY}`
}

// ── Terms version (bump whenever the lesson terms page changes materially) ──
export const TERMS_VERSION = '2026-12-26'
/** Public URL of the lessons page (moved from /en/tours/winter on 2026-12-09; 301 in next.config). */
export const WINTER_PATH = '/en/tours/gudauri-ski-snowboard-lessons'
export const TERMS_PATH = `${WINTER_PATH}/terms`

/** PENDING business/accountant confirmation — accepted cash currencies and how USD/EUR are converted. */
/** Currencies a visitor can view prices in. GEL is the real price; EUR/USD are shown at the official NBG rate. */
export type DisplayCurrency = 'GEL' | 'EUR' | 'USD'
export const DISPLAY_CURRENCIES: { id: DisplayCurrency; symbol: string }[] = [
  { id: 'GEL', symbol: '₾' },
  { id: 'EUR', symbol: '€' },
  { id: 'USD', symbol: '$' },
]

export const PAYMENT_CURRENCIES = {
  accepted: ['GEL', 'USD', 'EUR'],
  /** null until confirmed — the terms then say the rate is confirmed in writing with the booking. */
  exchangeRateSource: null as string | null,
}

// ── Instructors (verified with the owner 2026-12-03; Maiko, Eka, Elene added 2026-12-26; no Georgian, no 'since' — owner decision 2026-12-26) ──
export type LessonLanguage = 'English' | 'Russian'
export interface WinterInstructor {
  id: string
  name: string
  photo: string
  /** CSS object-position for the 4:5 crop. */
  focus: string
  disciplines: Discipline[]
  certified: string
  since?: number
  languages: LessonLanguage[]
}
export const INSTRUCTORS: WinterInstructor[] = [
  { id: 'rezi',     name: 'Rezi',   photo: '/images/winter/instructors/rezi.jpg',     focus: '50% 18%', disciplines: ['ski', 'snowboard'], certified: 'Certified ski & snowboard instructor', languages: ['English', 'Russian'] },
  { id: 'elene',    name: 'Elene',  photo: '/images/winter/instructors/elene.jpg',    focus: '50% 45%', disciplines: ['ski'],              certified: 'Certified ski instructor', languages: ['English'] },
  { id: 'george-1', name: 'George', photo: '/images/winter/instructors/george-1.jpg', focus: '45% 38%', disciplines: ['ski', 'snowboard'], certified: 'Certified ski & snowboard instructor', languages: ['English'] },
  { id: 'eka',      name: 'Eka',    photo: '/images/winter/instructors/eka.jpg',      focus: '58% 38%', disciplines: ['ski'],              certified: 'Certified ski instructor', languages: ['English'] },
  { id: 'george-2', name: 'George', photo: '/images/winter/instructors/george-2.jpg', focus: '50% 30%', disciplines: ['ski', 'snowboard'], certified: 'Certified ski & snowboard instructor', languages: ['English', 'Russian'] },
  { id: 'maiko',    name: 'Maiko',  photo: '/images/winter/instructors/maiko.jpg',    focus: '53% 28%', disciplines: ['ski'],              certified: 'Certified ski instructor', languages: ['English'] },
  { id: 'tsotne',   name: 'Tsotne', photo: '/images/winter/instructors/tsotne.jpg',   focus: '72% 40%', disciplines: ['ski'],              certified: 'Certified ski instructor', languages: ['English'] },
]
export const LESSON_LANGUAGES: LessonLanguage[] = ['English', 'Russian']

/** Label that tells the two Georges apart in the preference dropdown. */
export function instructorLabel(i: WinterInstructor): string {
  const dup = INSTRUCTORS.filter(x => x.name === i.name).length > 1
  return dup ? `${i.name} (${i.languages.join(', ')})` : i.name
}

// ── Images. null = slot prepared, authentic photo still missing (see report). ──
export const WINTER_IMAGES: Record<'hero' | 'overview' | 'privateSki' | 'privateSnowboard' | 'kidsPrivate' | 'kidsGroup' | 'instruction' | 'finalCta', { src: string; alt: string; focus?: string } | null> = {
  hero:             { src: '/images/activities/winter.jpg', alt: 'Skier carving past snow-covered mountain cabins in winter' },
  overview:         null,
  privateSki:       null,
  privateSnowboard: null,
  kidsPrivate:      null,
  kidsGroup:        null,
  instruction:      null,
  finalCta:         { src: '/images/winter/final-cta.jpg', alt: '', focus: '50% 78%' },
}
