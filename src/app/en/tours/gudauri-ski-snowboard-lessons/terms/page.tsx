import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'
import { SITE_URL } from '@/lib/site'
import { BOOKING_TERMS, EXTRAS, FULL_DAY, HELMET_POLICY, KIDS_GROUP, LESSON_HOURS, PAYMENT_CURRENCIES, TERMS_PATH, TERMS_VERSION, WHATSAPP_URL, WINTER_PATH } from '@/data/winter'

// Full booking terms for Gudauri ski & snowboard lessons. All rules come from
// src/data/winter.ts so this page, the Winter page and the booking form agree.

const path = TERMS_PATH
const title = 'Ski & Snowboard Lesson Terms'
const description = 'Booking, payment, cancellation, weather and safety terms for ski and snowboard lessons in Gudauri with Adventure Experts Georgia.'
const LAST_UPDATED = '4 December 2026'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}${path}` },
  openGraph: { type: 'website', siteName: 'Adventure Experts Georgia', title: `${title} | Adventure Experts Georgia`, description, url: `${SITE_URL}${path}` },
}

const pct = (n: number) => `${Math.round(n * 100)}%`
const hh = (n: number) => `${String(n).padStart(2, '0')}:00`

const css = `
  .wt-hero{background:linear-gradient(158deg,#1C2E24 0%,#191712 60%,#0E0D0B 100%);padding:clamp(120px,16vh,150px) clamp(20px,5vw,48px) clamp(40px,6vh,64px);}
  .wt-hero .wt-back{color:#E8A58C;}
  .wt-hero .wt-eyebrow{color:rgba(250,248,243,.6);}
  .wt-hero h1{color:#FAF8F3;}
  .wt-hero .wt-lead{color:rgba(250,248,243,.82);}
  .wt-hero .wt-meta{color:rgba(250,248,243,.55);margin-bottom:0;}
  .wt{background:#FAF8F3;padding:clamp(36px,5vw,56px) clamp(20px,5vw,48px) clamp(56px,8vw,96px);}
  .wt-inner{max-width:780px;margin:0 auto;}
  .wt-back{display:inline-flex;align-items:center;gap:6px;font-size:15px;font-weight:600;color:#C75A37;text-decoration:none;margin-bottom:22px;}
  .wt-eyebrow{font-size:13px;letter-spacing:3px;text-transform:uppercase;color:#A8A296;margin:0 0 12px;}
  .wt-hero h1{font-family:var(--font-spectral),serif;font-size:clamp(32px,4.5vw,48px);font-weight:500;margin:0 0 12px;line-height:1.1;}
  .wt-lead{font-size:18px;line-height:1.65;color:#5f594f;margin:0 0 8px;}
  .wt-meta{font-size:14px;color:#8C8576;margin:0 0 34px;}
  .wt-toc{background:#fff;border:1px solid rgba(30,28,25,.08);border-radius:14px;padding:18px 22px;margin:0 0 36px;}
  .wt-toc ol{margin:0;padding-left:20px;columns:2;column-gap:28px;}
  .wt-toc li{font-size:15.5px;line-height:1.9;}
  .wt-toc a{color:#2E4034;text-decoration:none;}
  .wt section{scroll-margin-top:110px;padding:26px 0;border-top:1px solid rgba(30,28,25,.08);}
  .wt h2{font-family:var(--font-spectral),serif;font-size:26px;font-weight:500;color:#1E1C19;margin:0 0 12px;}
  .wt p,.wt li{font-size:16.5px;line-height:1.7;color:#3f3b34;}
  .wt p{margin:0 0 10px;}
  .wt ul{margin:0 0 10px;padding-left:20px;}
  .wt-table{width:100%;border-collapse:collapse;margin:6px 0 12px;background:#fff;border:1px solid rgba(30,28,25,.08);border-radius:12px;overflow:hidden;}
  .wt-table th,.wt-table td{text-align:left;padding:12px 16px;font-size:16px;border-bottom:1px solid rgba(30,28,25,.07);}
  .wt-table th{font-size:12.5px;letter-spacing:1.2px;text-transform:uppercase;color:#A8A296;font-weight:600;background:#FAF8F3;}
  .wt-table td:last-child{font-weight:700;color:#1E1C19;white-space:nowrap;}
  .wt-table tr:last-child td{border-bottom:none;}
  .wt-cta{margin-top:30px;background:#23332A;color:#fff;border-radius:16px;padding:26px 26px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;}
  .wt-cta p{color:rgba(255,255,255,.85);margin:0;font-size:16.5px;}
  .wt-cta a{display:inline-flex;align-items:center;justify-content:center;background:#C75A37;color:#fff;font-weight:600;font-size:16px;text-decoration:none;padding:13px 22px;border-radius:10px;}
  .wt a:focus-visible{outline:2.5px solid #C75A37;outline-offset:2px;}
  @media(max-width:600px){.wt-toc ol{columns:1;}.wt-table th,.wt-table td{padding:10px 12px;font-size:15px;}}
`

const SECTIONS = [
  { id: 'booking', label: 'Booking & payment' },
  { id: 'cancellation', label: 'Cancellation & refunds' },
  { id: 'rescheduling', label: 'Rescheduling & changes' },
  { id: 'arrival', label: 'Meeting point & late arrival' },
  { id: 'weather', label: 'Weather & mountain conditions' },
  { id: 'equipment', label: 'Equipment & lift passes' },
  { id: 'safety', label: 'Safety & conduct' },
  { id: 'children', label: 'Children' },
  { id: 'liability', label: 'Insurance & liability' },
  { id: 'contact', label: 'Communication & complaints' },
]

export default function WinterTermsPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header className="wt-hero">
        <div className="wt-inner">
          <Link href={WINTER_PATH} className="wt-back">← Ski & snowboard lessons</Link>
          <p className="wt-eyebrow">Winter · Gudauri</p>
          <h1>{title}</h1>
          <p className="wt-lead">These terms apply to private ski and snowboard lessons, Kids Private lessons and Kids Ski Groups booked with Adventure Experts Georgia in Gudauri.</p>
          <p className="wt-lead" style={{ fontSize: 16 }}>These terms supplement our <Link href="/en/terms" style={{ color: '#E8A58C' }}>General Terms &amp; Conditions</Link> and take precedence in matters specific to ski and snowboard lessons, subject to applicable law. How we handle your data is explained in our <Link href="/en/privacy-policy" style={{ color: '#E8A58C' }}>Privacy Policy</Link>.</p>
          <p className="wt-meta">Last updated: {LAST_UPDATED} · Version {TERMS_VERSION}</p>
        </div>
      </header>
      <div className="wt">
        <div className="wt-inner">

          <nav className="wt-toc" aria-label="On this page">
            <ol>{SECTIONS.map(s => <li key={s.id}><a href={`#${s.id}`}>{s.label}</a></li>)}</ol>
          </nav>

          <section id="booking">
            <h2>1. Booking & payment</h2>
            <ul>
              <li>The person making the booking must be at least 18 years old and books on behalf of everyone in the party.</li>
              <li>Send a booking request on our website — this is not yet a booking and no payment is due. We check instructor availability and confirm the final lesson details and price to you in writing.</li>
              <li>{BOOKING_TERMS.payment}</li>
              <li>Cash payments are accepted in {PAYMENT_CURRENCIES.accepted.join(', ')}. {PAYMENT_CURRENCIES.exchangeRateSource ? `USD and EUR are converted at ${PAYMENT_CURRENCIES.exchangeRateSource}.` : 'If you pay in USD or EUR, the amount is confirmed to you in writing with your booking.'}</li>
              <li>Additional services (transfers, equipment rental, lift passes) are quoted and confirmed separately.</li>
              <li>Once confirmed, your lesson price stays fixed unless we agree changes to the booking.</li>
            </ul>
          </section>

          <section id="cancellation">
            <h2>2. Cancellation & refunds</h2>
            <p>If you cancel, the refund of your deposit depends on how long before the scheduled start of your first lesson we receive your cancellation (Georgian local time):</p>
            <table className="wt-table">
              <thead><tr><th scope="col">When you cancel</th><th scope="col">Refund</th></tr></thead>
              <tbody>
                {BOOKING_TERMS.refundTiers.map(t => <tr key={t.label}><td>{t.label}</td><td>{pct(t.refund)} of deposit</td></tr>)}
              </tbody>
            </table>
            <p>Refunds go back to the original card within {BOOKING_TERMS.refundDays} days. Advance payments for additional services are refunded according to the terms confirmed with their quote.</p>
            <p><strong>Multi-day bookings:</strong> completed lessons remain payable. If we are unable to deliver the remaining lessons, payments for the undelivered lessons are refunded or moved to alternative dates agreed with you. If you want to cancel only some days of a multi-day booking, please contact us — we confirm the applicable conditions in writing.</p>
            <p>If we cancel a lesson — for example a Kids Ski Group that does not reach {KIDS_GROUP.minToRun} children of a similar level — we offer a suitable alternative or a full refund of your deposit. A private lesson at a different price is only arranged with your approval.</p>
          </section>

          <section id="rescheduling">
            <h2>3. Rescheduling & changes</h2>
            <p>{BOOKING_TERMS.rescheduling} Rescheduling does not reset the original cancellation conditions or create additional refund entitlements; the applicable refund conditions are confirmed when the new date is agreed.</p>
            <p>Changes to participants are possible only with our prior approval, subject to the lesson&apos;s restrictions, availability and any agreed price adjustment.</p>
            <p>If your instructor becomes unavailable, we arrange a suitably qualified replacement where possible. If we cannot provide an acceptable replacement, you receive a refund for the undelivered service. If a lesson starts late because of us, we make up the time, extend the lesson or refund the missed part proportionately.</p>
          </section>

          <section id="arrival">
            <h2>4. Meeting point & late arrival</h2>
            <p>Lessons run between {hh(LESSON_HOURS.open)} and {hh(LESSON_HOURS.close)}. We agree the exact meeting point in Gudauri with you before the lesson.</p>
            <p>{BOOKING_TERMS.lateness} If you do not arrive, the lesson counts as a no-show and the deposit is not refunded.</p>
          </section>

          <section id="weather">
            <h2>5. Weather & mountain conditions</h2>
            <ul>
              <li>Lessons go ahead when suitable and reasonably safe terrain is available. A partial lift closure does not automatically mean cancellation — your instructor may adapt the terrain and activities.</li>
              <li>If the resort or the lifts needed for your lesson are closed, or your instructor decides conditions are unsafe, we cancel the lesson and you choose a full refund or a new date.</li>
              <li>If instruction has to stop part-way for safety reasons, we refund or reschedule the undelivered part.</li>
              <li>In snow, cold or wind with safe conditions, lessons go ahead and the normal cancellation terms apply.</li>
            </ul>
          </section>

          <section id="equipment">
            <h2>6. Equipment & lift passes</h2>
            <p>Lessons include the instructor service only. Bring your own or rented skis or snowboard, boots, a helmet, goggles, gloves and warm clothing. A valid lift pass is required where necessary for the agreed lesson and training terrain.</p>
            <p>A full-day lesson runs {hh(LESSON_HOURS.open)}–{hh(LESSON_HOURS.close)}: {FULL_DAY.instructionHours} hours of instruction and a {FULL_DAY.breakHours}-hour break.</p>
            <p>On lessons of 2 hours or more your instructor can help you rent equipment and buy a lift pass — that time counts as lesson time. We can also arrange {EXTRAS.map(x => x.label[0].toLowerCase() + x.label.slice(1)).join(', ')} on request, quoted separately.</p>
          </section>

          <section id="safety">
            <h2>7. Safety & conduct</h2>
            <ul>
              <li>{HELMET_POLICY}</li>
              <li>Standard lessons take place on suitable designated resort terrain. Off-piste skiing, freeride, ski touring and backcountry activities are not included.</li>
              <li>Tell us your real skill level and any health condition or physical limitation that could affect your safety.</li>
              <li>Skiing or snowboarding under the influence of alcohol or drugs is not allowed.</li>
              <li>Follow slope markings, resort rules and your instructor&apos;s safety guidance.</li>
              <li>Your instructor may change, pause or stop a lesson if conditions or a participant&apos;s behaviour make it unsafe.</li>
            </ul>
          </section>

          <section id="children">
            <h2>8. Children</h2>
            <ul>
              <li>A parent or legal guardian must authorise each child&apos;s participation and give the child&apos;s age and experience when booking.</li>
              <li>Parents or guardians must stay contactable throughout the lesson and provide emergency contact details.</li>
              <li>Hand-over and collection are agreed before the lesson; parents or guardians are responsible for their children before and after it.</li>
              <li>Instructors may adapt or end a lesson if a child shows fatigue or distress, or if conditions become unsafe.</li>
            </ul>
          </section>

          <section id="liability">
            <h2>9. Insurance & liability</h2>
            <p>Skiing and snowboarding involve inherent risks that cannot be completely eliminated. Adventure Experts Georgia undertakes to exercise reasonable professional care in organising and delivering its services. Participants remain responsible for their personal medical and rescue expenses, except where Adventure Experts Georgia or another party is legally responsible.</p>
            <p>Any travel insurance required by law for your stay is separate from insurance covering skiing or snowboarding. We strongly recommend insurance that specifically covers skiing or snowboarding, medical treatment and mountain rescue.</p>
            <p>In case of an accident, your instructor gives first aid within their training and calls the resort rescue or emergency services. Please report any accident to us as soon as possible.</p>
            <p>Nothing in these terms limits your statutory consumer rights or any liability that cannot lawfully be excluded.</p>
          </section>

          <section id="contact">
            <h2>10. Communication, complaints & contact</h2>
            <p>Email and WhatsApp are both official channels for your booking. Please give a working email address or a WhatsApp number with your country code, and tell us if it changes — we cannot be responsible for messages that do not reach you because of incorrect contact details.</p>
            <p>If something is not right, tell your instructor straight away so it can be fixed on the day, or write to us — we reply to every complaint in writing. This does not affect your statutory rights.</p>
            <p>Contact: <a href="mailto:info@adventureexpertsgeorgia.com" style={{ color: '#C75A37' }}>info@adventureexpertsgeorgia.com</a> · WhatsApp <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#C75A37' }}>+995 511 50 22 89</a></p>
          </section>

          <div className="wt-cta">
            <p>Ready to book? Choose your lesson, date and times.</p>
            <Link href={`${WINTER_PATH}#act-book`}>Book your lesson</Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
