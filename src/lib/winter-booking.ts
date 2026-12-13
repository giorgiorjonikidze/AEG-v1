// Winter lesson booking: pricing + business-rule validation.
// Shared by the booking form (live summary) and /api/enquiry (server-side
// re-validation and price recalculation — the client price is never trusted).

import {
  BOOKING_TERMS, DURATIONS, EXTRAS, KIDS_GROUP, KIDS_PRIVATE, LESSON_HOURS, LEVELS,
  MAX_LESSON_DAYS, BEGINNER_GROUP, PRIVATE_PRICES, PRIVATE_RULES, PRIVATE_TIERS, SEASON, SERVICES, INSTRUCTORS, LESSON_LANGUAGES, instructorLabel,
  formatMoney, DISPLAY_CURRENCIES,
  type Discipline, type DurationId, type ExtraId, type LevelId, type Mornings, type ServiceId, type LessonLanguage, type DisplayCurrency,
} from '@/data/winter'

export interface WinterBooking {
  service: ServiceId
  /** Kids Private only. */
  discipline?: Discipline
  /** Private lessons only. */
  duration?: DurationId
  /** Kids Ski Group only. */
  mornings?: Mornings
  people: number
  /** Kids Private / Kids Ski Group: one age per child. */
  childAges?: number[]
  /** ISO date (YYYY-MM-DD). */
  startDate: string
  /** Private lessons: consecutive lesson days. Kids group: ignored (= mornings). */
  days: number
  level: LevelId
  mixedLevels?: boolean
  /** Private lessons: start hour of each lesson on a lesson day (e.g. [10, 14]). Same times every day. */
  slots?: number[]
  meetingPoint?: string
  extras?: ExtraId[]
  /** Private ski/snowboard: ages of any participants under 18 (each must meet the minimum age). */
  minorAges?: number[]
  /** Optional preferences — subject to availability. Instructor id from INSTRUCTORS. */
  instructorPref?: string
  languagePref?: LessonLanguage
  /** Currency the client viewed prices in (display preference only; prices stay in GEL). */
  currency?: DisplayCurrency
  /** Total shown to the customer — must match the server's own calculation. */
  quotedTotal?: number
}

export interface WinterQuote {
  total: number
  /** Private lessons: price per lesson day for the group. */
  dailyPrice?: number
  /** Private lessons with 2+ people. */
  perPerson?: number
  /** Kids Ski Group: course price per child. */
  perChild?: number
  /** Beginner group: price per person per lesson. */
  perPersonLesson?: number
  /** Private lessons: price of one lesson and number of lessons per day. */
  pricePerLesson?: number
  lessonsPerDay?: number
  /** Private lessons: lessons per day × days. */
  totalLessons?: number
  deposit: number
  balance: number
  days: number
  endDate: string
}

const round2 = (n: number) => Math.round(n * 100) / 100

/** Possible start hours for a lesson of this length within LESSON_HOURS. */
export function slotStarts(d: DurationId): number[] {
  const h = DURATIONS[d].hours
  const out: number[] = []
  for (let s = LESSON_HOURS.open; s + h <= LESSON_HOURS.close; s++) out.push(s)
  return out
}

const hh = (n: number) => `${String(n).padStart(2, '0')}:00`
export function slotLabel(start: number, d: DurationId): string {
  return `${hh(start)}–${hh(start + DURATIONS[d].hours)}`
}

/** True when two lessons of length d starting at a and b would overlap. */
export function slotsOverlap(a: number, b: number, d: DurationId): boolean {
  return Math.abs(a - b) < DURATIONS[d].hours
}

export function isPrivate(s: ServiceId): boolean {
  return s === 'ski' || s === 'snowboard' || s === 'kids-private'
}

/** Lessons booked by consecutive days (private lessons and the beginner group). */
export function hasLessonDays(s: ServiceId): boolean {
  return isPrivate(s) || s === 'beginner-group'
}

export function disciplineOf(b: Pick<WinterBooking, 'service' | 'discipline'>): Discipline {
  if (b.service === 'snowboard') return 'snowboard'
  if (b.service === 'kids-private') return b.discipline === 'snowboard' ? 'snowboard' : 'ski'
  return 'ski'
}

/** Max participants for the current selection (ages 3–4 in Kids Private → 1). */
export function maxPeople(b: Pick<WinterBooking, 'service' | 'discipline' | 'childAges'>): number {
  switch (b.service) {
    case 'ski':       return PRIVATE_RULES.ski.maxPeople
    case 'snowboard': return PRIVATE_RULES.snowboard.maxPeople
    case 'kids-group': return KIDS_GROUP.maxChildrenPerInstructor
    case 'beginner-group': return BEGINNER_GROUP.maxPerRequest
    case 'kids-private': {
      const d = KIDS_PRIVATE.disciplines[disciplineOf(b)]
      const hasToddler = (b.childAges ?? []).some(a => Number.isFinite(a) && a <= KIDS_PRIVATE.oneToOneMaxAge)
      return hasToddler ? 1 : d.maxChildren
    }
  }
}

export function allowedDurations(s: ServiceId): DurationId[] {
  if (s === 'kids-private') return KIDS_PRIVATE.durations
  if (s === 'kids-group' || s === 'beginner-group') return []
  return ['2h', '3h', 'full']
}

export function ageRange(b: Pick<WinterBooking, 'service' | 'discipline'>): [number, number] | null {
  if (b.service === 'kids-group') return [KIDS_GROUP.minAge, KIDS_GROUP.maxAge]
  if (b.service === 'kids-private') return [KIDS_PRIVATE.disciplines[disciplineOf(b)].minAge, KIDS_PRIVATE.maxAge]
  return null
}

export function addDays(iso: string, n: number): string {
  const d = new Date(iso + 'T12:00:00Z')
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

export function inSeason(iso: string): boolean {
  const md = iso.slice(5, 10)
  return md >= SEASON.start || md <= SEASON.end
}

/**
 * Where we are in the winter cycle, for site-wide promotion:
 * 'pre'  = pre-season booking window (SEASON.promoFrom up to the day before SEASON.start)
 * 'open' = lessons running (SEASON.start – SEASON.end)
 * null   = off-season, nothing promoted.
 */
export type WinterPhase = 'pre' | 'open' | null
export function winterPhase(iso: string = tbilisiToday()): WinterPhase {
  if (inSeason(iso)) return 'open'
  const md = iso.slice(5, 10)
  return md >= SEASON.promoFrom && md < SEASON.start ? 'pre' : null
}

/** First and last bookable day (ISO) of the current season, or of the next one when off-season. */
export function seasonWindow(today: string): { start: string; end: string } {
  const y = Number(today.slice(0, 4))
  const md = today.slice(5, 10)
  if (md <= SEASON.end) return { start: `${y - 1}-${SEASON.start}`, end: `${y}-${SEASON.end}` }
  return { start: `${y}-${SEASON.start}`, end: `${y + 1}-${SEASON.end}` }
}

export function prettyDate(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return ''
  return new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
}

/** Today's date in Tbilisi (YYYY-MM-DD). */
export function tbilisiToday(): string {
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tbilisi', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
  } catch {
    return new Date().toISOString().slice(0, 10)
  }
}

/** Price only — null when the selection is incomplete or invalid. */
export function quote(b: WinterBooking): WinterQuote | null {
  const svc = b.service
  if (svc === 'kids-group') {
    const per = b.mornings ? KIDS_GROUP.prices[b.mornings] : undefined
    if (!per || b.people < 1 || b.people > KIDS_GROUP.maxChildrenPerInstructor) return null
    const total = per * b.people
    const deposit = round2(total * BOOKING_TERMS.depositRate)
    const days = b.mornings!
    return { total, perChild: per, deposit, balance: round2(total - deposit), days, endDate: b.startDate ? addDays(b.startDate, days - 1) : '' }
  }
  if (svc === 'beginner-group') {
    if (b.people < 1 || b.people > BEGINNER_GROUP.maxPerRequest) return null
    const days = Math.max(1, Math.min(MAX_LESSON_DAYS, Math.floor(b.days || 1)))
    const per = BEGINNER_GROUP.pricePerPerson
    const total = per * b.people * days
    const deposit = BEGINNER_GROUP.depositPerPerson * b.people * days
    return {
      total, perPersonLesson: per, dailyPrice: per * b.people, lessonsPerDay: 1, totalLessons: days, deposit, balance: round2(total - deposit), days,
      endDate: b.startDate ? addDays(b.startDate, days - 1) : '',
    }
  }
  if (!b.duration || !allowedDurations(svc).includes(b.duration)) return null
  if (b.people < 1 || b.people > maxPeople(b)) return null
  const tier = PRIVATE_TIERS.findIndex(t => b.people >= t.min && b.people <= t.max)
  if (tier < 0) return null
  const days = Math.max(1, Math.min(MAX_LESSON_DAYS, Math.floor(b.days || 1)))
  const lessonsPerDay = Math.max(1, b.slots?.length ?? 1)
  const pricePerLesson = PRIVATE_PRICES[b.duration][tier]
  const dailyPrice = pricePerLesson * lessonsPerDay
  const total = dailyPrice * days
  const deposit = round2(total * BOOKING_TERMS.depositRate)
  return {
    total, dailyPrice, pricePerLesson, lessonsPerDay, totalLessons: lessonsPerDay * days, deposit, balance: round2(total - deposit), days,
    perPerson: b.people > 1 ? round2(total / b.people) : undefined,
    endDate: b.startDate ? addDays(b.startDate, days - 1) : '',
  }
}

export type WinterErrors = Partial<Record<'service' | 'discipline' | 'duration' | 'people' | 'ages' | 'date' | 'days' | 'level' | 'schedule' | 'extras' | 'price' | 'prefs', string>>

export function validateWinterBooking(b: WinterBooking, today: string): { errors: WinterErrors; quote: WinterQuote | null } {
  const e: WinterErrors = {}
  const svc = SERVICES.find(s => s.id === b.service)
  if (!svc) return { errors: { service: 'Please choose a lesson.' }, quote: null }

  if (b.service === 'kids-private' && b.discipline !== 'ski' && b.discipline !== 'snowboard') e.discipline = 'Please choose ski or snowboard.'

  if (b.service === 'kids-group') {
    if (!b.mornings || !KIDS_GROUP.mornings.includes(b.mornings)) e.duration = 'Please choose the course length.'
  } else if (b.service === 'beginner-group') {
    /* fixed 2 hours, 10:00–12:00 */
  } else if (!b.duration || !allowedDurations(b.service).includes(b.duration)) {
    e.duration = 'Please choose a supported lesson length.'
  }

  const max = maxPeople(b)
  if (!Number.isInteger(b.people) || b.people < 1) e.people = 'Please add at least one participant.'
  else if (b.people > max) e.people = b.service === 'kids-private' && max === 1
    ? `Children aged ${KIDS_PRIVATE.oneToOneMaxAge} or younger have one instructor each — please book one child per lesson.`
    : `This lesson takes up to ${max} participants.`

  const range = ageRange(b)
  if (range) {
    const ages = b.childAges ?? []
    if (ages.length !== b.people || ages.some(a => !Number.isInteger(a))) e.ages = "Please add each child's age."
    else {
      const bad = ages.find(a => a < range[0] || a > range[1])
      if (bad !== undefined) {
        e.ages = b.service === 'kids-private' && disciplineOf(b) === 'snowboard' && bad < range[0]
          ? `Snowboard lessons start from age ${range[0]}. Younger children can book a ski lesson.`
          : `This lesson is for children aged ${range[0]}–${range[1]}.`
      }
    }
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.startDate || '') || Number.isNaN(Date.parse(b.startDate))) e.date = 'Please choose a start date.'
  else if (b.startDate < today) e.date = 'Please choose a date in the future.'
  else if (!inSeason(b.startDate)) e.date = `Lessons run ${SEASON.label}, subject to snow and resort operations.`

  if (hasLessonDays(b.service)) {
    if (!Number.isInteger(b.days) || b.days < 1 || b.days > MAX_LESSON_DAYS) e.days = `Choose 1–${MAX_LESSON_DAYS} lesson days.`
  }

  const days = b.service === 'kids-group' ? (b.mornings ?? 0) : b.days
  if (!e.date && !e.days && days > 0 && !inSeason(addDays(b.startDate, days - 1))) e.date = `Your last lesson day falls outside the season (${SEASON.label}).`

  if (!LEVELS.some(l => l.id === b.level)) e.level = 'Please choose an experience level.'
  else if (b.service === 'kids-group' && b.level === 'advanced') e.level = 'Kids Ski Groups are for first-time to intermediate skiers.'
  else if (b.service === 'beginner-group' && b.level !== 'first-time') e.level = 'The beginner group is for first-time skiers. For other levels, choose a private lesson.'

  if (isPrivate(b.service)) {
    const slots = b.slots ?? []
    if (!b.duration || e.duration) { /* reported above */ }
    else if (!Array.isArray(slots) || slots.length === 0) e.schedule = 'Please choose a lesson time.'
    else {
      const starts = slotStarts(b.duration)
      const sorted = [...slots].sort((x, y) => x - y)
      if (slots.some(s => !Number.isInteger(s) || !starts.includes(s))) e.schedule = `Lessons run between ${hh(LESSON_HOURS.open)} and ${hh(LESSON_HOURS.close)}.`
      else if (new Set(slots).size !== slots.length || sorted.some((s, i) => i > 0 && slotsOverlap(sorted[i - 1], s, b.duration!))) e.schedule = 'Lesson times on the same day cannot overlap.'
      else if (b.duration === 'full' && slots.length > 1) e.schedule = 'Choose one full-day time.'
    }
  }

  if (b.service === 'ski' || b.service === 'snowboard') {
    const m = b.minorAges ?? []
    const min = PRIVATE_RULES[b.service].minAge
    if (!Array.isArray(m) || m.length > b.people) e.ages = 'Please check the ages of participants under 18.'
    else if (m.some(a => !Number.isInteger(a))) e.ages = 'Please add the age of each participant under 18.'
    else if (m.some(a => a < min || a > 17)) e.ages = `Participants under 18 must be aged ${min}–17 for this lesson. Younger children can book a Kids Private lesson.`
  }

  if (b.languagePref !== undefined && !LESSON_LANGUAGES.includes(b.languagePref)) e.prefs = 'Unknown lesson language.'
  if (b.currency !== undefined && !DISPLAY_CURRENCIES.some(c => c.id === b.currency)) e.prefs = 'Unknown currency.'
  if (b.instructorPref) {
    const ins = INSTRUCTORS.find(i => i.id === b.instructorPref)
    if (!ins) e.prefs = 'Unknown instructor.'
    else if (b.service !== 'kids-group' && !ins.disciplines.includes(disciplineOf(b))) e.prefs = `${ins.name} does not teach this discipline.`
    else if (b.languagePref && !ins.languages.includes(b.languagePref)) e.prefs = `${ins.name} does not teach in ${b.languagePref}.`
  }

  if (b.extras && (!Array.isArray(b.extras) || b.extras.some(x => !EXTRAS.some(o => o.id === x)))) e.extras = 'Unknown additional service.'

  const q = Object.keys(e).length ? null : quote(b)
  if (q && b.quotedTotal !== undefined && Math.abs(b.quotedTotal - q.total) > 0.001) {
    e.price = 'Prices have changed — please review your booking summary and send again.'
  }
  return { errors: e, quote: Object.keys(e).length ? null : q }
}

/** Human-readable rows for the business email (built from validated data only). */
export function bookingRows(b: WinterBooking, q: WinterQuote): Array<[string, string]> {
  const svc = SERVICES.find(s => s.id === b.service)!
  const rows: Array<[string, string]> = [['Lesson', svc.name]]
  if (b.service === 'kids-private') rows.push(['Discipline', disciplineOf(b) === 'ski' ? 'Ski' : 'Snowboard'])
  if (b.service === 'kids-group') {
    rows.push(['Course', `${b.mornings} mornings · ${KIDS_GROUP.time}`])
    rows.push(['Children', String(b.people)])
  } else if (b.service === 'beginner-group') {
    rows.push(['Length', `${BEGINNER_GROUP.hours} hours (ski)`])
    rows.push(['Participants', String(b.people)])
    rows.push(['Lesson days', `${q.days} (consecutive)`])
    rows.push(['Lesson time', BEGINNER_GROUP.time])
  } else {
    rows.push(['Length', `${DURATIONS[b.duration!].label}${b.duration === 'full' ? ` (${DURATIONS.full.note})` : ''}`])
    rows.push(['Participants', String(b.people)])
    rows.push(['Lesson days', `${q.days} (consecutive)`])
    const times = [...(b.slots ?? [])].sort((x, y) => x - y).map(s => slotLabel(s, b.duration!))
    rows.push([times.length > 1 ? `Lesson times (${times.length} per day)` : 'Lesson time', times.join(', ') || '—'])
  }
  if (b.childAges?.length) rows.push(["Children's ages", b.childAges.join(', ')])
  if (b.minorAges?.length) rows.push(['Participants under 18 (ages)', b.minorAges.join(', ')])
  if (q.totalLessons !== undefined) rows.push(['Total lessons', `${q.totalLessons} (${q.lessonsPerDay} per day × ${q.days} day${q.days > 1 ? 's' : ''})`])
  const ins = INSTRUCTORS.find(i => i.id === b.instructorPref)
  if (ins) rows.push(['Preferred instructor', instructorLabel(ins)])
  if (b.languagePref) rows.push(['Preferred language', b.languagePref])
  rows.push(['Start date', prettyDate(b.startDate)])
  if (q.days > 1) rows.push(['End date', prettyDate(q.endDate)])
  rows.push(['Level', `${LEVELS.find(l => l.id === b.level)?.label ?? b.level}${b.mixedLevels ? ' (mixed levels in group)' : ''}`])
  rows.push(['Meeting point', b.service === 'beginner-group' ? `At ${BEGINNER_GROUP.meetingPoint}` : (b.meetingPoint ?? '').trim().slice(0, 200) || 'To be agreed'])
  rows.push(['Extras (quote separately)', (b.extras ?? []).map(x => EXTRAS.find(o => o.id === x)?.label).filter(Boolean).join(', ') || 'None'])
  if (q.pricePerLesson !== undefined) rows.push(['Price per lesson (whole group)', formatMoney(q.pricePerLesson)])
  if (q.dailyPrice !== undefined && q.days > 1) rows.push(['Price per day (all lessons)', formatMoney(q.dailyPrice)])
  if (q.perChild !== undefined) rows.push(['Price per child (course)', formatMoney(q.perChild)])
  if (q.perPersonLesson !== undefined) rows.push(['Price per person per lesson', formatMoney(q.perPersonLesson)])
  rows.push(['Total', formatMoney(q.total)])
  rows.push([b.service === 'beginner-group' ? `Deposit (${formatMoney(BEGINNER_GROUP.depositPerPerson)} per person per lesson)` : `Deposit ${Math.round(BOOKING_TERMS.depositRate * 100)}%`, formatMoney(q.deposit)])
  rows.push(['Balance on the day', formatMoney(q.balance)])
  if (b.currency && b.currency !== 'GEL') rows.push(['Viewed prices in', `${b.currency} — confirm the ${b.currency} amount at the exchange rate of the day`])
  return rows
}
