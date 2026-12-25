// ── Tour Agreement: tailor-made programmes ───────────────────────────────────
// Private tours that are not on the website carry their full programme in the
// agreement itself: day-by-day itinerary, what is and is not included, and any
// payment / cancellation terms agreed with the client. A signing link points to
// one programme by id (`--programme <id>` in scripts/agreement-link.mjs).
//
// NO personal data here: this repository is public. Names, passports and
// contacts travel only in the encrypted signing link or the signed form.
// English text must stay WinAnsi-safe (the PDF uses Helvetica): no arrows/emoji.

import type { Block } from './agreement'

type L = { en: string; ka: string }
type Day = { title: L; text: L; night?: L }

export type Programme = {
  id: string
  /** Hotels only, no camping: drops the camping clauses and softens the risk wording. */
  hotelOnly?: boolean
  days: Day[]
  included: { en: string[]; ka: string[] }
  notIncluded: { en: string[]; ka: string[] }
  /** Optional extras offered on request (shown after "Not included"). */
  options?: L[]
  /** When the second payment is due (Section 3 table). */
  secondDue?: L
  /** 7.1 without the sentence on what the insurance must cover. */
  shortInsurance?: boolean
  /** Section 3 shows only the deposit and the totals for the group, not the payment schedule. */
  depositOnly?: boolean
  /** Replaces the standard cancellation table in 4.1: rows of [notice, Company keeps, refund]. */
  cancellation?: { en: string[][]; ka: string[][] }
  /** Extra clauses added at the end of Section 4 (numbered 4.8, 4.9, ...). */
  extraCancel?: Array<{ bold: L; text: L }>
}

const KAKHETI_4X4_2027_05: Programme = {
  id: 'kakheti-4x4-2027-05',
  hotelOnly: true,
  depositOnly: true,
  shortInsurance: true,
  days: [
    {
      title: { en: 'Day 1, 13 May 2027 - Tbilisi to Kachreti through the colourful desert', ka: 'დღე 1, 13 მაისი 2027 - თბილისიდან კაჭრეთამდე, ფერადი უდაბნოს გავლით' },
      text: {
        en: 'Tbilisi - Rustavi - the striped, colourful hills - a reservoir - the steppe around Udabno - David Gareja cave monastery - Mughanlo - Kachreti. About 70 km of the route is off-road.',
        ka: 'თბილისი - რუსთავი - ზოლიანი, ფერადი მთები - წყალსაცავი - უდაბნოს ველები - დავით გარეჯის სამონასტრო კომპლექსი - მუღანლო - კაჭრეთი. მარშრუტის დაახლოებით 70 კმ გზის გარეშე მონაკვეთია.',
      },
      night: { en: 'Ambassadori Kachreti Golf Resort, Kachreti', ka: 'Ambassadori Kachreti Golf Resort, კაჭრეთი' },
    },
    {
      title: { en: 'Day 2, 14 May 2027 - Dali Reservoir and the Takhti-Tepa mud volcanoes', ka: 'დღე 2, 14 მაისი 2027 - დალის წყალსაცავი და თახტი-თეფას ტალახის ვულკანები' },
      text: {
        en: 'Vashlovani Protected Areas - Dali Reservoir - Takhti-Tepa mud volcanoes (a challenging off-road section). About 80-90 km of the route is off-road.',
        ka: 'ვაშლოვანის დაცული ტერიტორიები - დალის წყალსაცავი - თახტი-თეფას ტალახის ვულკანები (რთული გზის გარეშე მონაკვეთი). მარშრუტის დაახლოებით 80-90 კმ გზის გარეშე მონაკვეთია.',
      },
      night: { en: 'Lost Ridge Inn (inn and horse ranch), Kedeli, near Sighnaghi', ka: 'Lost Ridge Inn (სასტუმრო და ცხენების რანჩო), სოფელი კედელი, სიღნაღთან' },
    },
    {
      title: { en: 'Day 3, 15 May 2027 - Mijniskure and the birthday dinner at Tsinandali', ka: 'დღე 3, 15 მაისი 2027 - მიჯნისყური და იუბილეს ვახშამი წინანდალში' },
      text: {
        en: 'Vashlovani - Mijniskure, on the Alazani River at the border with Azerbaijan - the old Soviet military airfield - Tsinandali. About 8 hours on the road; arrival in Tsinandali by 17:00 at the latest. In the evening, the 50th birthday dinner at Tsinandali Estate.',
        ka: 'ვაშლოვანი - მიჯნისყური, მდინარე ალაზანზე, აზერბაიჯანის საზღვართან - ძველი საბჭოთა სამხედრო აეროდრომი - წინანდალი. გზაში დაახლოებით 8 საათი; წინანდალში ჩასვლა არაუგვიანეს 17:00 საათისა. საღამოს - 50 წლის იუბილეს ვახშამი წინანდლის მამულში.',
      },
      night: { en: 'Tsinandali Estate, A Radisson Collection Hotel, Tsinandali', ka: 'Tsinandali Estate, A Radisson Collection Hotel, წინანდალი' },
    },
    {
      title: { en: 'Day 4, 16 May 2027 - Telavi and the Tsiv-Gombori ridge to Tbilisi', ka: 'დღე 4, 16 მაისი 2027 - თელავი და ცივ-გომბორის ქედით თბილისამდე' },
      text: {
        en: 'Tsinandali - Alkhanaidze brewery in Telavi - off-road over the Tsiv-Gombori ridge (alpine zone) - Tbilisi. Arrival in Tbilisi in the afternoon or evening. End of the tour.',
        ka: 'წინანდალი - ალხანაიძის ლუდსახარში თელავში - გზის გარეშე მარშრუტი ცივ-გომბორის ქედზე (ალპური ზონა) - თბილისი. თბილისში ჩასვლა ნაშუადღევს ან საღამოს. ტურის დასასრული.',
      },
    },
  ],
  included: {
    en: [
      'Two Toyota 4Runners (2020 or newer) for self-driving',
      'Fuel for the whole tour',
      'An English-speaking guide in his own vehicle; his fuel and accommodation are covered',
      'Road service and support throughout the tour',
      'Three nights in the hotels listed above, two rooms each night, breakfast included',
      'Lunch boxes on tour days',
      'Wine tasting',
      'The 50th birthday dinner at Tsinandali Estate (Day 3)',
      'Entry permits for the Vashlovani Protected Areas',
    ],
    ka: [
      'ორი Toyota 4Runner (2020 წლის ან უფრო ახალი) თვითმართვისთვის',
      'საწვავი მთელი ტურის განმავლობაში',
      'ინგლისურენოვანი გიდი საკუთარი ავტომობილით; მისი საწვავი და საცხოვრებელი ფასში შედის',
      'გზის მომსახურება და მხარდაჭერა მთელი ტურის განმავლობაში',
      'სამი ღამე ზემოთ ჩამოთვლილ სასტუმროებში, ყოველ ღამე ორი ოთახი, საუზმით',
      'სადილის ყუთები (lunch box) ტურის დღეებში',
      'ღვინის დეგუსტაცია',
      '50 წლის იუბილეს ვახშამი წინანდლის მამულში (დღე 3)',
      'ვაშლოვანის დაცული ტერიტორიების საშვები',
    ],
  },
  notIncluded: {
    en: [
      'International flights, and transfers between the airport and Tbilisi',
      'Accommodation in Tbilisi before and after the tour (arrival 12 May, departure 17 May)',
      'Travel and medical insurance (see Section 7)',
      'Meals and drinks not listed above, and personal expenses',
      'Tips',
    ],
    ka: [
      'საერთაშორისო ავიაბილეთები და ტრანსფერი აეროპორტსა და თბილისს შორის',
      'საცხოვრებელი თბილისში ტურამდე და ტურის შემდეგ (ჩამოსვლა 12 მაისს, გამგზავრება 17 მაისს)',
      'სამოგზაურო და სამედიცინო დაზღვევა (იხ. მე-7 მუხლი)',
      'ზემოთ ჩამოუთვლელი კვება და სასმელი, პირადი ხარჯები',
      'გასამრჯელო (tips)',
    ],
  },
  secondDue: { en: '60 days (2 months) before the tour starts', ka: 'ტურის დაწყებამდე 60 დღით (2 თვით) ადრე' },
  cancellation: {
    en: [
      ['More than 60 days', 'Nothing', 'Everything paid, including the deposit'],
      ['60 days or less', 'The deposit', 'Everything paid above the deposit; the unpaid rest is not charged'],
    ],
    ka: [
      ['60 დღეზე მეტით ადრე', 'არაფერს', 'მთლიანი გადახდილი თანხა, დეპოზიტის ჩათვლით'],
      ['60 დღე ან ნაკლები', 'დეპოზიტს', 'დეპოზიტის გარდა მთლიანი გადახდილი თანხა; გადაუხდელი ნაწილი აღარ გადაიხდება'],
    ],
  },
  extraCancel: [
    {
      bold: { en: 'Hotel bookings.', ka: 'სასტუმროების დაჯავშნა.' },
      text: {
        en: 'The Company books the hotels only at refundable rates.',
        ka: 'კომპანია სასტუმროებს ჯავშნის მხოლოდ დაბრუნებადი ტარიფებით.',
      },
    },
    {
      bold: { en: 'War or cancelled flights.', ka: 'ომი ან გაუქმებული ფრენები.' },
      text: {
        en: 'If the tour cannot take place because of war or armed conflict, or because the travellers\' flights to or from Georgia are cancelled by the airline or the authorities, the Company refunds everything paid, instead of applying 4.1. It keeps only costs that can no longer be recovered - for example, a hotel night whose free-cancellation period (usually 1 to 3 days before check-in) has already passed - and shows these costs to the Client.',
        ka: 'თუ ტური ვერ შედგება ომის ან შეიარაღებული კონფლიქტის გამო, ან იმიტომ, რომ ავიაკომპანიამ ან ხელისუფლებამ გააუქმა მოგზაურების ფრენები საქართველოში ან საქართველოდან, კომპანია, 4.1 პუნქტის ნაცვლად, აბრუნებს მთლიან გადახდილ თანხას. ის იტოვებს მხოლოდ იმ ხარჯებს, რომელთა დაბრუნებაც უკვე შეუძლებელია - მაგალითად, სასტუმროს ღამე, რომლის უფასო გაუქმების ვადა (ჩვეულებრივ ჩექინამდე 1-3 დღე) უკვე გასულია - და ამ ხარჯებს კლიენტს წარუდგენს.',
      },
    },
  ],
}

export const PROGRAMMES: Record<string, Programme> = {
  [KAKHETI_4X4_2027_05.id]: KAKHETI_4X4_2027_05,
}

export function getProgramme(id?: string): Programme | undefined {
  return id ? PROGRAMMES[id] : undefined
}

/** Section 2 blocks for a programme: itinerary, included, not included, options. */
export function programmeBlocks(pr: Programme, lang: 'en' | 'ka'): Block[] {
  const T = lang === 'en'
    ? { itin: '2.1 Itinerary.', itinText: 'The tour follows this programme:', night: 'Overnight:', inc: '2.2 Included in the price:', exc: '2.3 Not included:', opt: '2.4 Options:' }
    : { itin: '2.1 მარშრუტი.', itinText: 'ტური ტარდება შემდეგი პროგრამით:', night: 'ღამე:', inc: '2.2 ფასში შედის:', exc: '2.3 ფასში არ შედის:', opt: '2.4 დამატებითი შესაძლებლობები:' }
  const out: Block[] = [{ kind: 'p', bold: T.itin, text: T.itinText }]
  for (const d of pr.days) {
    // Day title on its own line, then the route: easier to read, and long bold lead-ins don't crowd the text.
    out.push({ kind: 'p', bold: d.title[lang], text: '' }, { kind: 'p', text: d.text[lang] + (d.night ? ` ${T.night} ${d.night[lang]}.` : '') })
  }
  out.push({ kind: 'p', bold: T.inc, text: '' }, { kind: 'list', items: pr.included[lang] })
  out.push({ kind: 'p', bold: T.exc, text: '' }, { kind: 'list', items: pr.notIncluded[lang] })
  if (pr.options?.length) out.push({ kind: 'p', bold: T.opt, text: '' }, { kind: 'list', items: pr.options.map(o => o[lang]) })
  return out
}

/** Extra Section 4 clauses (4.8, 4.9, ...). */
export function programmeCancelBlocks(pr: Programme | undefined, lang: 'en' | 'ka'): Block[] {
  return (pr?.extraCancel ?? []).map((c, i) => ({ kind: 'p' as const, bold: `4.${8 + i} ${c.bold[lang]}`, text: c.text[lang] }))
}
