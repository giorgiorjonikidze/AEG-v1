import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'
import { CONTACT_EMAIL, PHONE_DISPLAY, PHONE_TEL } from '@/lib/contact'
import { SITE_DOMAIN, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/en/privacy-policy' },
  title: 'Privacy Policy',
  description: 'How Adventure Experts Georgia collects, uses, shares and protects your personal data when you visit our website, send an enquiry, subscribe to our newsletter or travel with us — and how to exercise your rights.',
}

/** Date of the last substantive revision. Update whenever the policy changes. */
const LAST_UPDATED = '10 December 2026'

const SECTIONS = [
  { id: 'who-we-are',      label: '1. Who we are' },
  { id: 'data-we-collect', label: '2. Data we collect' },
  { id: 'how-we-use',      label: '3. How we use it' },
  { id: 'health-data',     label: '4. Health & dietary info' },
  { id: 'newsletter',      label: '5. Newsletter' },
  { id: 'cookies',         label: '6. Cookies & embeds' },
  { id: 'sharing',         label: '7. Who we share with' },
  { id: 'transfers',       label: '8. International transfers' },
  { id: 'retention',       label: '9. How long we keep it' },
  { id: 'your-rights',     label: '10. Your rights' },
  { id: 'complaints',      label: '11. Complaints' },
  { id: 'security',        label: '12. Security' },
  { id: 'children',        label: '13. Children' },
  { id: 'reviews',         label: '14. Published reviews' },
  { id: 'changes',         label: '15. Changes' },
  { id: 'contact',         label: '16. Contact' },
]

const PROVIDERS: { name: string; role: string; data: string; location: string }[] = [
  {
    name: 'Vercel Inc.',
    role: 'Website hosting and server functions',
    data: 'Technical request data (e.g. IP address, browser, pages requested); form submissions pass through its servers on the way to our email',
    location: 'United States / global network',
  },
  {
    name: 'Resend',
    role: 'Sends enquiry emails and auto-replies; holds our newsletter subscriber list and sends newsletter emails',
    data: 'Your enquiry details, email address, and the content of the emails we send you',
    location: 'United States',
  },
  {
    name: 'Google (Google Workspace)',
    role: 'Our business email inbox, where your enquiries and emails to us are received and answered',
    data: 'Everything you send us by form or email, and our replies',
    location: 'United States / global',
  },
  {
    name: 'Google (Analytics)',
    role: 'Website usage statistics — only if you accept analytics cookies',
    data: 'Pages viewed, device and browser information, approximate location, and an "enquiry sent" event (no name, email or message content)',
    location: 'United States / global',
  },
  {
    name: 'Google (Maps)',
    role: 'Route maps embedded on tour pages',
    data: 'Your IP address and browser information, sent by your browser when a map loads',
    location: 'United States / global',
  },
  {
    name: 'WhatsApp (Meta)',
    role: 'Messaging — only if you choose to contact us on WhatsApp',
    data: 'Your phone number, profile name and the messages you send',
    location: 'Global',
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        /* ── Tokens ───────────────────────────────────────────────────── */
        :root {
          --pp-cream:    #FAF8F3;
          --pp-cream2:   #F4F1EB;
          --pp-ink:      #1E1C19;
          --pp-body:     #4A463E;
          --pp-muted:    #6B655C;
          --pp-stone:    #A8A296;
          --pp-terra:    #C75A37;
          --pp-forest:   #2E4034;
          --pp-dark:     #23332A;
          --pp-border:   rgba(30,28,25,.10);
        }

        /* ── Hero ─────────────────────────────────────────────────────── */
        .pp-hero {
          background: linear-gradient(158deg,#34503E 0%,#23332A 46%,#191712 100%);
          padding: clamp(124px,15vh,150px) clamp(20px,5vw,56px) clamp(48px,7vh,80px);
          position: relative;
          overflow: hidden;
        }
        .pp-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(-45deg, rgba(250,248,243,.025) 0, rgba(250,248,243,.025) 1px, transparent 1px, transparent 8px);
          pointer-events: none;
        }
        .pp-hero-inner { max-width: 860px; margin: 0 auto; position: relative; }
        .pp-eyebrow {
          font-family: var(--font-hanken), sans-serif;
          font-size: 11px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase;
          color: rgba(240,184,148,.85);
          margin: 0 0 18px;
        }
        .pp-hero h1 {
          font-family: var(--font-spectral), serif;
          font-size: clamp(36px,6vw,64px); font-weight: 500; color: #FAF8F3;
          line-height: .98; letter-spacing: -1px; margin: 0 0 20px;
        }
        .pp-hero-lead {
          font-family: var(--font-hanken), sans-serif;
          font-size: clamp(15px,1.7vw,17.5px); line-height: 1.65;
          color: rgba(250,248,243,.72);
          max-width: 640px; margin: 0 0 18px;
        }
        .pp-hero-meta {
          font-family: var(--font-hanken), sans-serif;
          font-size: 14px; color: rgba(250,248,243,.5); margin: 0;
        }
        .pp-hero-meta strong { color: rgba(250,248,243,.75); }

        /* ── Body wrapper ─────────────────────────────────────────────── */
        .pp-body { background: var(--pp-cream); padding: clamp(48px,7vh,90px) clamp(20px,5vw,56px); }
        .pp-body-inner {
          max-width: 1100px; margin: 0 auto;
          display: grid; grid-template-columns: 220px minmax(0,1fr); gap: 0 56px; align-items: start;
        }

        /* ── TOC ──────────────────────────────────────────────────────── */
        .pp-toc { position: sticky; top: 96px; padding: 24px 0; }
        .pp-toc-label {
          font-family: var(--font-hanken), sans-serif;
          font-size: 10px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase;
          color: var(--pp-stone); margin: 0 0 14px;
        }
        .pp-toc ul { list-style: none; margin: 0; padding: 0; border-left: 1px solid var(--pp-border); }
        .pp-toc li { margin: 0; }
        .pp-toc a {
          display: block; padding: 5px 0 5px 14px;
          font-family: var(--font-hanken), sans-serif; font-size: 12.5px;
          color: var(--pp-muted); text-decoration: none; transition: color .2s;
          border-left: 2px solid transparent; margin-left: -1px;
        }
        .pp-toc a:hover { color: var(--pp-terra); border-left-color: var(--pp-terra); }

        /* ── Prose ────────────────────────────────────────────────────── */
        .pp-prose { max-width: 720px; min-width: 0; }
        .pp-section { margin-bottom: 56px; scroll-margin-top: 96px; }
        .pp-section:last-child { margin-bottom: 0; }
        .pp-section-num {
          font-family: var(--font-hanken), sans-serif;
          font-size: 10px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase;
          color: var(--pp-terra); margin: 0 0 8px;
        }
        .pp-section h2 {
          font-family: var(--font-spectral), serif;
          font-size: clamp(22px,2.8vw,30px); font-weight: 500; color: var(--pp-ink);
          line-height: 1.1; letter-spacing: -.3px;
          margin: 0 0 20px; padding-bottom: 14px; border-bottom: 1px solid var(--pp-border);
        }
        .pp-prose p {
          font-family: var(--font-hanken), sans-serif;
          font-size: clamp(15px,1.6vw,17px); color: var(--pp-body); line-height: 1.72;
          margin: 0 0 16px;
        }
        .pp-prose p:last-child { margin-bottom: 0; }
        .pp-prose ul, .pp-prose ol {
          font-family: var(--font-hanken), sans-serif;
          font-size: clamp(15px,1.6vw,17px); color: var(--pp-body); line-height: 1.72;
          margin: 0 0 16px; padding-left: 22px;
        }
        .pp-prose li { margin-bottom: 6px; }
        .pp-prose strong { color: var(--pp-ink); font-weight: 600; }
        .pp-prose a { color: var(--pp-terra); text-decoration: underline; text-decoration-color: rgba(199,90,55,.35); text-underline-offset: 2px; }
        .pp-prose a:hover { text-decoration-color: var(--pp-terra); }
        .pp-prose h3 {
          font-family: var(--font-hanken), sans-serif;
          font-size: 13px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase;
          color: var(--pp-ink); margin: 24px 0 8px;
        }

        /* summary box */
        .pp-glance {
          background: #fff; border: 1px solid var(--pp-border); border-radius: 16px;
          padding: clamp(20px,3vw,28px); margin: 0 0 56px;
        }
        .pp-glance h2 {
          font-family: var(--font-spectral), serif; font-weight: 500; color: var(--pp-ink);
          border: none; padding: 0; margin: 0 0 12px; font-size: clamp(20px,2.4vw,24px); line-height: 1.15;
        }
        .pp-glance ul { margin: 0; }

        /* callout */
        .pp-note {
          background: var(--pp-cream2); border-left: 3px solid var(--pp-stone); border-radius: 0 8px 8px 0;
          padding: 12px 16px; margin: 16px 0;
          font-family: var(--font-hanken), sans-serif; font-size: 14px; color: var(--pp-muted); line-height: 1.6;
        }
        .pp-note strong { color: var(--pp-body); }

        /* table */
        .pp-table-wrap { overflow-x: auto; margin: 16px 0 24px; -webkit-overflow-scrolling: touch; }
        .pp-table { width: 100%; min-width: 520px; border-collapse: collapse; font-family: var(--font-hanken), sans-serif; font-size: 14.5px; }
        .pp-table thead tr { background: var(--pp-forest); }
        .pp-table thead th {
          color: rgba(250,248,243,.88); font-weight: 600; font-size: 11px; letter-spacing: .1em; text-transform: uppercase;
          padding: 11px 16px; text-align: left;
        }
        .pp-table tbody tr { border-bottom: 1px solid var(--pp-border); }
        .pp-table tbody tr:last-child { border-bottom: none; }
        .pp-table tbody td { padding: 12px 16px; color: var(--pp-body); vertical-align: top; line-height: 1.55; }
        .pp-table tbody tr:nth-child(even) td { background: rgba(250,248,243,.6); }
        .pp-table tbody td:first-child { font-weight: 500; color: var(--pp-ink); }

        /* rights grid */
        .pp-rights { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px; margin: 16px 0 24px; }
        .pp-right-card { background: #fff; border: 1px solid var(--pp-border); border-radius: 12px; padding: 14px 16px; }
        .pp-right-card strong {
          display: block; font-family: var(--font-hanken), sans-serif;
          font-size: 13px; font-weight: 700; color: var(--pp-forest); margin-bottom: 4px;
        }
        .pp-right-card span { font-family: var(--font-hanken), sans-serif; font-size: 13px; color: var(--pp-muted); line-height: 1.5; }

        /* contact card */
        .pp-contact-card { background: var(--pp-dark); border-radius: 16px; padding: 28px 30px; margin-top: 20px; }
        .pp-prose .pp-contact-card p { color: rgba(250,248,243,.72); }
        .pp-prose .pp-contact-card strong { color: rgba(250,248,243,.92); }
        .pp-prose .pp-contact-card a { color: #F0B894; text-decoration-color: rgba(240,184,148,.35); }
        .pp-prose .pp-contact-card a:hover { color: #FAF8F3; }

        /* ── Responsive ───────────────────────────────────────────────── */
        @media (max-width: 800px) {
          .pp-body-inner { grid-template-columns: minmax(0,1fr); }
          .pp-toc { display: none; }
          .pp-contact-card { padding: 22px 20px; }
        }
      ` }} />

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="pp-hero">
        <div className="pp-hero-inner">
          <p className="pp-eyebrow">Legal · Privacy</p>
          <h1>Privacy Policy</h1>
          <p className="pp-hero-lead">
            What personal data we collect when you visit our website, contact us or travel with us,
            why we need it, who we share it with, and how you can control it.
          </p>
          <p className="pp-hero-meta">
            <strong>Last updated:</strong> {LAST_UPDATED}
          </p>
        </div>
      </section>

      {/* ── Body ──────────────────────────────────────────────────────── */}
      <div className="pp-body">
        <div className="pp-body-inner">

          {/* TOC */}
          <nav className="pp-toc" aria-label="Page sections">
            <p className="pp-toc-label">Contents</p>
            <ul>
              {SECTIONS.map(s => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Prose */}
          <div className="pp-prose">

            {/* At a glance */}
            <div className="pp-glance">
              <h2>In short</h2>
              <ul>
                <li>We collect what you send us — mainly your name, contact details and trip wishes — so we can answer your enquiry and run your trip.</li>
                <li>We don&rsquo;t sell your data, and we don&rsquo;t use advertising trackers.</li>
                <li>Google Analytics only runs if you accept analytics cookies. You can change your choice at any time.</li>
                <li>We only email you newsletters if you sign up, and you can unsubscribe whenever you like.</li>
                <li>You can ask us to see, correct or delete your data by emailing <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</li>
              </ul>
            </div>

            {/* 1 */}
            <section id="who-we-are" className="pp-section">
              <p className="pp-section-num">Section 01</p>
              <h2>Who we are</h2>
              <p>
                This Privacy Policy explains how <strong>Adventure Experts Georgia</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
                &ldquo;our&rdquo;) collects and uses personal data when you visit{' '}
                <a href={SITE_URL}>{SITE_DOMAIN}</a>, send us an enquiry, subscribe to our newsletter, or
                travel with us. We decide how and why your personal data is used, which makes us the{' '}
                <strong>data controller</strong>.
              </p>
              <ul>
                <li><strong>Identification code:</strong> 400492846</li>
                <li><strong>Based in:</strong> Tbilisi, Georgia</li>
                <li><strong>Email:</strong> <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
                <li><strong>Phone / WhatsApp:</strong> <a href={PHONE_TEL}>{PHONE_DISPLAY}</a></li>
              </ul>
              <p>
                We process personal data in accordance with the <strong>Law of Georgia on Personal Data Protection</strong>.
                Because we also offer our tours to travellers in the European Union and European Economic Area, the{' '}
                <strong>EU General Data Protection Regulation (GDPR)</strong> may apply to some of our processing as well.
                Where it does, you have the rights it gives you, described in section 10.
              </p>
            </section>

            {/* 2 */}
            <section id="data-we-collect" className="pp-section">
              <p className="pp-section-num">Section 02</p>
              <h2>The data we collect</h2>

              <h3>When you send an enquiry</h3>
              <p>Our contact form and the enquiry form on each tour page ask for:</p>
              <ul>
                <li>Your name, and your email address and/or phone/WhatsApp number</li>
                <li>Preferred travel dates, number of travellers and, if you choose, a specific group departure</li>
                <li>Optional details: country you&rsquo;re travelling from, what you&rsquo;re interested in, private or group preference, how you heard about us, and your message</li>
              </ul>
              <p>
                We also record which page the form was sent from, the site language and the time it was sent,
                so we know which tour you&rsquo;re asking about.
              </p>

              <h3>When you contact us directly</h3>
              <p>
                If you email us, call us or message us on WhatsApp, we receive your contact details and whatever you
                choose to tell us in that conversation.
              </p>

              <h3>When you subscribe to our newsletter</h3>
              <p>Your email address — see section 5.</p>

              <h3>When you book and travel with us</h3>
              <ul>
                <li>Names and contact details of the people travelling, trip dates and the services booked</li>
                <li>Payment and invoicing records (amounts, dates, payer details). Payments are not taken on this website, and we do not see or store your full card number</li>
                <li>Health, fitness, medical and dietary information that you give us so we can run your trip safely — see section 4</li>
              </ul>

              <h3>When you sign your tour agreement online</h3>
              <p>
                We send each traveller a personal link to read and sign their tour agreement on our website. The form asks for:
              </p>
              <ul>
                <li>Your full name as in your passport, passport number and date of birth</li>
                <li>Your email address, phone/WhatsApp number and an emergency contact (name and phone)</li>
                <li>Your health conditions, how much hiking you can do and, if you choose, allergies or diet — see section 4</li>
                <li>Your signature, drawn on the screen</li>
              </ul>
              <p>
                To show when and how the agreement was signed, we also record the date and time of signing, your IP
                address and your browser/device type. The signed agreement is created as a PDF and emailed to you and to
                us; it is not stored on the website.
              </p>

              <h3>Collected automatically</h3>
              <ul>
                <li>
                  <strong>Technical data:</strong> like any website, our hosting provider receives your IP address,
                  browser and device type, and the pages you request, in order to deliver the site and keep it secure.
                </li>
                <li>
                  <strong>Analytics:</strong> only if you accept analytics cookies — see section 6 and our{' '}
                  <Link href="/en/cookie-policy">Cookie Policy</Link>.
                </li>
              </ul>
            </section>

            {/* 3 */}
            <section id="how-we-use" className="pp-section">
              <p className="pp-section-num">Section 03</p>
              <h2>How we use it, and our legal basis</h2>
              <p>
                We only use your personal data where the law allows it. The table below shows what we use it for and
                the legal ground we rely on for each purpose.
              </p>
              <div className="pp-table-wrap">
                <table className="pp-table">
                  <thead>
                    <tr>
                      <th>Purpose</th>
                      <th>Legal basis</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Answering your enquiry, sending you an automatic confirmation, and planning a trip with you</td>
                      <td>Steps you ask us to take before entering into a contract</td>
                    </tr>
                    <tr>
                      <td>Delivering and managing a booked trip, including passing the necessary details to guides and partners</td>
                      <td>Performance of our contract with you</td>
                    </tr>
                    <tr>
                      <td>Signing your tour agreement online and keeping the signed copy, including the record of when and how it was signed</td>
                      <td>Performance of our contract with you, and our legitimate interest in being able to show that the agreement was signed</td>
                    </tr>
                    <tr>
                      <td>Using health, medical and dietary information to run your trip safely</td>
                      <td>Your explicit consent (and, in an emergency, protecting your vital interests)</td>
                    </tr>
                    <tr>
                      <td>Sending our newsletter</td>
                      <td>Your consent, which you can withdraw at any time</td>
                    </tr>
                    <tr>
                      <td>Keeping invoices and accounting records</td>
                      <td>Legal obligation</td>
                    </tr>
                    <tr>
                      <td>Measuring how the website is used (Google Analytics)</td>
                      <td>Your consent via our cookie banner</td>
                    </tr>
                    <tr>
                      <td>Hosting the website, keeping it secure and preventing spam submissions</td>
                      <td>Our legitimate interest in running a safe, working website</td>
                    </tr>
                    <tr>
                      <td>Dealing with complaints and legal claims</td>
                      <td>Our legitimate interest, and legal obligation where applicable</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>We do not use your data for automated decision-making or profiling that has legal or similarly significant effects on you.</p>
            </section>

            {/* 4 */}
            <section id="health-data" className="pp-section">
              <p className="pp-section-num">Section 04</p>
              <h2>Health, medical and dietary information</h2>
              <p>
                Many of our trips are physically demanding or take place in remote mountain areas. Before a trip we may
                ask about your fitness, relevant medical conditions, allergies and dietary needs, and you may also tell
                us about them yourself. This is <strong>special category data</strong>, which the law protects more strictly.
              </p>
              <ul>
                <li>We only ask for what is relevant to your safety and comfort on the trip.</li>
                <li>We use it with your <strong>explicit consent</strong>, and only for that trip.</li>
                <li>We share it only with the guides and partners who need it to look after you (for example, a cook who needs to know about an allergy).</li>
                <li>We delete it once it is no longer needed for your trip — see section 9.</li>
              </ul>
              <p>
                You don&rsquo;t have to share this information, but if you don&rsquo;t, we may not be able to confirm
                that a trip is suitable or safe for you.
              </p>
            </section>

            {/* 5 */}
            <section id="newsletter" className="pp-section">
              <p className="pp-section-num">Section 05</p>
              <h2>Our newsletter</h2>
              <p>
                If you sign up in the website footer, we add your email address to our newsletter list (held by our
                email provider, Resend) and send you a welcome email. From then on we occasionally send adventure
                inspiration, new tours and travel tips.
              </p>
              <p>
                You can <strong>unsubscribe at any time</strong> using the link in any newsletter, or by emailing us.
                Unsubscribing does not affect emails about a trip you have enquired about or booked. We do not add
                people who only send an enquiry to the newsletter list.
              </p>
            </section>

            {/* 6 */}
            <section id="cookies" className="pp-section">
              <p className="pp-section-num">Section 06</p>
              <h2>Cookies, analytics and embedded content</h2>
              <p>
                We use one strictly necessary cookie to remember your cookie choice. We use{' '}
                <strong>Google Analytics</strong> to understand how the site is used, but only if you accept analytics
                cookies. Until you do, the Google Analytics script is not loaded at all. You can accept, reject or
                change your choice at any time using <strong>&ldquo;Cookie settings&rdquo;</strong> in the footer.
                We do not use advertising or social-media tracking pixels.
              </p>
              <p>
                Some tour pages show an <strong>embedded Google Map</strong> of the route. When a map loads, your browser
                connects to Google, which receives your IP address and may set its own cookies under Google&rsquo;s
                policies. Links to WhatsApp, Instagram or Facebook take you to those services, which have their own privacy
                policies.
              </p>
              <p>
                Full details of each cookie, what it does and how long it lasts are in our{' '}
                <Link href="/en/cookie-policy">Cookie Policy</Link>.
              </p>
            </section>

            {/* 7 */}
            <section id="sharing" className="pp-section">
              <p className="pp-section-num">Section 07</p>
              <h2>Who we share data with</h2>
              <p>We <strong>do not sell</strong> your personal data. We share it only with:</p>

              <h3>Service providers</h3>
              <p>Companies that provide the tools we use to run our business, acting on our instructions:</p>
              <div className="pp-table-wrap">
                <table className="pp-table">
                  <thead>
                    <tr>
                      <th>Provider</th>
                      <th>What they do for us</th>
                      <th>Data involved</th>
                      <th>Location</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PROVIDERS.map(p => (
                      <tr key={p.name}>
                        <td>{p.name}</td>
                        <td>{p.role}</td>
                        <td>{p.data}</td>
                        <td>{p.location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                When you pay for a booking, the payment is handled by the bank or payment provider named in the payment
                link or invoice we send you, which processes your payment details under its own terms.
              </p>

              <h3>Guides and local partners</h3>
              <p>
                Our guides, drivers, accommodation hosts and activity partners in Georgia receive the details they need
                to deliver your trip — for example names, group size, dates, and any dietary or medical information
                relevant to your safety.
              </p>

              <h3>Authorities and advisers</h3>
              <p>
                Public authorities, when the law requires it (for example tax authorities, or permits for restricted
                areas), and our professional advisers such as accountants or lawyers, under a duty of confidentiality.
              </p>
            </section>

            {/* 8 */}
            <section id="transfers" className="pp-section">
              <p className="pp-section-num">Section 08</p>
              <h2>International transfers</h2>
              <p>
                Several of our service providers (listed in section 7) are based in, or store data in, countries outside
                Georgia, including the <strong>United States</strong>. This means your data may be transferred abroad when
                you use our website or contact us.
              </p>
              <p>
                We use established providers that commit contractually to protecting personal data, and we make such
                transfers only on the grounds permitted by the Law of Georgia on Personal Data Protection and, where it
                applies, the GDPR. You can contact us for more information about the safeguards used for a particular
                provider.
              </p>
            </section>

            {/* 9 */}
            <section id="retention" className="pp-section">
              <p className="pp-section-num">Section 09</p>
              <h2>How long we keep it</h2>
              <p>
                Our website does not keep its own database of enquiries or customers. Your data is held in the places
                described below, and we keep it only for as long as it is needed for the purpose it was collected for.
                Except where stated (cookies and analytics), deletion is done by us manually rather than automatically.
              </p>
              <ul>
                <li>
                  <strong>Enquiries that don&rsquo;t lead to a booking:</strong> kept in our business email inbox while
                  we are discussing a possible trip with you, and for as long as it is reasonably likely that you will
                  come back to us about the same trip. When that is no longer the case, we delete them. You can ask us
                  to delete your enquiry at any time.
                </li>
                <li>
                  <strong>Booking records and correspondence:</strong> kept for the duration of the trip and afterwards
                  for as long as we may need them to answer questions, handle complaints, or establish or defend legal
                  claims, taking into account the limitation periods that apply under Georgian law.
                </li>
                <li>
                  <strong>Signed tour agreements</strong> (including the signature record): kept with your booking
                  records, for as long as we may need them to establish or defend legal claims under Georgian law.
                </li>
                <li>
                  <strong>Invoices, payments and accounting records:</strong> kept for the period that Georgian tax and
                  accounting law requires us to keep them, even if you ask us to delete other data.
                </li>
                <li>
                  <strong>Health, medical and dietary information:</strong> kept only until your trip is over, and then
                  deleted. We keep it longer only if it is needed to deal with an incident that happened during the trip,
                  and only for as long as that is necessary.
                </li>
                <li>
                  <strong>Newsletter subscription:</strong> your email address stays on our newsletter list, together with
                  the date you subscribed, until you unsubscribe. After you unsubscribe, we may keep your address marked as
                  unsubscribed so that we don&rsquo;t email you again by mistake.
                </li>
                <li>
                  <strong>Copies of emails sent by our email provider:</strong> our email delivery provider keeps logs of
                  the emails it sends for us (such as automatic replies) for a limited period under its own retention
                  settings.
                </li>
                <li>
                  <strong>Cookie choice:</strong> stored in a cookie on your device that expires automatically after
                  182 days (about 6 months), after which we ask again. You can change it sooner via
                  &ldquo;Cookie settings&rdquo;.
                </li>
                <li>
                  <strong>Analytics data</strong> (only if you accepted analytics cookies): Google Analytics cookies on
                  your device expire after up to 2 years, or are deleted straight away if you withdraw consent. Usage
                  reports in Google Analytics are kept for the data-retention period configured in our Google Analytics
                  account and are then deleted automatically by Google.
                </li>
              </ul>
            </section>

            {/* 10 */}
            <section id="your-rights" className="pp-section">
              <p className="pp-section-num">Section 10</p>
              <h2>Your rights</h2>
              <p>
                Under the Law of Georgia on Personal Data Protection — and, where it applies, the GDPR — you have the
                right to:
              </p>
              <div className="pp-rights">
                {[
                  { right: 'Be informed', desc: 'Know what data we process about you, why, and who receives it.' },
                  { right: 'Access', desc: 'Get a copy of the personal data we hold about you.' },
                  { right: 'Correct', desc: 'Have inaccurate or incomplete data corrected.' },
                  { right: 'Delete', desc: 'Ask us to delete your data when we no longer have a reason to keep it.' },
                  { right: 'Restrict', desc: 'Ask us to pause using your data in certain situations.' },
                  { right: 'Object', desc: 'Object to use based on our legitimate interests, and to direct marketing at any time.' },
                  { right: 'Portability', desc: 'Receive data you gave us in a structured, machine-readable format.' },
                  { right: 'Withdraw consent', desc: 'Withdraw consent at any time. This does not affect what we did before.' },
                ].map(r => (
                  <div key={r.right} className="pp-right-card">
                    <strong>{r.right}</strong>
                    <span>{r.desc}</span>
                  </div>
                ))}
              </div>
              <p>
                To use any of these rights, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We may ask
                you to confirm your identity before acting on the request. We respond free of charge and within the time
                limits set by law. Some rights have legal exceptions — for example, we must keep accounting records even
                if you ask us to delete them — and if that applies, we will explain why.
              </p>
            </section>

            {/* 11 */}
            <section id="complaints" className="pp-section">
              <p className="pp-section-num">Section 11</p>
              <h2>Complaints</h2>
              <p>
                If you have a concern, please contact us first. We&rsquo;ll do our best to resolve it.
              </p>
              <p>
                You also have the right to complain to the supervisory authority. In Georgia this is the{' '}
                <strong>State Audit Office of Georgia</strong>, which took over the personal data protection functions of the
                former Personal Data Protection Service in March 2026. Its{' '}
                <a href="https://sao.ge/about-us/pdpportal" target="_blank" rel="noopener noreferrer">Personal Data Protection Portal</a>{' '}
                (in Georgian) provides the complaint form. You can also contact it at{' '}
                <a href="mailto:sao@sao.ge">sao@sao.ge</a> or <a href="tel:+995322438181">+995 32 243 81 81</a>.
              </p>
              <p>
                If you live in the EU or EEA, you can also complain to the data protection authority in your country
                (see the{' '}
                <a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en" target="_blank" rel="noopener noreferrer">list of EU/EEA authorities</a>).
              </p>
            </section>

            {/* 12 */}
            <section id="security" className="pp-section">
              <p className="pp-section-num">Section 12</p>
              <h2>Security</h2>
              <p>
                We take reasonable technical and organisational steps to protect your data. Our website is served only over
                an encrypted (HTTPS) connection. Enquiry forms do not save your details in a website database — they are
                delivered directly to our business inbox. We share data only with people and providers who need it.
              </p>
              <p>
                No method of transmission or storage is completely secure. If a security incident is likely to affect your
                rights, we will notify the supervisory authority and, where required, you, as the law requires.
              </p>
            </section>

            {/* 13 */}
            <section id="children" className="pp-section">
              <p className="pp-section-num">Section 13</p>
              <h2>Children</h2>
              <p>
                Our website and booking process are intended for adults. Some of our trips welcome families, and in that
                case we collect the details we need about a child (such as name, age and any health or dietary needs)
                from their parent or guardian, and use them only to run the trip safely.
              </p>
              <p>
                We do not knowingly collect personal data directly from children. If you believe a child has sent us their
                data without a parent&rsquo;s knowledge, please contact us and we will delete it.
              </p>
            </section>

            {/* 14 */}
            <section id="reviews" className="pp-section">
              <p className="pp-section-num">Section 14</p>
              <h2>Published reviews</h2>
              <p>
                We show selected reviews that travellers have posted publicly on our Google Business Profile, with the
                reviewer&rsquo;s name as it appears there. If you&rsquo;d like your review removed from our website, email us
                and we will take it down.
              </p>
            </section>

            {/* 15 */}
            <section id="changes" className="pp-section">
              <p className="pp-section-num">Section 15</p>
              <h2>Changes to this policy</h2>
              <p>
                We may update this policy when our services, tools or legal requirements change. We will post the new
                version here with a revised &ldquo;Last updated&rdquo; date. If the changes are significant, we will make
                that clear on the website or tell you directly where appropriate.
              </p>
            </section>

            {/* 16 */}
            <section id="contact" className="pp-section">
              <p className="pp-section-num">Section 16</p>
              <h2>Contact</h2>
              <p>For any question or request about your personal data:</p>
              <div className="pp-contact-card">
                <p>
                  <strong>Adventure Experts Georgia</strong><br />
                  Identification code: 400492846<br />
                  Tbilisi, Georgia<br />
                  <strong>Email:</strong> <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><br />
                  <strong>Phone / WhatsApp:</strong> <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
                </p>
                <p style={{ marginTop: 16, fontSize: '13.5px' }}>
                  You can also complain to the <strong>State Audit Office of Georgia</strong> or, in the EU/EEA, to your
                  local data protection authority. See section 11.
                </p>
              </div>
            </section>

          </div>{/* /pp-prose */}
        </div>{/* /pp-body-inner */}
      </div>{/* /pp-body */}

      <Footer />
    </>
  )
}
