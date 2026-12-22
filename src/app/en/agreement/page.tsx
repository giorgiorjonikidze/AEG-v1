import type { Metadata } from 'next'
import { readAgreementToken } from '@/lib/agreement-token'
import { kaSans, kaSerif } from '@/app/fonts'
import { AGREEMENT_INTRO, buildAgreement, eur, introKey, prettyDate } from '@/data/agreement'
import { AGREEMENT_KA, buildAgreementKa } from '@/data/agreement-ka'
import { getProgramme } from '@/data/agreement-programmes'
import AgreementDoc from './AgreementDoc'
import { CONTACT_EMAIL, PHONE_DISPLAY, waLink } from '@/lib/contact'
import AgreementForm from './AgreementForm'
import { css } from './styles'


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
  const group = b.mode === 'group'
  const payer = group && !!b.payer
  const ik = introKey(b)
  // Tailor-made programme that shows group totals (deposit + whole price for the travellers).
  const totals = getProgramme(b.programme)?.depositOnly ? (b.members?.length || b.people || 0) : 0
  // Group link with the travellers already listed: show the lead's details (1.2)
  // and Annex 1 in the agreement text before signing too.
  const preLead = group && b.lead ? { name: b.lead.name, passport: b.lead.passport, dob: b.lead.dob, email: b.lead.email, phone: b.lead.phone } : undefined
  // Client links with a fixed traveller list show Annex 1 before signing too.
  const preMembers = preLead || payer ? b.members : undefined

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header className="ag-head">
        <div className="ag-in">
          <p className="ag-eyebrow">{payer ? 'Tour agreement' : group ? 'Group tour agreement' : 'Tour Agreement'} · {b.ref}</p>
          <h1>{b.tour}</h1>
          <p className="ag-lead">{prettyDate(b.start)} – {prettyDate(b.end)}</p>
        </div>
      </header>

      <div className={`ag-in ag-body ${kaSans.variable} ${kaSerif.variable}`}>
        <section className="ag-summary" aria-label="Booking summary">
          <div><span>Dates</span><strong>{prettyDate(b.start)} – {prettyDate(b.end)}</strong></div>
          <div><span>Booking ref.</span><strong>{b.ref}</strong></div>
          {totals ? <>
            <div><span>Total, {totals} travellers</span><strong>{eur(b.price * totals)}</strong></div>
            <div className="ag-sum-hl"><span>Deposit, {totals} travellers</span><strong>{eur(b.deposit * totals)}</strong></div>
          </> : <>
            <div><span>{group ? 'Price per person' : 'Tour price'}</span><strong>{eur(b.price)}</strong></div>
            <div className="ag-sum-hl"><span>{group ? 'Deposit per person' : 'Deposit'}</span><strong>{eur(b.deposit)}</strong></div>
          </>}
        </section>

        <ol className="ag-steps" aria-label="How it works">
          <li><span>1</span>Read the agreement</li>
          <li><span>2</span>{payer ? (b.members ? 'Your details, check the travellers' : 'Your details and the travellers') : group ? (b.members ? 'Your details, check your group' : 'Your details and your group') : 'Fill in your details'}</li>
          <li><span>3</span>Sign with your finger</li>
        </ol>
        <p className="ag-note">{payer && b.members ? 'You book and pay for this tour for the travellers, and you do not travel yourself. We have already listed the travellers. Please fill in your own details, check the list, and sign. Passport numbers we don\'t have yet can be sent to us later. Only you sign.' : payer ? 'You book and pay for this tour for the travellers, and you do not travel yourself. Fill in your details, then the name and date of birth of each traveller. If you don\'t have their passport numbers yet, leave them empty and send them to us later. Only you sign.' : group ? (b.members ? 'The lead traveller signs once for the whole group. We have already listed everyone travelling with you from their passports — please check the list, add your contact details, and sign. Only you sign.' : 'The lead traveller fills this in once for the whole group: your details, then the name, passport number and contact of everyone travelling with you. Only you sign.') : 'Each traveller signs their own agreement, on their own phone.'} You get a signed PDF copy, in Georgian and English, by email straight away. <a href="#sign">Already read it? Go to signing ↓</a></p>

        <AgreementDoc
          en={{ heading: 'The agreement', intro: AGREEMENT_INTRO[ik], sections: buildAgreement(b, preLead, preMembers) }}
          ka={{ heading: AGREEMENT_KA.heading, intro: ik === 'payer' ? AGREEMENT_KA.introPayer : ik === 'group' ? AGREEMENT_KA.introGroup : AGREEMENT_KA.intro, sections: buildAgreementKa(b, preLead, preMembers) }}
        />

        <AgreementForm token={token} group={group} payer={payer} rows={b.people} lead={b.lead} fixedMembers={b.members} />

        <footer className="ag-foot">
          <p>LTD Adventure Experts Georgia · ID 400492846</p>
          <p>Questions? <a href={waLink(`Hi! A question about my Tour Agreement ${b.ref}.`)}>WhatsApp {PHONE_DISPLAY}</a> · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        </footer>
      </div>
    </>
  )
}
