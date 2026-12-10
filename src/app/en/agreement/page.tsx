import type { Metadata } from 'next'
import { readAgreementToken } from '@/lib/agreement-token'
import { Noto_Sans_Georgian, Noto_Serif_Georgian } from 'next/font/google'
import { buildAgreement, eur, prettyDate } from '@/data/agreement'
import { AGREEMENT_KA, buildAgreementKa } from '@/data/agreement-ka'
import AgreementDoc from './AgreementDoc'
import { CONTACT_EMAIL, PHONE_DISPLAY, waLink } from '@/lib/contact'
import AgreementForm from './AgreementForm'
import { css } from './styles'

// Georgian glyphs for the Georgian version of the text (the site fonts have none).
const kaSans = Noto_Sans_Georgian({ subsets: ['georgian'], weight: ['400', '600', '700'], variable: '--font-ka-sans', display: 'swap' })
const kaSerif = Noto_Serif_Georgian({ subsets: ['georgian'], weight: ['500'], variable: '--font-ka-serif', display: 'swap' })

// Personal signing links: never indexed, never cached.
export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Tour Agreement',
  robots: { index: false, follow: false, nocache: true },
}

export default function AgreementPage({ searchParams }: { searchParams: { b?: string } }) {
  const token = typeof searchParams.b === 'string' ? searchParams.b : ''
  const res = readAgreementToken(token)

  if (!res.ok) {
    const title = res.reason === 'expired' ? 'This signing link has expired' : 'This signing link is not valid'
    return (
      <>
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <header className="ag-head"><div className="ag-in">
          <p className="ag-eyebrow">Tour Agreement</p>
          <h1>{title}</h1>
          <p className="ag-lead">Please open the exact link we sent you, or ask us for a new one.</p>
        </div></header>
        <div className="ag-in ag-help">
          <a className="ag-btn" href={waLink('Hi! I need a new link to sign my Tour Agreement.')}>Message us on WhatsApp</a>
          <p>Or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        </div>
      </>
    )
  }

  const b = res.booking

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header className="ag-head">
        <div className="ag-in">
          <p className="ag-eyebrow">Tour Agreement · {b.ref}</p>
          <h1>{b.tour}</h1>
          <p className="ag-lead">{prettyDate(b.start)} – {prettyDate(b.end)}</p>
        </div>
      </header>

      <div className={`ag-in ag-body ${kaSans.variable} ${kaSerif.variable}`}>
        <section className="ag-summary" aria-label="Booking summary">
          <div><span>Dates</span><strong>{prettyDate(b.start)} – {prettyDate(b.end)}</strong></div>
          <div><span>Booking ref.</span><strong>{b.ref}</strong></div>
          <div><span>Tour price</span><strong>{eur(b.price)}</strong></div>
          <div className="ag-sum-hl"><span>Deposit</span><strong>{eur(b.deposit)}</strong></div>
        </section>

        <ol className="ag-steps" aria-label="How it works">
          <li><span>1</span>Read the agreement</li>
          <li><span>2</span>Fill in your details</li>
          <li><span>3</span>Sign with your finger</li>
        </ol>
        <p className="ag-note">Each traveller signs their own agreement, on their own phone. You get a signed PDF copy, in Georgian and English, by email straight away. <a href="#sign">Already read it? Go to signing ↓</a></p>

        <AgreementDoc
          en={{ heading: 'The agreement', intro: 'This is an individual agreement between the tour operator and the participant named in Section 1.2, who signs it personally.', sections: buildAgreement(b) }}
          ka={{ heading: AGREEMENT_KA.heading, intro: AGREEMENT_KA.intro, sections: buildAgreementKa(b) }}
        />

        <AgreementForm token={token} />

        <footer className="ag-foot">
          <p>LTD Adventure Experts Georgia · ID 400492846</p>
          <p>Questions? <a href={waLink(`Hi! A question about my Tour Agreement ${b.ref}.`)}>WhatsApp {PHONE_DISPLAY}</a> · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        </footer>
      </div>
    </>
  )
}
