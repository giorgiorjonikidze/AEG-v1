// ── Tour Agreement: the contract text signed online at /en/agreement ─────────
// One source for both the web page and the signed PDF, so what people read is
// exactly what they sign. Keep the text WinAnsi-safe (no arrows, no emoji,
// no non-Latin letters): the PDF uses the standard Helvetica font.
//
// Bump AGREEMENT_VERSION whenever the wording changes. Every signed PDF records
// the version and a SHA-256 fingerprint of the exact text that was signed.

import { CONTACT_EMAIL, PHONE_DISPLAY } from '@/lib/contact'
import { SITE_DOMAIN } from '@/lib/site'
import { getProgramme, programmeBlocks, programmeCancelBlocks } from './agreement-programmes'

export const AGREEMENT_VERSION = '1.1'

// Hiking ability — the value sent is the label itself (shown as-is in the PDF and email).
export const HIKING_LEVELS = [
  { v: 'Regular hiker - comfortable with 5+ hours of hiking', t: 'Regular hiker', d: '5+ hours of hiking is fine' },
  { v: 'Occasional hiker - comfortable with 3-4 hours', t: 'Occasional hiker', d: '3–4 hours is fine' },
  { v: 'Little experience - short walks of 1-2 hours', t: 'Little experience', d: 'Short walks of 1–2 hours' },
  { v: 'Limited mobility - prefer to skip hikes', t: 'Limited mobility', d: 'I prefer to skip hikes' },
]

/** Opening sentence of the agreement (web page and PDF). */
export const AGREEMENT_INTRO = {
  individual: 'This is an individual agreement between the tour operator and the participant named in Section 1.2, who signs it personally.',
  group: 'This Agreement is made between the tour operator and the lead traveller named in Section 1.2, who signs it on behalf of the whole group listed in Annex 1.',
  payer: 'This Agreement is made between the tour operator and the client named in Section 1.2, who books and pays for the tour for the travellers listed in Annex 1 and signs it on their behalf. The client does not travel.',
}

/** Which opening sentence a booking uses. */
export function introKey(b: Pick<Booking, 'mode' | 'payer'>): 'individual' | 'group' | 'payer' {
  return b.mode === 'group' ? (b.payer ? 'payer' : 'group') : 'individual'
}

export const COMPANY = {
  legalName: 'LTD Adventure Experts Georgia',
  legalNameKa: 'შპს „ედვენჩერ ექსპერტს ჯორჯია“',
  companyId: '400492846',
  address: 'Georgia, Tbilisi, Zghvisubani, 11th micro-district, 2nd quarter, block 37',
  // Fill these in when known; empty values are simply not shown.
  director: 'Tsotne Tsaava',
  directorKa: 'ცოტნე ცაავა',
  bank: '',
  iban: '',
}

/** The booking a personal agreement link is issued for (carried in the signed link). */
export type Booking = {
  ref: string        // booking reference, e.g. AEG-WG-4WD-0427
  tour: string       // full tour name as on the website
  start: string      // YYYY-MM-DD
  end: string        // YYYY-MM-DD
  people?: number    // legacy (group size); no longer shown - each agreement is individual
  price: number      // EUR per person
  deposit: number    // EUR per person
  second: number     // EUR per person, due 30 days before the start
  balance: number    // EUR per person, on arrival
  mode?: 'group'     // group link: the lead traveller signs for everyone and lists the participants
  payer?: boolean    // group link where the signer (the Client) books and pays but does NOT travel; all travellers are in Annex 1
  programme?: string // id of a tailor-made programme (src/data/agreement-programmes.ts): itinerary, inclusions, own terms
  lead?: { name: string; passport: string; dob: string; email?: string; phone?: string }  // group link: lead's details, pre-filled (editable)
  members?: GroupMember[]  // group link: travellers fixed by the Company (no add/remove on the form)
  exp: number        // link expiry, unix seconds
}

/** A group member listed by the lead traveller (group links only). */
export type GroupMember = {
  name: string
  passport: string   // passport or ID card number ('' = to be sent later; payer links only)
  contact?: string   // email or phone, when the lead lists the traveller
  dob?: string       // YYYY-MM-DD, when the Company lists the traveller from their passport
}

/** The signer's details, shown in section 1.2 of their signed copy. */
export type ParticipantDetails = {
  name: string
  passport: string
  dob?: string
  address?: string
  email?: string
  phone?: string
  emergency?: string
}

export type Block =
  | { kind: 'p'; text: string; bold?: string }          // `bold` = a bold lead-in before the text
  | { kind: 'list'; items: string[]; ordered?: boolean }
  | { kind: 'table'; head?: string[]; rows: string[][]; widths?: number[] }

export type Section = { n: string; title: string; blocks: Block[] }

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export function prettyDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  return `${d} ${MONTHS[m - 1]} ${y}`
}

/** True if someone born on `dob` (YYYY-MM-DD) is 18 or older on `today` (YYYY-MM-DD). */
export function isAdult(dob: string, today: string): boolean {
  const [y, m, d] = dob.split('-').map(Number)
  const [ty, tm, td] = today.split('-').map(Number)
  if (!y || !m || !d || !ty) return false
  const age = ty - y - (tm < m || (tm === m && td < d) ? 1 : 0)
  return age >= 18
}

export const UNDER_18_MESSAGE = 'You must be 18 or older to sign. For travellers under 18, please message us: a parent or legal guardian signs for them.'

export function eur(n: number): string {
  return `€${n.toLocaleString('en-US', { maximumFractionDigits: 2 })}`
}

/**
 * The full agreement text. `p` fills section 1.2 with the signer's details.
 * Individual link: an agreement between the Company and the signing Participant.
 * Group link (b.mode === 'group'): the lead traveller ("the Client") signs for the
 * whole group; `members` are the other travellers, listed in Annex 1.
 */
export function buildAgreement(b: Booking, p?: ParticipantDetails, members?: GroupMember[]): Section[] {
  const blank = '-'
  const g = b.mode === 'group'
  const payer = g && !!b.payer
  const pr = getProgramme(b.programme)
  const C = g ? 'Client' : 'Participant'
  const n = g && members ? members.length + (payer ? 0 : 1) : 0   // number of travellers (head count only, never a money total)

  const companyRows: string[][] = [
    ['Legal name', COMPANY.legalName],
    ['Company ID (identification code)', COMPANY.companyId],
    ['Legal address', COMPANY.address],
    ...(COMPANY.director ? [['Represented by', `${COMPANY.director} (Director)`]] : []),
    ['Email', CONTACT_EMAIL],
    ['Phone / WhatsApp', PHONE_DISPLAY],
    ['Website', SITE_DOMAIN],
    ...(COMPANY.iban ? [['Bank / IBAN (EUR)', [COMPANY.bank, COMPANY.iban].filter(Boolean).join(' / ')]] : []),
  ]

  const participantRows: string[][] = p
    ? [
        ['Full name (as in passport)', p.name],
        ['Passport No.', p.passport],
        ['Date of birth', p.dob ? prettyDate(p.dob) : blank],
        ['Email', p.email || blank],
        ['Phone / WhatsApp', p.phone || blank],
        ...(payer ? [] : [['Emergency contact', p.emergency || blank]]),
      ]
    : [['Full name', 'The person who signs this Agreement (details are filled in when signing)']]

  return [
    {
      n: '1', title: 'Parties',
      blocks: [
        { kind: 'p', bold: '1.1 Tour operator ("the Company", "we").', text: '' },
        { kind: 'table', rows: companyRows },
        payer
          ? { kind: 'p', bold: '1.2 Client ("the Client", "you").', text: 'Books and pays for the tour for the travellers listed in Annex 1 and signs on their behalf. The Client does not travel, and is the Company\'s main contact.' }
          : g
          ? { kind: 'p', bold: '1.2 Lead traveller ("the Client", "you").', text: 'Books, pays and signs on behalf of the whole group listed in Annex 1, and is the Company\'s main contact.' }
          : { kind: 'p', bold: '1.2 Participant ("the Participant", "you").', text: 'The traveller who signs this Agreement for themselves.' },
        { kind: 'table', rows: participantRows },
      ],
    },
    {
      n: '2', title: 'The tour',
      blocks: [
        {
          kind: 'table', rows: [
            ['Tour', b.tour],
            ['Dates', `${prettyDate(b.start)} to ${prettyDate(b.end)}`],
            ...(payer ? [['Travellers', n ? `${n}, listed in Annex 1` : 'The travellers listed in Annex 1']]
              : g ? [['Participants', n ? `${n} (the lead traveller and ${n - 1} ${n - 1 === 1 ? 'other' : 'others'}), listed in Annex 1` : 'The lead traveller and the travellers listed in Annex 1']] : []),
            ['Booking reference', b.ref],
          ],
        },
        ...(pr ? programmeBlocks(pr, 'en') : []),
      ],
    },
    pr?.depositOnly ? depositOnlyPayment(b, n || b.people || 0, C) : {
      n: '3', title: 'Price and payment',
      blocks: [
        g
          ? { kind: 'p', text: `The tour price is ${eur(b.price)} per person, for each traveller listed in Annex 1. All amounts are in euros (EUR).` }
          : { kind: 'p', text: `The tour price for the Participant is ${eur(b.price)}. All amounts are in euros (EUR).` },
        {
              kind: 'table', head: ['Payment', 'When', g ? 'Per person' : 'Amount'], rows: [
                ['Deposit', 'On signing this Agreement', eur(b.deposit)],
                ['Second payment', pr?.secondDue?.en ?? '30 days before the tour starts', eur(b.second)],
                ['Balance', 'On arrival in Georgia, before the tour starts', eur(b.balance)],
              ],
            },
        { kind: 'p', text: '3.1 The booking is confirmed when the Company receives the deposit. The Company then sends a written confirmation.' },
        { kind: 'p', text: `3.2 Payment is by bank transfer to the account given by the Company, or by card / payment link sent by the Company. Bank and card fees on the ${C}'s side are paid by the ${C}.` },
        { kind: 'p', text: '3.3 If the second payment is not received on time, the Company may send a written reminder and, after 7 days without payment, cancel the booking under the cancellation rules in Section 4.' },
        { kind: 'p', text: `3.4 The price is fixed for this Agreement. It changes only if the ${C} changes ${g ? 'the group size, ' : ''}the dates or services, and only with both parties' written agreement.` },
      ],
    },
    {
      n: '4', title: 'Cancellation and changes',
      blocks: [
        { kind: 'p', bold: `4.1 Cancellation by the ${C}`, text: g ? '(per participant who cancels; written notice by email or WhatsApp to the Company).' : '(written notice by email or WhatsApp to the Company).' },
        {
          kind: 'table', head: ['Notice before the tour start', 'What the Company keeps', 'Refund'], rows: pr?.cancellation?.en ?? [
            ['More than 60 days', 'Nothing', 'Everything paid'],
            ['60 days to 72 hours', 'The deposit', 'The second payment, if paid'],
            ['Less than 72 hours, or no-show', 'The deposit and the second payment', 'Nothing; the balance is not charged'],
          ],
        },
        { kind: 'p', text: '4.2 Refunds are paid within 14 days of the cancellation notice, to the account or card used for payment.' },
        { kind: 'p', text: (g ? '4.3 A participant may transfer their place to another person before the tour, if that person meets the tour requirements and the Client updates Annex 1 in writing.' : '4.3 The Participant may transfer their place to another person before the tour, if that person meets the tour requirements and signs this Agreement.') + ' The Company may charge only the actual costs of the change.' },
        { kind: 'p', text: (g ? '4.4 If a participant leaves' : '4.4 If the Participant leaves') + ' the tour early or misses part of it for personal reasons, there is no refund for unused services.' },
        { kind: 'p', bold: '4.5 Cancellation by the Company.', text: `If the Company cancels the tour for any reason other than the ${C}'s breach, it refunds everything paid within 14 days, or offers new dates if the ${C} prefers.` },
        { kind: 'p', bold: '4.6 Route changes for safety.', text: 'Mountain roads, passes and campsites depend on weather and conditions. The guide may change the order of days, the route or a campsite when a section is closed or unsafe, and will choose the closest suitable alternative. Such changes are not a breach of this Agreement. If a change makes an included service impossible, the Company refunds its unused cost.' },
        { kind: 'p', bold: '4.7 Force majeure.', text: 'Neither party is liable for failure caused by events outside its control (natural disasters, road closures by authorities, war, epidemics, government restrictions). The parties then agree on new dates or a refund of unused services.' },
        ...programmeCancelBlocks(pr, 'en'),
      ],
    },
    {
      n: '5', title: 'The Company\'s responsibilities',
      blocks: [
        { kind: 'p', text: 'During the tour the Company is responsible for:' },
        {
          kind: 'list', ordered: true, items: [
            pr ? 'Delivering the tour as described in Section 2, with the agreed number of vehicles and guides.' : `Delivering the tour as described in Section 2 and the itinerary sent to the ${C}, with the agreed number of vehicles and guides.`,
            'Providing an experienced local guide who leads the group, knows the route and speaks English.',
            'Providing 4x4 vehicles that are roadworthy, registered, insured as required by Georgian law, and checked before the tour.',
            ...(pr?.hotelOnly ? [] : ['Providing camping and kitchen equipment in good, clean working order.']),
            'Booking and paying for all included accommodation and meals.',
            'Carrying a first-aid kit in every vehicle and keeping a means of contact with the Company office.',
            'Putting safety first: assessing roads, weather and campsites each day and changing the plan when needed (4.6).',
            'Helping in an emergency: calling rescue services (112), arranging transport to the nearest medical facility, and contacting the participant\'s emergency contact and insurer.',
            'Giving the group a safety briefing at the start of the tour and before off-road sections, camping and hikes.',
            'Handling complaints quickly: problems should be reported to the guide on the spot so they can be fixed during the tour.',
          ],
        },
        { kind: 'p', bold: '5.1 Limits of liability.', text: 'The Company is not liable for:' },
        {
          kind: 'list', items: [
            'loss of or damage to personal belongings, unless caused by the Company\'s staff;',
            'injury, loss or delay caused by the participant ignoring the guide\'s instructions or the rules in Section 6;',
            'the participant\'s own health conditions they did not disclose;',
            'services the participant books directly with third parties (hotels before/after the tour, flights, optional activities);',
            'events under force majeure (4.7).',
          ],
        },
        { kind: 'p', text: 'Nothing in this Agreement limits the Company\'s liability for death or injury caused by its negligence, or any right the participant has under Georgian law.' },
      ],
    },
    {
      n: '6', title: 'Participants\' responsibilities and rules of conduct',
      blocks: [
        { kind: 'p', text: 'Every participant agrees to:' },
        {
          kind: 'list', ordered: true, items: [
            'Give true information: passport name, health conditions that matter for the tour, allergies and diet, and an emergency contact.',
            'Follow the guide\'s safety instructions at all times - on the road, at camp, on hikes and at viewpoints. The guide\'s decision on safety is final.',
            'Stay with the group and not leave the route, campsite or convoy without telling the guide.',
            'Be on time for daily departures. Long delays can make the planned route impossible.',
            'No driving after alcohol and no drugs. Illegal drugs are forbidden throughout the tour. Alcohol is never allowed for anyone driving; at camp, drinking must stay moderate.',
            'Wear seat belts in the vehicles at all times.',
            'Respect nature: leave no trace, take all rubbish out, make fires only where the guide allows, and follow the rules of protected areas.',
            'Respect local people and culture: dress modestly in churches and monasteries, ask before photographing people, respect private land and villages.',
            'Take care of the equipment and vehicles. Damage caused on purpose or by clear carelessness is paid by the person responsible, at repair or replacement cost.',
            'Carry a valid passport and insurance documents during the whole tour.',
            'Report any illness, injury or problem to the guide straight away.',
            'Self-drive only (if agreed): only drivers approved by the Company may drive; each driver holds a valid licence, follows the convoy and the guide\'s driving instructions, and signs the separate Vehicle Agreement on site, on the first day of the tour.',
          ],
        },
        { kind: 'p', bold: '6.1 Exclusion from the tour.', text: 'If a participant seriously or repeatedly breaks these rules and puts themselves, the group or others at risk, the guide may, after a warning, exclude them from the tour. There is no refund in that case, and the participant pays their own costs of leaving.' },
        { kind: 'p', bold: '6.2 Risks.', text: pr?.hotelOnly
          ? 'Participants understand that this is an adventure tour on remote off-road tracks through semi-desert and mountain country, with long driving days, changeable weather, limited mobile signal and medical help that can be hours away. They join the tour knowing these risks.'
          : 'Participants understand that this is an adventure tour on remote mountain roads, off-road tracks and wild campsites, with long driving days, changeable weather, limited mobile signal and medical help that can be hours away. They join the tour knowing these risks.' },
      ],
    },
    {
      n: '7', title: 'Insurance and health',
      blocks: [
        { kind: 'p', text: '7.1 Every participant must have valid travel and medical insurance for the whole stay in Georgia, as required for entry to the country.' + (pr?.shortInsurance ? '' : ' It should cover adventure travel and off-road driving, emergency medical treatment and evacuation.') },
        { kind: 'p', text: pr?.hotelOnly
          ? (payer
            ? '7.2 The Client confirms that, to the best of their knowledge, the travellers are fit for long off-road driving days, and tells the Company about any medical condition of theirs that matters for the tour.'
            : '7.2 Participants confirm that they are fit for long off-road driving days, and that they have told the Company about any medical condition that matters for the tour.')
          : '7.2 Participants confirm that they are fit for long driving days, camping at altitude and day hikes, and that they have told the Company about any medical condition that matters for the tour.' },
      ],
    },
    {
      n: '8', title: 'Personal data and photos',
      blocks: [
        { kind: 'p', text: '8.1 The Company uses participants\' personal data only to organise the tour (bookings, permits, insurance, emergencies) and keeps it safe under the Georgian Law on Personal Data Protection.' },
        { kind: 'p', text: '8.2 The Company will not post photos or videos showing a participant on its website or social media without that participant\'s consent. The guide asks each participant for this consent during the tour. If a participant gives consent and later changes their mind, the Company removes the photos immediately after being notified.' },
      ],
    },
    {
      n: '9', title: 'Complaints and disputes',
      blocks: [
        { kind: 'p', text: '9.1 Problems during the tour are reported to the guide straight away; anything not solved is sent in writing to the Company within 30 days after the tour. The Company replies within 14 days.' },
        { kind: 'p', text: '9.2 This Agreement is governed by the law of Georgia. The parties first try to settle disputes by negotiation; otherwise the courts of Tbilisi decide.' },
      ],
    },
    {
      n: '10', title: 'Final provisions',
      blocks: [
        { kind: 'p', text: pr
          ? `10.1 The Company's Terms and Conditions (${SITE_DOMAIN}/en/terms) are part of this Agreement. The itinerary and services are those in Section 2. If they conflict, this Agreement prevails.`
          : `10.1 The Company's Terms and Conditions (${SITE_DOMAIN}/en/terms) and the itinerary sent to the ${C} are part of this Agreement. If they conflict, this Agreement prevails.` },
        { kind: 'p', text: '10.2 Changes are valid only in writing (email or WhatsApp counts) and accepted by both parties.' },
        { kind: 'p', text: '10.3 This Agreement is made in Georgian and English and signed electronically. Both versions are included in the signed PDF; if they differ, the Georgian version prevails. Each signer receives a PDF copy by email; it has the same force as a paper original. The Company offers this Agreement by sending the personal signing link, and accepts it on receiving the signed copy.' },
        payer
          ? { kind: 'p', text: '10.4 The Client signs this Agreement on behalf of the travellers listed in Annex 1 and confirms that the information given about them is true. The Client makes sure that the travellers know the rules in Sections 6 and 7 before the tour starts; the guide also explains them on the first day. The rules in Sections 6 and 7 apply to every traveller.' }
          : g
          ? { kind: 'p', text: '10.4 The Client signs this Agreement on behalf of all travellers listed in Annex 1 and confirms that they have agreed to it, that the Client has shared this Agreement with them, and that the information given about them is true. The rules in Sections 6 and 7 apply to every traveller in the group.' }
          : { kind: 'p', text: '10.4 This is an individual agreement between the Company and the Participant. Other travellers on the same tour sign their own agreements; each party is responsible only under its own agreement.' },
      ],
    },
    ...(g && (p || payer) && members && members.length ? [annex(payer ? null : p!, members, ['No.', 'Full name (as in passport)', 'Passport / ID No.', 'Date of birth', 'Email / phone'], prettyDate, payer ? 'Travellers' : 'Participants', '(lead traveller)', 'Annex 1', 'To be sent')] : []),
  ]
}

/** Section 3 when only the deposit and the totals are shown (tailor-made programmes with `depositOnly`). */
function depositOnlyPayment(b: Booking, count: number, C: string): Section {
  const who = count ? `the ${count} travellers listed in Annex 1` : 'the travellers listed in Annex 1'
  return {
    n: '3', title: 'Price and payment',
    blocks: [
      { kind: 'p', text: `The tour price is ${eur(b.price)} per person${count ? `, ${eur(b.price * count)} in total for ${who}` : `, for each of ${who}`}. All amounts are in euros (EUR).` },
      {
        kind: 'table', head: count ? ['Payment', 'When', 'Per person', 'Total'] : ['Payment', 'When', 'Per person'], rows: [
          ['Deposit', 'On signing this Agreement', eur(b.deposit), ...(count ? [eur(b.deposit * count)] : [])],
          ['Tour price', '', eur(b.price), ...(count ? [eur(b.price * count)] : [])],
        ],
      },
      { kind: 'p', text: '3.1 The booking is confirmed when the Company receives the deposit. The Company then sends a written confirmation.' },
      { kind: 'p', text: `3.2 Payment is by bank transfer to the account given by the Company, or by card / payment link sent by the Company. Bank and card fees on the ${C}'s side are paid by the ${C}.` },
      { kind: 'p', text: '3.3 The rest of the price is paid on the dates the Company confirms to the Client in writing, and in full before the tour starts.' },
      { kind: 'p', text: `3.4 The price is fixed for this Agreement. It changes only if the ${C} changes the number of travellers, the dates or services, and only with both parties' written agreement.` },
    ],
  }
}

/**
 * Annex 1: the lead traveller (No. 1) and every other traveller. Shared by both languages.
 * `head` = [No., name, passport, date of birth, contact]. When the Company listed the
 * travellers from their passports (all have a date of birth), the last column is the
 * date of birth; when the lead listed them, it is their email / phone.
 */
export function annex(p: ParticipantDetails | null, members: GroupMember[], head: string[], date: (iso: string) => string, title: string, leadTag: string, label = 'Annex 1', noPassport = '-'): Section {
  // p = null: the signer does not travel (payer link), so Annex 1 lists only the travellers.
  const byDob = members.every(m => m.dob)
  const first = p ? 2 : 1
  const leadRow = p ? [['1', `${p.name} ${leadTag}`, p.passport, byDob ? (p.dob ? date(p.dob) : '-') : [p.email, p.phone].filter(Boolean).join(', ')]] : []
  return {
    n: label, title,
    blocks: [{
      kind: 'table', head: [head[0], head[1], head[2], byDob ? head[3] : head[4]], widths: byDob ? [0.08, 0.44, 0.24, 0.24] : [0.08, 0.36, 0.22, 0.34],
      rows: [
        ...leadRow,
        ...members.map((m, i) => [String(i + first), m.name, m.passport || noPassport, byDob ? date(m.dob!) : (m.contact || '-')]),
      ],
    }],
  }
}

/** Plain-text rendering, used for the fingerprint recorded on every signed copy. */
export function agreementText(sections: Section[]): string {
  const out: string[] = []
  for (const s of sections) {
    out.push(`${s.n}. ${s.title}`)  // Annex: "Annex 1. Participants"
    for (const b of s.blocks) {
      if (b.kind === 'p') out.push([b.bold, b.text].filter(Boolean).join(' '))
      else if (b.kind === 'list') b.items.forEach((it, i) => out.push(`${b.ordered ? `${i + 1}.` : '-'} ${it}`))
      else {
        if (b.head) out.push(b.head.join(' | '))
        b.rows.forEach(r => out.push(r.join(' | ')))
      }
    }
  }
  return out.join('\n')
}

/** The statement each signer agrees to, printed above their signature. */
export function signerStatement(name: string, group = false, payer = false): string {
  if (payer) return `I, ${name}, sign this Agreement as the Client, on behalf of the travellers listed in Annex 1, and accept its terms, including Sections 4, 6 and 7 (cancellation, rules of conduct and risks, insurance and health). The information I gave is true.`
  return group
    ? `I, ${name}, sign this Agreement as the lead traveller on behalf of all travellers listed in Annex 1 and accept its terms, including Sections 4, 6 and 7 (cancellation, rules of conduct and risks, insurance and health). I confirm that the travellers agreed to it, that I shared it with them, and that the information I gave is true.`
    : `I, ${name}, have read this Agreement and accept its terms, including Sections 4, 6 and 7 (cancellation, rules of conduct and risks, insurance and health). The information I gave is true.`
}
