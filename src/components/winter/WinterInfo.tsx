import Image from 'next/image'
import Link from 'next/link'
import {
  BOOKING_TERMS, DURATIONS, FULL_DAY, HELMET_POLICY, KIDS_GROUP, KIDS_PRIVATE, LESSON_HOURS, MIN_PRICE,
  PRIVATE_RULES, PRIVATE_PRICES, SEASON, WHATSAPP_URL, INSTRUCTORS, WINTER_IMAGES, TERMS_PATH, formatMoney,
} from '@/data/winter'

// Winter page: instructors (#act-instructors, rendered before booking), then after the
// booking section: our approach & safety (#act-approach), practical info (#act-plan),
// FAQ (#act-faq) and the final booking CTA. All business rules come from src/data/winter.ts.

const PRINCIPLES = [
  { icon: 'award',  title: 'Professional Instruction', text: 'Qualified instructors with relevant teaching experience.' },
  { icon: 'steps',  title: 'Structured Progression',   text: "Lessons adapted to each participant's abilities, confidence and goals." },
  { icon: 'mount',  title: 'Terrain Selection',        text: 'Suitable training terrain based on experience and mountain conditions.' },
  { icon: 'shield', title: 'Safety First',             text: 'Continuous risk assessment and responsible mountain practice.' },
]

/* Lucide icon paths (ISC), inlined like the rest of the site. */
const ICONS: Record<string, string> = {
  award: '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
  steps: '<path d="M12 16v5"/><path d="M16 14v7"/><path d="M20 10v11"/><path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.708 0L2 15"/><path d="M4 18v3"/><path d="M8 14v7"/>',
  mount: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
}

/** Grouped FAQ — order here is the display order and numbering. */
export const WINTER_FAQ_GROUPS: { title: string; items: { q: string; a: string }[] }[] = [
  { title: 'Lessons & levels', items: [
    { q: 'Can I learn to ski in Gudauri as a complete beginner?', a: 'Yes. Choose "First time" as your level and your instructor starts from the very basics — equipment, balance, stopping and first turns — on suitable beginner terrain.' },
    { q: 'How many hours should a beginner book?', a: 'A 2-hour lesson is a good first session for most beginners. Learning goes faster over several shorter lessons on consecutive days than in one very long day.' },
    { q: 'Can friends or family with different levels share one instructor?', a: `Yes. A private ski lesson takes up to ${PRIVATE_RULES.ski.maxPeople} people and a snowboard lesson up to ${PRIVATE_RULES.snowboard.maxPeople}. Lessons work best at a similar level: tick "different experience levels" in the booking form, and if abilities differ a lot we may recommend separate instructors.` },
    { q: 'Can I book more than one lesson a day, or several days?', a: `Yes. Select several start times between ${String(LESSON_HOURS.open).padStart(2, '0')}:00 and ${LESSON_HOURS.close}:00 for more than one lesson a day — each lesson is priced separately and the total updates automatically. For more than one day, add the extra dates in the notes of your request and we confirm them together.` },
    { q: 'Which languages do your instructors teach in?', a: 'All our ski and snowboard instructors teach in English, and some also teach in Russian. If you need a specific language, mention it in the notes of your request.' },
  ] },
  { title: 'Prices & booking', items: [
    { q: 'How much does a private ski or snowboard lesson cost in Gudauri?', a: `A private 2-hour lesson costs ${formatMoney(MIN_PRICE)} for one person and ${formatMoney(PRIVATE_PRICES['2h'][1])} for two; 3 hours start at ${formatMoney(PRIVATE_PRICES['3h'][0])} and a full day at ${formatMoney(PRIVATE_PRICES.full[0])}. The price is the total for your whole group and depends on lesson length and group size, so the cost per person drops as more people share a lesson. Kids Ski Group is priced per child for the complete course. Lift pass and equipment are extra.` },
    { q: 'How do I request a lesson?', a: 'Choose your lesson, dates and times in the booking form, then send the request on WhatsApp (a prefilled message, no form to fill in) or by email with your name, email address and phone number. A request is not yet a confirmed booking: we check instructor availability and confirm the details with you.' },
    { q: 'Do I need to pay a deposit?', a: BOOKING_TERMS.payment },
  ] },
  { title: 'Children', items: [
    { q: 'From what age can children take lessons?', a: `Kids Private ski lessons from age ${KIDS_PRIVATE.disciplines.ski.minAge} (ages 3–4 one child per instructor), snowboarding from age ${KIDS_PRIVATE.disciplines.snowboard.minAge}. Kids Ski Groups are for ages ${KIDS_GROUP.minAge}–${KIDS_GROUP.maxAge}. Adult private lessons are for ages ${PRIVATE_RULES.ski.minAge}+.` },
    { q: 'How do Kids Ski Groups work?', a: `Children ski in small groups of up to ${KIDS_GROUP.maxChildrenPerInstructor} at a similar level, ${KIDS_GROUP.time} on 3 to 6 consecutive mornings, priced per child for the complete course. New courses start every Saturday until the end of March. A group runs with at least ${KIDS_GROUP.minToRun} children; if it does not fill, we let you know and offer a private lesson instead.` },
  ] },
  { title: 'On the day & weather', items: [
    { q: 'Where do I meet my instructor, and when should I arrive?', a: 'We confirm the exact meeting point in Gudauri with you before the lesson. ' + BOOKING_TERMS.lateness },
    { q: 'Are equipment and lift passes included?', a: `No. Lesson prices cover the instructor only, so you need your own or rented equipment, a helmet and, where needed, a lift pass. Transfers, equipment rental and lift pass assistance are available on request — just mention it in your message.` },
    { q: 'What happens if the weather is bad or I need to change my date?', a: BOOKING_TERMS.weather + ' ' + BOOKING_TERMS.rescheduling },
  ] },
]

/** Flat list (structured data). */
export const WINTER_FAQ = WINTER_FAQ_GROUPS.flatMap(g => g.items)

const css = `
  .wi-band{position:relative;aspect-ratio:21/9;border-radius:16px;overflow:hidden;margin:8px 0 0;background:#E6E0D3;}
  .wi-band img{object-fit:cover;}
  .wi-principles{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:14px;}
  .wi-pr{background:#FAF8F3;border:1px solid #EDE4D6;border-radius:16px;padding:20px 20px 18px;}
  .wi-pr-ico{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:12px;background:rgba(46,64,52,.07);color:#2E4034;margin-bottom:12px;}
  .wi-pr h3{font-size:17.5px;font-weight:600;color:#1E1C19;margin:0 0 5px;}
  .wi-pr p{font-size:16px;color:#6F6A60;line-height:1.5;margin:0;}
  .wi-helmet{margin-top:16px;display:flex;gap:14px;align-items:flex-start;background:#FDF3EE;border:1px solid #f0cdbd;border-radius:14px;padding:16px 20px;}
  .wi-helmet p{font-size:16px;color:#4a463f;line-height:1.55;margin:0;}
  .wi-helmet strong{color:#1E1C19;}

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

  .wi-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;}
  .wi-card{background:#FAF8F3;border:1px solid rgba(30,28,25,.08);border-radius:12px;padding:18px 20px;}
  .wi-card h4{font-size:16.5px;font-weight:600;color:#1E1C19;margin:0 0 6px;}
  .wi-card p{font-size:16px;color:#4a463f;line-height:1.55;margin:0;}
  .wi-plan-foot{margin-top:18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px 28px;}
  .wi-plan-foot p{font-size:16px;color:#4a463f;line-height:1.55;margin:0;flex:1 1 380px;}
  .wi-terms-link{display:inline-flex;align-items:center;gap:6px;background:#2E4034;color:#fff;font-weight:600;font-size:16px;text-decoration:none;padding:12px 20px;border-radius:10px;white-space:nowrap;}
  .wi-terms-link:focus-visible{outline:2.5px solid #C75A37;outline-offset:2px;}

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
  @media(max-width:900px){.wi-principles,.wi-cards{grid-template-columns:repeat(2,1fr);}}
  @media(max-width:600px){
    /* Instructors: horizontal swipe row with snap; next card peeks in. Bleeds to the screen edges. */
    .wi-team{display:flex;grid-template-columns:none;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;gap:14px;margin:0 calc(-1 * clamp(20px,5vw,48px));padding:4px clamp(20px,5vw,48px) 14px;scroll-padding-left:clamp(20px,5vw,48px);scrollbar-width:none;}
    .wi-team::-webkit-scrollbar{display:none;}
    .wi-team .wi-person{flex:0 0 78%;scroll-snap-align:start;}
  }
  @media(max-width:600px){.wi-cards{grid-template-columns:1fr;}.wi-principles{gap:10px;}.wi-pr{padding:14px 14px 12px;}.wi-pr-ico{width:34px;height:34px;margin-bottom:8px;}.wi-pr h3{font-size:16px;}.wi-pr p{font-size:14.5px;}.wi-card{padding:14px 16px;}.wi-cta a{flex:1 1 100%;}}
  @media(prefers-reduced-motion:reduce){.wi-faq .wi-plus,.wi-faq-chev{transition:none;}}
  @media(max-width:600px){.wi-faq-gsum{padding:16px 16px;}.wi-faq{padding:0 16px;}.wi-faq-h{font-size:20px;}.wi-faq-a{padding-left:0;}}
`

const HelmetIco = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C75A37" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none', marginTop: 1 }} aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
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
        <p className="act-eyebrow">Our approach & safety</p>
        <h2 className="act-h2">Our teaching approach & safety standards</h2>
        <p className="act-sub">The same professional mountain standards we apply in every discipline we guide.</p>
        <ul className="wi-principles">
          {PRINCIPLES.map(p => (
            <li key={p.title} className="wi-pr">
              <span className="wi-pr-ico"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[p.icon] }} /></span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
        <div className="wi-helmet">
          <HelmetIco />
          <p><strong>{HELMET_POLICY}</strong> Instructors may adapt, pause or end a lesson if conditions or behaviour make it unsafe. Full participation rules are in the <Link href={`${TERMS_PATH}#safety`} style={{ color: '#C75A37', fontWeight: 600 }}>lesson terms</Link>.</p>
        </div>
      </section>

      {/* ── Practical information ── */}
      <section id="act-plan" className="act-section">
        <p className="act-eyebrow">Practical info</p>
        <h2 className="act-h2">Good to know before your lesson</h2>
        <div className="wi-cards">
          <div className="wi-card"><h4>Season</h4><p>{SEASON.label}, subject to snow and resort conditions.</p></div>
          <div className="wi-card"><h4>Lesson hours</h4><p>Lessons run {String(LESSON_HOURS.open).padStart(2, '0')}:00–{LESSON_HOURS.close}:00. {DURATIONS.full.label}: {FULL_DAY.instructionHours} h instruction + {FULL_DAY.breakHours} h break.</p></div>
          <div className="wi-card"><h4>Meeting point</h4><p>The exact meeting point in Gudauri is confirmed with you before the lesson.</p></div>
          <div className="wi-card"><h4>Not included</h4><p>Ski or snowboard equipment and lift passes are not included in the lesson price.</p></div>
          <div className="wi-card"><h4>Clothing & helmets</h4><p>Wear warm, waterproof winter clothing, gloves and goggles. A helmet is mandatory for every participant.</p></div>
          {/* data-nosnippet: keep short policy lines out of Google's result snippet (it quoted them instead of the meta description). */}
          <div className="wi-card" data-nosnippet=""><h4>Payment</h4><p>No deposit — the full price is paid on the day of the lesson.</p></div>
        </div>
        <div className="wi-plan-foot" id="act-terms">
          <p>Transfers, equipment rental and lift pass assistance are available upon request.</p>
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
