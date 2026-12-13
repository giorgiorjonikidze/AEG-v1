import Image from 'next/image'
import Link from 'next/link'
import {
  BOOKING_TERMS, DURATIONS, EXTRAS, HELMET_POLICY, KIDS_GROUP, KIDS_PRIVATE, LESSON_HOURS, MAX_LESSON_DAYS, PRIVATE_FROM, BEGINNER_GROUP,
  PRIVATE_RULES, PRIVATE_PRICES, SEASON, WHATSAPP_URL, INSTRUCTORS, WINTER_IMAGES, TERMS_PATH, formatMoney,
} from '@/data/winter'

// Winter page, after the booking section: our approach & safety (#act-approach),
// instructors (#act-instructors), Plan Your Lesson (#act-plan), FAQ (#act-faq)
// and the final booking CTA. All business rules come from src/data/winter.ts.

const PRINCIPLES = [
  { icon: 'award',  title: 'Professional Instruction',      text: 'Lessons delivered by certified instructors with relevant teaching experience.' },
  { icon: 'clip',   title: 'Participant Assessment',        text: "Each lesson adapted to the participant's experience, ability, confidence and physical readiness." },
  { icon: 'steps',  title: 'Structured Progression',        text: 'Step-by-step learning through appropriate exercises, clear objectives and practical feedback.' },
  { icon: 'mount',  title: 'Terrain Selection',             text: 'Training terrain chosen according to participant ability and prevailing mountain conditions.' },
  { icon: 'cloud',  title: 'Risk Management',               text: 'Continuous assessment of weather, snow conditions, visibility and relevant slope hazards.' },
  { icon: 'shield', title: 'Responsible Mountain Practice', text: 'Respect for slope safety rules, other mountain users and professional instructor decisions.' },
]

const RESPONSIBILITIES = [
  'Follow instructor guidance and applicable slope safety rules.',
  'Provide accurate information about your skill level and any health condition or physical limitation that could affect safety.',
  'Arrive with suitable clothing and properly fitted equipment.',
  'Respect other participants and mountain users.',
  'Tell your instructor about discomfort, fatigue or difficulties during the lesson.',
  'Understand that lesson plans and terrain may change for safety reasons.',
  'Never ski or ride under the influence of alcohol or drugs.',
  'Parents or guardians: give consent for children under 18, share their age and experience, and stay responsible for them before and after the lesson.',
]

/* Lucide icon paths (ISC), inlined like the rest of the site. */
const ICONS: Record<string, string> = {
  award: '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
  clip: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  steps: '<path d="M12 16v5"/><path d="M16 14v7"/><path d="M20 10v11"/><path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.708 0L2 15"/><path d="M4 18v3"/><path d="M8 14v7"/>',
  mount: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
  cloud: '<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
}

/** Grouped FAQ — order here is the display order and numbering. */
export const WINTER_FAQ_GROUPS: { title: string; items: { q: string; a: string }[] }[] = [
  { title: 'Lessons & levels', items: [
    { q: 'Can I learn to ski in Gudauri as a complete beginner?', a: 'Yes. Choose "First time" as your level and your instructor will start from the very basics — equipment, balance, stopping and first turns — on suitable beginner terrain.' },
    { q: 'Do you offer group ski lessons for beginners?', a: `Yes. Our first-timer group ski lesson runs every day ${BEGINNER_GROUP.time} and costs ${formatMoney(BEGINNER_GROUP.pricePerPerson)} per person. It is for people aged ${BEGINNER_GROUP.minAge}+ who have never skied before. We meet at ${BEGINNER_GROUP.meetingPoint} and learn the basics on the spot, so no ski lift ticket is needed — and if you continue with a private lesson, it starts straight on the slope. Choose "Beginner Ski Group" in the booking form. If you prefer an instructor just for you, book a private lesson.` },
    { q: 'How many hours should a beginner book?', a: `A 2-hour lesson is a good first session for most beginners. Learning goes faster over several shorter lessons on consecutive days than in one very long day; you can book up to ${MAX_LESSON_DAYS} days in a row.` },
    { q: 'Can friends or family share one instructor?', a: `Yes. A private ski lesson takes up to ${PRIVATE_RULES.ski.maxPeople} people and a snowboard lesson up to ${PRIVATE_RULES.snowboard.maxPeople}, ideally at a similar level. You pay one price for the whole group, so the cost per person drops as more people join.` },
    { q: 'Can people with different experience levels share a lesson?', a: 'Lessons work best when participants are at a similar level. Tick "different experience levels" in the booking form — if abilities differ a lot, we may recommend separate instructors.' },
    { q: 'Can I book lessons for multiple days?', a: `Yes — choose up to ${MAX_LESSON_DAYS} consecutive lesson days in the booking form; the total is the price per lesson × lessons per day × number of days. For non-consecutive dates, add them in the notes.` },
    { q: 'Can I book more than one lesson on the same day?', a: `Yes. Lessons run between ${String(LESSON_HOURS.open).padStart(2, '0')}:00 and ${LESSON_HOURS.close}:00 — select several start times in the booking form (for example 10:00–12:00 and 14:00–16:00). Each lesson is priced separately and the total updates automatically.` },
    { q: 'Can I book an English-speaking ski instructor?', a: 'Yes. All our ski and snowboard instructors teach in English, and several also teach in Russian and Georgian. If you need a specific language, mention it in the notes of your booking request.' },
  ] },
  { title: 'Prices & payment', items: [
    { q: 'How much does a ski instructor cost in Gudauri?', a: `A first-timer group ski lesson (2 hours, ${BEGINNER_GROUP.time}) costs ${formatMoney(BEGINNER_GROUP.pricePerPerson)} per person. A private 2-hour lesson costs ${formatMoney(PRIVATE_FROM)} for one person and ${formatMoney(PRIVATE_PRICES['2h'][1])} for two. A 3-hour lesson starts at ${formatMoney(PRIVATE_PRICES['3h'][0])} and a full day at ${formatMoney(PRIVATE_PRICES.full[0])}. Private lesson prices are for the whole group and depend on lesson length and group size — see Lessons & Prices for the full table. Lift pass and equipment are extra.` },
    { q: 'Is the private lesson price per person or for the whole group?', a: 'For the whole group. Private lesson prices are the instructor service for everyone in the lesson, so the price per person drops as more people share it. The exceptions are the first-timer group lesson, priced per person, and Kids Ski Group, priced per child for the complete course.' },
    { q: 'How do I book a ski instructor in Gudauri?', a: 'Choose your lesson, date and start time in the booking form on this page and send the request — no payment is needed at that stage. We confirm instructor availability and lesson details first. ' + BOOKING_TERMS.payment },
  ] },
  { title: 'Children', items: [
    { q: 'From what age can children take lessons?', a: `Kids Private ski lessons from age ${KIDS_PRIVATE.disciplines.ski.minAge} (ages 3–4 one child per instructor), snowboarding from age ${KIDS_PRIVATE.disciplines.snowboard.minAge}. Kids Ski Groups are for ages ${KIDS_GROUP.minAge}–${KIDS_GROUP.maxAge}. Adult private lessons are for ages ${PRIVATE_RULES.ski.minAge}+.` },
    { q: 'How do Kids Ski Groups work?', a: `Children ski in small groups of up to ${KIDS_GROUP.maxChildrenPerInstructor} at a similar level, ${KIDS_GROUP.time} on 3 to 6 consecutive mornings. You choose the course length and preferred start date; we confirm the group before you pay a deposit.` },
    { q: 'What happens if the minimum group size is not reached?', a: `A Kids Ski Group runs with at least ${KIDS_GROUP.minToRun} children of a similar level. If it does not fill, we offer a private lesson instead or a full refund of your deposit.` },
  ] },
  { title: 'On the day', items: [
    { q: 'Where will I meet my instructor?', a: 'Tell us your preferred location in Gudauri — for example your hotel or the gondola station. The exact meeting point is confirmed before the lesson.' },
    { q: 'Do I need to rent equipment, and is the lift pass included?', a: `Lesson prices cover the instructor only, so you need your own or rented ski or snowboard equipment and a valid lift pass. We can help with ${EXTRAS.map(x => x.label[0].toLowerCase() + x.label.slice(1)).join(', ')} — tick them in the booking form and we will send a separate quote.` },
    { q: 'Is a helmet required?', a: HELMET_POLICY + ' You can rent one in Gudauri if you do not have your own.' },
    { q: 'What if I arrive late?', a: BOOKING_TERMS.lateness },
  ] },
  { title: 'Weather & cancellations', items: [
    { q: 'What happens if weather or snow conditions are unsuitable?', a: BOOKING_TERMS.weather },
    { q: 'What is the cancellation and rescheduling policy?', a: BOOKING_TERMS.cancellation + ' ' + BOOKING_TERMS.rescheduling },
  ] },
]

/** Flat list (structured data). */
export const WINTER_FAQ = WINTER_FAQ_GROUPS.flatMap(g => g.items)

const css = `
  .wi-band{position:relative;aspect-ratio:21/9;border-radius:16px;overflow:hidden;margin:8px 0 0;background:#E6E0D3;}
  .wi-band img{object-fit:cover;}
  .wi-principles{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:14px;}
  .wi-pr{background:#FAF8F3;border:1px solid #EDE4D6;border-radius:16px;padding:20px 20px 18px;}
  .wi-pr-ico{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:12px;background:rgba(46,64,52,.07);color:#2E4034;margin-bottom:12px;}
  .wi-pr h3{font-size:17.5px;font-weight:600;color:#1E1C19;margin:0 0 5px;}
  .wi-pr p{font-size:16px;color:#6F6A60;line-height:1.5;margin:0;}
  .wi-resp{margin-top:20px;display:grid;grid-template-columns:1.4fr 1fr;gap:20px;}
  .wi-resp-box{background:#fff;border:1px solid rgba(30,28,25,.08);border-radius:14px;padding:22px 24px;}
  .wi-resp-box h3{font-size:17px;font-weight:600;color:#1E1C19;margin:0 0 12px;}
  .wi-resp-box ul{margin:0;padding:0 0 0 18px;display:flex;flex-direction:column;gap:7px;}
  .wi-resp-box li{font-size:16px;color:#4a463f;line-height:1.5;}
  .wi-resp-box p{font-size:16px;color:#4a463f;line-height:1.6;margin:0;}
  .wi-resp-box p+p{margin-top:10px;}

  .wi-team{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;}
  .wi-person{background:#fff;border:1px solid #ECE8DE;border-radius:14px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 1px 3px rgba(30,28,25,.05);}
  .wi-photo{position:relative;aspect-ratio:4/5;background:#E6E0D3;}
  .wi-photo img{object-fit:cover;}
  .wi-body{padding:16px 18px 18px;display:flex;flex-direction:column;gap:8px;flex:1;}
  .wi-tags{display:flex;flex-wrap:wrap;gap:6px;}
  .wi-disc{display:inline-block;font-size:13px;letter-spacing:1.2px;text-transform:uppercase;color:#2E4034;background:rgba(46,64,52,.1);font-weight:700;padding:3px 8px;border-radius:99px;}
  .wi-name{font-family:var(--font-spectral),serif;font-size:24px;font-weight:500;color:#1E1C19;margin:0;line-height:1.2;}
  .wi-facts{list-style:none;margin:2px 0 0;padding:0;display:flex;flex-direction:column;gap:6px;}
  .wi-facts li{display:flex;gap:8px;align-items:flex-start;font-size:15.5px;color:#4a463f;line-height:1.4;}
  .wi-facts svg{flex:none;margin-top:1px;}
  .wi-profile{margin-top:auto;padding-top:6px;font-size:15px;font-weight:600;color:#C75A37;text-decoration:none;}

  .wi-inc{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}
  .wi-box{border-radius:12px;padding:22px 22px 20px;border:1px solid rgba(30,28,25,.08);}
  .wi-box h3{font-size:17px;font-weight:600;margin:0 0 12px;color:#1E1C19;}
  .wi-box ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9px;}
  .wi-box li{font-size:16px;color:#4a463f;line-height:1.5;display:flex;gap:9px;}
  .wi-yes{background:#f0f7f2;border-color:#b5d9be;}
  .wi-no{background:#F5F5F4;border-color:#d4d0ca;}
  .wi-extra{background:#FDF3EE;border-color:#f0cdbd;}
  .wi-sub{font-size:15px;letter-spacing:1.6px;text-transform:uppercase;color:#A8A296;font-weight:600;margin:34px 0 14px;}
  .wi-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;}
  .wi-card{background:#FAF8F3;border:1px solid rgba(30,28,25,.08);border-radius:12px;padding:18px 20px;}
  .wi-card h4{font-size:16.5px;font-weight:600;color:#1E1C19;margin:0 0 6px;}
  .wi-card p{font-size:16px;color:#4a463f;line-height:1.55;margin:0;}
  .wi-terms-short{background:#fff;border:1px solid rgba(30,28,25,.08);border-radius:14px;padding:22px 24px;display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px 28px;}
  .wi-terms-short ul{margin:0;padding-left:20px;flex:1 1 420px;display:flex;flex-direction:column;gap:6px;}
  .wi-terms-short li{font-size:16px;color:#4a463f;line-height:1.55;}
  .wi-terms-short strong{color:#1E1C19;}
  .wi-terms-link{display:inline-flex;align-items:center;gap:6px;background:#2E4034;color:#fff;font-weight:600;font-size:16px;text-decoration:none;padding:12px 20px;border-radius:10px;white-space:nowrap;}
  .wi-terms-link:focus-visible{outline:2.5px solid #C75A37;outline-offset:2px;}
  .wi-tiers{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px;}
  .wi-tiers li{display:flex;justify-content:space-between;gap:10px;font-size:15px;color:#4a463f;line-height:1.4;padding-bottom:6px;border-bottom:1px solid rgba(30,28,25,.07);}
  .wi-tiers li:last-child{border-bottom:none;padding-bottom:0;}
  .wi-tiers strong{color:#1E1C19;white-space:nowrap;}

  .wi-faq-groups{margin-top:28px;display:flex;flex-direction:column;gap:12px;}
  .wi-faq-group{background:#fff;border:1px solid rgba(30,28,25,.09);border-radius:14px;overflow:hidden;}
  .wi-faq-gsum{cursor:pointer;list-style:none;display:flex;align-items:center;gap:14px;padding:20px 22px;}
  .wi-faq-gsum::-webkit-details-marker{display:none;}
  .wi-faq-gsum:focus-visible{outline:2.5px solid #C75A37;outline-offset:-2px;border-radius:14px;}
  .wi-faq-h{font-family:var(--font-spectral),serif;font-size:22px;font-weight:500;color:#1E1C19;}
  .wi-faq-count{font-size:14px;color:#8C8576;margin-left:auto;}
  .wi-faq-chev{flex:none;color:#C75A37;transition:transform .2s;}
  .wi-faq-group[open] .wi-faq-chev{transform:rotate(180deg);}
  .wi-faq-group[open] .wi-faq-gsum{border-bottom:1px solid rgba(30,28,25,.08);}
  .wi-faq{padding:0 22px;}
  .wi-faq details:last-child{border-bottom:none;}
  .wi-faq-q{display:flex;gap:14px;align-items:baseline;}
  .wi-faq-n{flex:none;font-family:var(--font-spectral),serif;font-size:18px;color:rgba(199,90,55,.55);font-variant-numeric:tabular-nums;min-width:26px;}
  .wi-faq details{border-bottom:1px solid rgba(30,28,25,.08);}
  .wi-faq summary{cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px 2px;font-size:18px;font-weight:500;color:#1E1C19;}
  .wi-faq summary::-webkit-details-marker{display:none;}
  .wi-faq summary:focus-visible{outline:2.5px solid #C75A37;outline-offset:2px;border-radius:4px;}
  .wi-faq .wi-plus{flex:none;width:26px;height:26px;border-radius:50%;background:rgba(46,64,52,.08);display:inline-flex;align-items:center;justify-content:center;transition:transform .2s;}
  .wi-faq details[open] .wi-plus{transform:rotate(45deg);}
  .wi-faq-a{padding:0 40px 20px 42px;font-size:16.5px;color:#6b6459;line-height:1.7;margin:0;}

  .wi-cta{position:relative;overflow:hidden;background:#23332A;color:#fff;padding:clamp(56px,8vw,88px) clamp(20px,5vw,48px);text-align:center;}
  .wi-cta-photo{padding:clamp(88px,12vw,140px) clamp(20px,5vw,48px);}
  .wi-cta-bg{object-fit:cover;}
  .wi-cta-photo::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,32,25,.5),rgba(20,32,25,.72));}
  .wi-cta-inner{position:relative;z-index:1;}
  .wi-cta h2{font-family:var(--font-spectral),serif;font-size:clamp(30px,4vw,44px);font-weight:500;margin:0 0 14px;}
  .wi-cta p{font-size:18px;line-height:1.65;color:rgba(255,255,255,.82);max-width:620px;margin:0 auto;}
  .wi-cta-btns{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:28px;}
  .wi-cta a{display:inline-flex;align-items:center;justify-content:center;gap:8px;font-size:17px;font-weight:600;text-decoration:none;padding:14px 24px;border-radius:8px;}
  .wi-cta a:focus-visible{outline:2.5px solid #fff;outline-offset:3px;}
  .wi-cta-primary{background:#C75A37;color:#fff;}
  .wi-cta-secondary{border:1px solid rgba(255,255,255,.55);color:#fff;}

  @media(max-width:1100px){.wi-team{grid-template-columns:repeat(2,1fr);}}
  @media(max-width:900px){.wi-principles,.wi-inc,.wi-cards{grid-template-columns:repeat(2,1fr);}.wi-resp{grid-template-columns:1fr;}}
  @media(max-width:600px){
    /* Instructors: horizontal swipe row with snap; next card peeks in. Bleeds to the screen edges. */
    .wi-team{display:flex;grid-template-columns:none;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;gap:14px;margin:0 calc(-1 * clamp(20px,5vw,48px));padding:4px clamp(20px,5vw,48px) 14px;scroll-padding-left:clamp(20px,5vw,48px);scrollbar-width:none;}
    .wi-team::-webkit-scrollbar{display:none;}
    .wi-team .wi-person{flex:0 0 78%;scroll-snap-align:start;}
  }
  @media(max-width:600px){.wi-principles,.wi-inc,.wi-cards{grid-template-columns:1fr;}.wi-cta a{flex:1 1 100%;}}
  @media(prefers-reduced-motion:reduce){.wi-faq .wi-plus,.wi-faq-chev{transition:none;}}
  @media(max-width:600px){.wi-faq-gsum{padding:16px 16px;}.wi-faq{padding:0 16px;}.wi-faq-h{font-size:20px;}.wi-faq-a{padding-left:0;}}
`

const Y = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1a5c30" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none', marginTop: 3 }} aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
const N = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8C8576" strokeWidth="2.2" strokeLinecap="round" style={{ flex: 'none', marginTop: 3 }} aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
const P = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#C75A37" strokeWidth="2.2" strokeLinecap="round" style={{ flex: 'none', marginTop: 3 }} aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
const Badge = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C75A37" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/></svg>
const Cal = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C75A37" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
const Globe = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C75A37" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>

/** Instructors section — rendered right after the Overview (before booking). */
export function WinterInstructors() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {/* ── Instructors ── */}
      <section id="act-instructors" className="act-section">
        <p className="act-eyebrow">Meet your instructors</p>
        <h2 className="act-h2">Meet our ski & snowboard instructors in Gudauri</h2>
        <p className="act-sub">Every lesson is taught by our own certified instructors. <Link href="/en/guides" style={{ color: '#C75A37', fontWeight: 600, textDecoration: 'none' }}>See our whole guiding team →</Link></p>
        <div className="wi-team">
          {INSTRUCTORS.map(p => (
            <article key={p.photo} className="wi-person">
              <div className="wi-photo">
                <Image src={p.photo} alt={`${p.name}, ${p.disciplines.join(' and ')} instructor in Gudauri`} fill sizes="(max-width:600px) 100vw, (max-width:1100px) 50vw, 280px" style={{ objectPosition: p.focus }} />
              </div>
              <div className="wi-body">
                <div className="wi-tags">{p.disciplines.map(d => <span key={d} className="wi-disc">{d === 'ski' ? 'Ski' : 'Snowboard'}</span>)}</div>
                <h3 className="wi-name">{p.name}</h3>
                <ul className="wi-facts">
                  <li><Badge />{p.certified}</li>
                  {p.since && <li><Cal />Teaching since {p.since}</li>}
                  <li><Globe />{p.languages.join(' · ')}</li>
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

    </>
  )
}

export default function WinterInfo() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* ── Wide instruction photo (shown once the authentic asset exists) ── */}
      {WINTER_IMAGES.instruction && (
        <div className="wi-band" aria-hidden={WINTER_IMAGES.instruction.alt ? undefined : true}>
          <Image src={WINTER_IMAGES.instruction.src} alt={WINTER_IMAGES.instruction.alt} fill sizes="(max-width:1240px) 100vw, 1240px" style={WINTER_IMAGES.instruction.focus ? { objectPosition: WINTER_IMAGES.instruction.focus } : undefined} />
        </div>
      )}

      {/* ── Our approach & safety ── */}
      <section id="act-approach" className="act-section">
        <p className="act-eyebrow">Our approach</p>
        <h2 className="act-h2">Our teaching approach & safety standards</h2>
        <p className="act-sub">Structured learning, individual progression and responsible mountain practice — the same standards we apply in every mountain discipline.</p>
        <ul className="wi-principles">
          {PRINCIPLES.map(p => (
            <li key={p.title} className="wi-pr">
              <span className="wi-pr-ico"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[p.icon] }} /></span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
        <div className="wi-resp">
          <div className="wi-resp-box">
            <h3>Participant responsibilities</h3>
            <ul>{RESPONSIBILITIES.map(r => <li key={r}>{r}</li>)}</ul>
          </div>
          <div className="wi-resp-box">
            <h3>Instructor decisions & helmets</h3>
            <p>The instructor may modify, suspend or stop a lesson when mountain conditions, equipment issues or participant behaviour create unacceptable risks.</p>
            <p><strong>Helmets:</strong> {HELMET_POLICY}</p>
          </div>
        </div>
      </section>

      {/* ── Plan your lesson ── */}
      <section id="act-plan" className="act-section">
        <p className="act-eyebrow">Practical info</p>
        <h2 className="act-h2">Plan your lesson</h2>
        <p className="act-sub">What&apos;s included, what to bring and our booking terms.</p>
        <div className="wi-inc">
          <div className="wi-box wi-yes">
            <h3>Included</h3>
            <ul>
              <li><Y />Instructor service for the selected lesson or course</li>
              <li><Y />Personalized or group-appropriate instruction</li>
              <li><Y />Structured learning and practical feedback</li>
              <li><Y />Suitable training terrain selection</li>
              <li><Y />Relevant safety briefing</li>
            </ul>
          </div>
          <div className="wi-box wi-no">
            <h3>Not included</h3>
            <ul>
              <li><N />Ski or snowboard equipment rental</li>
              <li><N />Helmet rental</li>
              <li><N />Lift pass</li>
              <li><N />Transportation</li>
              <li><N />Accommodation</li>
              <li><N />Personal expenses</li>
              <li><N />Travel and winter sports insurance</li>
            </ul>
          </div>
          <div className="wi-box wi-extra">
            <h3>Available on request</h3>
            <ul>
              <li><P />Transfers from Tbilisi</li>
              <li><P />Equipment rental assistance</li>
              <li><P />Lift pass assistance</li>
            </ul>
            <p style={{ fontSize: 15, color: '#6b6459', margin: '12px 0 0', lineHeight: 1.5 }}>Quoted separately — tick them in the booking form.</p>
          </div>
        </div>

        <h3 className="wi-sub">Good to know</h3>
        <div className="wi-cards">
          <div className="wi-card"><h4>Season</h4><p>{SEASON.note}</p></div>
          <div className="wi-card"><h4>Meeting point</h4><p>The exact meeting point in Gudauri is agreed with you before the lesson.</p></div>
          <div className="wi-card"><h4>Equipment & clothing</h4><p>Bring your own or rented skis or snowboard, boots, helmet, goggles, gloves and warm clothing. On lessons of 2 hours or more your instructor can help you rent equipment and buy a lift pass — that time counts as lesson time.</p></div>
          <div className="wi-card"><h4>Lift pass</h4><p>Lift passes are not included and may be required depending on the lesson plan and training terrain.</p></div>
          <div className="wi-card"><h4>Lesson hours</h4><p>Lessons run {String(LESSON_HOURS.open).padStart(2, '0')}:00–{LESSON_HOURS.close}:00. {DURATIONS.full.label}: {DURATIONS.full.note}.</p></div>
        </div>

        {/* data-nosnippet: keep these short policy lines out of Google's search-result snippet
            (Google quoted them instead of the meta description). Still visible and indexed. */}
        <h3 className="wi-sub" id="act-terms" data-nosnippet="">Booking terms in short</h3>
        <div className="wi-terms-short" data-nosnippet="">
          <ul>
            <li><strong>{Math.round(BOOKING_TERMS.depositRate * 100)}% deposit</strong> confirms your booking; the rest is paid on the day.</li>
            <li><strong>Cancellation:</strong> {BOOKING_TERMS.refundTiers.map(t => `${Math.round(t.refund * 100)}%`).join(' / ')} of the deposit back — more than 14 days / 48 h–14 days / under 48 h before.</li>
            <li><strong>One free reschedule</strong> up to 24 hours before your lesson.</li>
            <li><strong>Lifts closed or unsafe?</strong> Full refund or a new date.</li>
          </ul>
          <Link href={TERMS_PATH} className="wi-terms-link">Read the full lesson terms →</Link>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="act-faq" className="act-section">
        <p className="act-eyebrow" data-nosnippet="">FAQ</p>
        <h2 className="act-h2">Ski lessons in Gudauri: frequently asked questions</h2>
        <div className="wi-faq-groups">
        {(() => {
          let n = 0
          return WINTER_FAQ_GROUPS.map(g => (
            <details key={g.title} className="wi-faq-group">
              <summary className="wi-faq-gsum">
                <span className="wi-faq-h">{g.title}</span>
                <span className="wi-faq-count">{g.items.length} questions</span>
                <svg className="wi-faq-chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </summary>
              <div className="wi-faq">
                {g.items.map(f => {
                  n += 1
                  return (
                    <details key={f.q}>
                      <summary>
                        <span className="wi-faq-q"><span className="wi-faq-n" aria-hidden="true">{String(n).padStart(2, '0')}</span>{f.q}</span>
                        <span className="wi-plus" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2E4034" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg></span>
                      </summary>
                      <p className="wi-faq-a">{f.a}</p>
                    </details>
                  )
                })}
              </div>
            </details>
          ))
        })()}
        </div>
      </section>
    </>
  )
}

export function WinterFinalCta() {
  const bg = WINTER_IMAGES.finalCta
  return (
    <section className={`wi-cta${bg ? ' wi-cta-photo' : ''}`} aria-labelledby="wi-cta-h">
      {bg && <Image src={bg.src} alt="" fill sizes="100vw" className="wi-cta-bg" style={bg.focus ? { objectPosition: bg.focus } : undefined} />}
      <div className="wi-cta-inner">
        <h2 id="wi-cta-h">Ready to ride Gudauri?</h2>
        <p>Book a lesson built around your level — from your first day on snow to your next technical milestone.</p>
        <div className="wi-cta-btns">
          <a href="#act-book" className="wi-cta-primary">Book Your Lesson</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="wi-cta-secondary">Contact Us on WhatsApp</a>
        </div>
      </div>
    </section>
  )
}
