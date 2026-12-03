// Winter — Gudauri ski & snowboard lessons (own instructor team).
// Prices in GEL, per instructor, for the whole group (not per person).
// Group-size tiers: 1 / 2 / 3–4 / 5–6. Decided 2026-12-03 ("same as the market for now").

export type LessonKind = 'ski' | 'snowboard' | 'kids-private' | 'kids-group'
export type LessonDuration = '2h' | '3h' | 'full'

export const DURATIONS: { id: LessonDuration; label: string; short: string; note: string }[] = [
  { id: '2h',   label: '2 hours',  short: '2 h',      note: 'Ideal first lesson or a quick technique session' },
  { id: '3h',   label: '3 hours',  short: '3 h',      note: 'Half a day — time to practise and progress' },
  { id: 'full', label: 'Full day', short: 'Full day', note: '6 hours including a 1-hour lunch break' },
]

/** Group-size tiers. `max` is inclusive. */
export const TIERS = [
  { label: '1 person',     min: 1, max: 1 },
  { label: '2 people',     min: 2, max: 2 },
  { label: '3–4 people',   min: 3, max: 4 },
  { label: '5–6 people',   min: 5, max: 6 },
] as const

/** Total price for the group, by duration → tier index. */
export const PRIVATE_PRICES: Record<LessonDuration, [number, number, number, number]> = {
  '2h':   [285, 420, 555, 660],
  '3h':   [420, 560, 780, 915],
  'full': [790, 1025, 1320, 1500],
}

/** Kids group: price per child, by number of mornings (3 h each, 10:00–13:00). */
export const KIDS_GROUP_PRICES: Record<3 | 4 | 5 | 6, number> = { 3: 570, 4: 740, 5: 900, 6: 1050 }

export const DEPOSIT_RATE = 0.3

export interface LessonPackage {
  kind: LessonKind
  name: string
  eyebrow: string
  description: string
  image: string
  imageAlt: string
  /** Max participants per instructor. */
  maxPeople: number
  ages: string
  points: string[]
}

export const PACKAGES: LessonPackage[] = [
  {
    kind: 'ski',
    name: 'Private Ski Lesson',
    eyebrow: 'Ski · all levels',
    description: 'One instructor, your own pace. From your first turns on the beginner slope to carving and off-piste technique.',
    image: '/images/activities/winter.jpg',
    imageAlt: 'Skier on a snowy slope',
    maxPeople: 6,
    ages: 'Adults & children 7+',
    points: ['2 h, 3 h or full day', 'Up to 6 people of the same level', 'Meet anywhere in Gudauri'],
  },
  {
    kind: 'snowboard',
    name: 'Private Snowboard Lesson',
    eyebrow: 'Snowboard · all levels',
    description: 'Learn to link turns, ride confidently on red runs or take your riding into the powder — with a coach focused only on you.',
    image: '/images/activities/winter.jpg',
    imageAlt: 'Snowy mountain slope',
    maxPeople: 4,
    ages: 'Adults & children 7+',
    points: ['2 h, 3 h or full day', 'Up to 4 people of the same level', 'Meet anywhere in Gudauri'],
  },
  {
    kind: 'kids-private',
    name: 'Kids Private Lesson',
    eyebrow: 'Kids 3–12 · ski or snowboard',
    description: 'Patient, playful one-to-one coaching for young skiers. Short sessions that keep little ones warm, safe and smiling.',
    image: '/images/activities/winter.jpg',
    imageAlt: 'Snow-covered slope',
    maxPeople: 6,
    ages: 'Ages 3–12 (snowboard from 7)',
    points: ['2 h or 3 h', 'Ages 3–4: one child per instructor', 'Siblings of the same level can share'],
  },
  {
    kind: 'kids-group',
    name: 'Kids Ski Group',
    eyebrow: 'Kids 5–12 · ski course',
    description: 'A multi-morning ski course in a small group of children at the same level. Fun, structured progress — and free mornings for parents.',
    image: '/images/activities/winter.jpg',
    imageAlt: 'Snowy mountain slope',
    maxPeople: 6,
    ages: 'Ages 5–12',
    points: ['3, 4, 5 or 6 mornings, 10:00–13:00', 'Max 6 children per instructor', 'Groups run with at least 3 children'],
  },
]

export const LEVELS = [
  { id: 'first-timer',  label: 'First timer',  note: 'Never skied / snowboarded before' },
  { id: 'beginner',     label: 'Beginner',     note: 'Can stop and turn on green/blue runs' },
  { id: 'intermediate', label: 'Intermediate', note: 'Comfortable on blue, starting on red' },
  { id: 'advanced',     label: 'Advanced',     note: 'Red & black runs, want off-piste or technique' },
] as const

export function tierIndex(people: number): number {
  return TIERS.findIndex(t => people >= t.min && people <= t.max)
}

export function lessonPrice(kind: LessonKind, opts: { duration: LessonDuration; people: number; mornings: 3 | 4 | 5 | 6 }): number {
  if (kind === 'kids-group') return KIDS_GROUP_PRICES[opts.mornings] * opts.people
  const i = tierIndex(opts.people)
  return i < 0 ? 0 : PRIVATE_PRICES[opts.duration][i]
}

export function formatGel(n: number): string {
  return `${n.toLocaleString('en-US')} ₾`
}
