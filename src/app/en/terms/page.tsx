import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import { CONTACT_EMAIL, PHONE_DISPLAY } from '@/lib/contact'
import { SITE_URL } from '@/lib/site'
import { TERMS_EFFECTIVE, TERMS_PATH, TERMS_VERSION } from '@/data/terms'
import TermsToc from './TermsToc'
import TermsPartA from './TermsPartA'
import TermsPartB from './TermsPartB'
import { X } from './ui'

const description =
  "Read Adventure Experts Georgia's booking conditions, payment and cancellation policies, travel insurance requirements, safety rules and adventure tour responsibilities."

export const metadata: Metadata = {
  // Root layout template adds " | Adventure Experts Georgia".
  title: 'Terms & Conditions',
  description,
  alternates: { canonical: TERMS_PATH },
  openGraph: {
    type: 'website',
    siteName: 'Adventure Experts Georgia',
    title: 'Terms & Conditions | Adventure Experts Georgia',
    description,
    url: `${SITE_URL}${TERMS_PATH}`,
  },
}

const ESSENTIALS: { title: string; text: string; to: Parameters<typeof X>[0]['to'] }[] = [
  { title: 'When your booking is confirmed', text: 'An enquiry is not a booking. Your booking is confirmed when you accept our written offer and we receive the first payment — we then confirm it in writing.', to: 'booking' },
  { title: 'Deposit and final payment', text: 'Nothing is paid with an enquiry. Your offer states each payment and its due date. Multi-day tours: 30% to book, 30% one month before, 40% on arrival. Day tours: 30% to book, the rest on the day.', to: 'payments' },
  { title: 'Cancellation and changes', text: 'Cancel in writing at any time. Multi-day tours: full refund more than 60 days before, and you never pay more than you have already paid. Day tours: full refund if you cancel at least 48 hours before. If we cancel, you can always choose a full refund.', to: 'cancellation' },
  { title: 'Travel insurance', text: 'Health and accident insurance is a legal entry requirement in Georgia. Make sure your policy covers your activities, rescue and evacuation.', to: 'insurance' },
  { title: 'Safety and itinerary flexibility', text: 'Weather and mountain conditions can change plans. Guides may adjust routes for safety, and summits are never guaranteed.', to: 'itinerary-changes' },
  { title: 'How to contact us', text: `Email ${CONTACT_EMAIL} or call / WhatsApp ${PHONE_DISPLAY}. During a trip, speak to your guide first.`, to: 'version' },
]

const QUESTIONS: { q: string; a: string; to: Parameters<typeof X>[0]['to'] }[] = [
  { q: 'Is submitting an enquiry a confirmed booking?', a: 'No. An enquiry does not reserve a place and costs nothing. A booking is confirmed only when you accept our written offer and we receive the first payment.', to: 'booking' },
  { q: 'When do I need to pay?', a: 'Only after we send you a written offer. It lists each payment and its due date. On multi-day tours: 30% to book, 30% one month before, 40% on arrival in Georgia. On day tours: 30% to book and the rest on the day, before the tour starts.', to: 'payments' },
  { q: 'Can I change my travel dates?', a: 'Usually, if there is availability. Ask us in writing; we confirm any price difference before the change takes effect.', to: 'amendments' },
  { q: 'What happens if I cancel?', a: 'You may cancel in writing at any time. On multi-day tours: more than 60 days before, full refund; from 60 days, the 30% booking payment is kept; the second 30% is refunded if you cancel more than 72 hours before the start. Day tours: full refund if you cancel at least 48 hours before the start; after that, or for a no-show, the deposit is kept.', to: 'cancellation' },
  { q: 'What happens if the company cancels?', a: 'You choose between a full refund within 14 days and an alternative trip or date. We never force you to accept a credit.', to: 'our-cancellation' },
  { q: 'What if there are not enough participants?', a: 'We tell you within set notice periods — up to 20 days before longer trips — and you can take a full refund or another option.', to: 'departures' },
  { q: 'What if the weather makes an activity unsafe?', a: 'The guide adapts the plan or offers an alternative. If a significant part of the trip cannot be delivered, you receive a price reduction.', to: 'itinerary-changes' },
  { q: 'What if I cannot complete an activity?', a: 'The guide will look after you safely. No refund is due for activities you choose to miss or cannot complete for personal reasons, but costs we save are refunded.', to: 'emergencies' },
  { q: 'What insurance do I need?', a: 'Health and accident insurance valid in Georgia (a legal entry requirement), plus cover for your activities, rescue and evacuation — required on some trips.', to: 'insurance' },
  { q: 'Who pays for emergency evacuation?', a: 'Normally you or your insurer, unless the emergency was caused by our fault. Immediate or helicopter evacuation cannot be guaranteed in remote areas.', to: 'emergencies' },
  { q: 'Can I join without previous experience?', a: 'Many trips need no experience; technical trips list their requirements on the tour page. Tell us your experience honestly so we can advise you.', to: 'activity-conditions' },
  { q: 'What happens if I damage a rental vehicle?', a: 'It depends on the cause: normal wear and breakdowns are ours, insured damage is subject to the excess, and negligent or deliberate damage is the driver’s.', to: 'self-drive' },
  { q: 'What happens if I miss my transfer?', a: 'Contact us straight away. We help you rejoin where possible; extra transport costs are yours unless the delay was our fault.', to: 'transfers' },
  { q: 'Are meals included?', a: 'It depends on the trip — your offer lists exactly which meals are included. On self-catering camping days we supply cooking equipment, not food.', to: 'meals' },
  { q: 'Can the guide change the itinerary?', a: 'Yes, for safety or because of conditions. Significant changes before departure give you the right to cancel with a full refund.', to: 'itinerary-changes' },
  { q: 'How do I submit a complaint?', a: 'Tell your guide straight away. If it is not resolved, email us with the details and we reply in writing.', to: 'complaints' },
  { q: 'When will I receive a refund?', a: 'Within 14 days of the refund becoming due, to your original payment method where possible.', to: 'complaints' },
]

const css = `
  .t-head{background:linear-gradient(158deg,#34503E 0%,#23332A 46%,#191712 100%);padding:clamp(112px,14vh,136px) clamp(20px,5vw,56px) clamp(32px,5vh,48px);}
  .t-head-in{max-width:1140px;margin:0 auto;}
  .t-eyebrow{font-family:var(--font-hanken),sans-serif;font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:rgba(240,184,148,.85);margin:0 0 12px;}
  .t-head h1{font-family:var(--font-spectral),serif;font-size:clamp(32px,4.6vw,48px);font-weight:500;color:#FAF8F3;line-height:1.05;letter-spacing:-.5px;margin:0 0 12px;}
  .t-lead{font-family:var(--font-hanken),sans-serif;font-size:clamp(15.5px,1.6vw,17px);color:rgba(250,248,243,.8);line-height:1.6;margin:0 0 10px;max-width:720px;}
  .t-meta{font-family:var(--font-hanken),sans-serif;font-size:13.5px;color:rgba(250,248,243,.6);margin:0;}

  .t-body{background:#FAF8F3;padding:clamp(32px,5vh,56px) clamp(20px,5vw,56px) clamp(56px,8vh,96px);}
  .t-wrap{max-width:1140px;margin:0 auto;display:grid;grid-template-columns:240px minmax(0,1fr);gap:0 56px;align-items:start;}

  .t-wrap>aside{align-self:stretch;}
  .t-toc{position:sticky;top:96px;max-height:calc(100vh - 112px);overflow-y:auto;padding:4px 4px 16px 0;overscroll-behavior:contain;}
  .t-toc-label{font-family:var(--font-hanken),sans-serif;font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#6B655C;margin:0 0 10px;}
  .t-toc-list{list-style:none;margin:0;padding:0;border-left:1px solid rgba(30,28,25,.12);}
  .t-toc-list a{display:flex;gap:8px;padding:4px 0 4px 12px;margin-left:-1px;border-left:2px solid transparent;font-family:var(--font-hanken),sans-serif;font-size:13px;line-height:1.4;color:#5A554C;text-decoration:none;}
  .t-toc-list a:hover{color:#A9472A;}
  .t-toc-list a[aria-current=true]{color:#1E1C19;font-weight:600;border-left-color:#C75A37;}
  .t-toc-n{flex:none;width:18px;color:#8C8576;font-variant-numeric:tabular-nums;}
  .t-toc-mobile{display:none;}

  .t-main{max-width:760px;min-width:0;}
  .t-main p,.t-main li,.t-main dd,.t-main dt{font-family:var(--font-hanken),sans-serif;font-size:16.5px;line-height:1.7;color:#3F3B34;}
  .t-main p{margin:0 0 14px;}
  .t-main ul,.t-main ol{margin:0 0 14px;padding-left:22px;}
  .t-main li{margin-bottom:6px;}
  .t-main strong{color:#1E1C19;font-weight:600;}
  .t-main a{color:#A9472A;text-decoration:underline;text-decoration-color:rgba(169,71,42,.35);text-underline-offset:2px;}
  .t-main a:hover{text-decoration-color:#A9472A;}
  .t-main a:focus-visible,.t-toc-list a:focus-visible,.t-top:focus-visible,.t-toc-mobile summary:focus-visible{outline:2.5px solid #C75A37;outline-offset:2px;border-radius:3px;}

  .t-block{margin:0 0 48px;scroll-margin-top:100px;}
  .t-block>h2,.t-section>h2{font-family:var(--font-spectral),serif;font-size:clamp(23px,2.6vw,29px);font-weight:500;color:#1E1C19;line-height:1.2;margin:0 0 16px;padding-bottom:12px;border-bottom:1px solid rgba(30,28,25,.12);display:flex;gap:14px;align-items:baseline;}
  .t-num{font-family:var(--font-hanken),sans-serif;font-size:14px;font-weight:700;letter-spacing:.08em;color:#A9472A;font-variant-numeric:tabular-nums;}
  .t-section{padding:8px 0 30px;margin:0 0 18px;scroll-margin-top:100px;}
  .t-main h3{font-family:var(--font-hanken),sans-serif;font-size:17px;font-weight:700;color:#1E1C19;margin:22px 0 8px;}

  .t-ess{list-style:none;padding:0 !important;margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 28px;}
  .t-ess li{margin:0;padding:14px 0;border-top:1px solid rgba(30,28,25,.1);}
  .t-ess h3{margin:0 0 4px !important;font-size:16px !important;}
  .t-ess p{font-size:15px !important;line-height:1.55 !important;margin:0 0 4px !important;}
  .t-ess a{font-size:14px;font-weight:600;}
  .t-note{font-size:14px !important;color:#6B655C !important;}

  .t-faq details{border-top:1px solid rgba(30,28,25,.1);}
  .t-faq details:last-of-type{border-bottom:1px solid rgba(30,28,25,.1);}
  .t-faq summary{cursor:pointer;list-style:none;padding:13px 32px 13px 0;position:relative;font-family:var(--font-hanken),sans-serif;font-size:16px;font-weight:600;color:#1E1C19;}
  .t-faq summary::-webkit-details-marker{display:none;}
  .t-faq summary::after{content:'+';position:absolute;right:6px;top:10px;font-size:20px;font-weight:400;color:#A9472A;}
  .t-faq details[open] summary::after{content:'–';}
  .t-faq details p{margin:0 0 14px;font-size:15.5px;}

  .t-defs{display:grid;grid-template-columns:170px minmax(0,1fr);gap:6px 18px;margin:0 0 16px;}
  .t-defs dt{font-weight:600;color:#1E1C19 !important;}
  .t-defs dd{margin:0;}
  .t-cols{columns:2;column-gap:28px;}
  .t-cols li{break-inside:avoid;}

  .t-table-wrap{overflow-x:auto;margin:6px 0 18px;border:1px solid rgba(30,28,25,.1);border-radius:10px;background:#fff;}
  .t-table{width:100%;border-collapse:collapse;font-family:var(--font-hanken),sans-serif;}
  .t-table th{text-align:left;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5A554C;background:#F4F1EB;padding:10px 14px;border-bottom:1px solid rgba(30,28,25,.1);}
  .t-table td{font-size:15px;line-height:1.55;color:#3F3B34;padding:11px 14px;border-bottom:1px solid rgba(30,28,25,.07);vertical-align:top;}
  .t-table tr:last-child td{border-bottom:none;}
  .t-table td:first-child{font-weight:600;color:#1E1C19;min-width:150px;}

  .t-contact{background:#23332A;border-radius:12px;padding:22px 24px;margin-top:14px;}
  .t-contact p{color:rgba(250,248,243,.82) !important;font-size:15.5px !important;margin:0 0 8px !important;}
  .t-contact p:last-child{margin:0 !important;}
  .t-contact .t-contact-name{font-weight:700;color:#FAF8F3 !important;}
  .t-contact a{color:#F0B894 !important;}

  .t-top{position:fixed;right:20px;bottom:92px;z-index:30;display:inline-flex;align-items:center;gap:6px;background:#23332A;color:#FAF8F3;font-family:var(--font-hanken),sans-serif;font-size:13.5px;font-weight:600;text-decoration:none;padding:9px 14px;border-radius:999px;box-shadow:0 6px 18px -8px rgba(0,0,0,.45);}

  @media (max-width:960px){
    .t-wrap{grid-template-columns:minmax(0,1fr);}
    .t-toc{display:none;}
    .t-toc-mobile{display:block;margin:0 0 28px;border:1px solid rgba(30,28,25,.12);border-radius:10px;background:#fff;}
    .t-toc-mobile summary{cursor:pointer;padding:13px 16px;font-family:var(--font-hanken),sans-serif;font-size:15px;font-weight:600;color:#1E1C19;}
    .t-toc-mobile nav{padding:0 16px 14px;max-height:60vh;overflow-y:auto;}
  }
  @media (max-width:640px){
    .t-ess{grid-template-columns:minmax(0,1fr);}
    .t-defs{grid-template-columns:minmax(0,1fr);gap:0;}
    .t-defs dd{margin-bottom:10px;}
    .t-cols{columns:1;}
    .t-top{bottom:84px;right:14px;}
    .t-table td,.t-table th{padding:9px 11px;}
  }
  @media print{
    nav,header:not(.t-head),footer,.t-toc,.t-toc-mobile,.t-top,[class*=Floating],[aria-label*=WhatsApp]{display:none !important;}
    .t-head{background:none !important;padding:0 0 12px !important;}
    .t-head h1,.t-lead,.t-meta,.t-eyebrow{color:#000 !important;}
    .t-body{padding:0 !important;background:none !important;}
    .t-wrap{display:block;}
    .t-main{max-width:none;}
    .t-main p,.t-main li,.t-main dd,.t-table td{font-size:11pt !important;color:#000 !important;}
    .t-faq details{display:block;}
    .t-faq details>*{display:block !important;}
    .t-section h2,.t-main h3{break-after:avoid;}
    .t-table-wrap{overflow:visible;border-color:#999;}
    .t-contact{background:none;border:1px solid #999;}
    .t-contact p,.t-contact a,.t-contact .t-contact-name{color:#000 !important;}
  }
`

export default function TermsPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <header className="t-head" id="top">
        <div className="t-head-in">
          <p className="t-eyebrow">Legal · Booking conditions</p>
          <h1>Terms &amp; Conditions</h1>
          <p className="t-lead">
            The conditions that apply when you book a tour, expedition, activity or lesson with Adventure Experts Georgia.
            Please read them before you book — the summary below links to the full terms.
          </p>
          <p className="t-meta">Version {TERMS_VERSION} · Effective {TERMS_EFFECTIVE}</p>
        </div>
      </header>

      <div className="t-body">
        <div className="t-wrap">
          <aside><TermsToc /></aside>

          <article className="t-main">
            {/* Booking Essentials */}
            <section id="essentials" className="t-block" aria-labelledby="essentials-h">
              <h2 id="essentials-h">Booking essentials</h2>
              <ul className="t-ess">
                {ESSENTIALS.map(e => (
                  <li key={e.title}>
                    <h3>{e.title}</h3>
                    <p>{e.text}</p>
                    <X to={e.to}>Read the full terms →</X>
                  </li>
                ))}
              </ul>
              <p className="t-note">This summary is for convenience. The full terms below, and your written booking confirmation, set out your contract.</p>
            </section>

            {/* Common questions */}
            <section id="questions" className="t-block t-faq" aria-labelledby="questions-h">
              <h2 id="questions-h">Common booking questions</h2>
              {QUESTIONS.map(f => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a} <X to={f.to} /></p>
                </details>
              ))}
            </section>

            <TermsPartA />
            <TermsPartB />
          </article>
        </div>
      </div>

      <a href="#top" className="t-top" aria-label="Back to top">↑ Top</a>

      <Footer />
    </>
  )
}
