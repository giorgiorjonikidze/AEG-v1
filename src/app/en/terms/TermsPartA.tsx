import Link from 'next/link'
import { CONTACT_EMAIL, PHONE_DISPLAY, PHONE_TEL } from '@/lib/contact'
import { BOOKING_TERMS, TERMS_PATH as WINTER_TERMS_PATH } from '@/data/winter'
import { COMPANY, MIN_GROUP_NOTICE, MULTIDAY_CANCELLATION, MULTIDAY_PAYMENT, MULTIDAY_SCOPE, MULTIDAY_SCOPE_TITLE, DAY_CANCELLATION, DAY_PAYMENT, REFUND_DAYS } from '@/data/terms'
import { Sec, X } from './ui'

const pct = (n: number) => `${Math.round(n * 100)}%`

/** Sections 01–16 of the General Terms & Conditions. */
export default function TermsPartA() {
  return (
    <>
      {/* 01 ─────────────────────────────────────────────────────────────── */}
      <Sec id="about">
        <p>
          These Terms &amp; Conditions (“Terms”) form the contract between you and <strong>{COMPANY.tradingName}</strong>,
          identification code {COMPANY.idCode}, based in {COMPANY.city}, {COMPANY.country} (“we”, “us”, “our”).
          You can contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or on{' '}
          <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> (phone and WhatsApp).
        </p>
        <h3>Who and what these Terms cover</h3>
        <p>
          These Terms apply to every tour, expedition, activity, lesson, transfer and other travel service you book
          with us — whether it is a scheduled group departure, a private trip, a tailor-made trip or a day tour.
        </p>
        <dl className="t-defs">
          <dt>Customer / you</dt><dd>The person who makes a booking with us, and each participant named in it.</dd>
          <dt>Lead traveller</dt><dd>The person who makes the booking on behalf of a group and is our main contact for it.</dd>
          <dt>Participant</dt><dd>Any person named in a booking who takes part in the trip or activity.</dd>
          <dt>Booking</dt><dd>A confirmed contract for services, formed as described in <X to="booking" />.</dd>
          <dt>Trip / tour</dt><dd>The services described in your written booking offer and confirmation, including multi-day tours, expeditions, day tours and lessons.</dd>
          <dt>Package</dt><dd>A trip combining two or more different types of travel services — for example guiding, accommodation and transport — sold together at one price.</dd>
          <dt>Activity</dt><dd>A guided outdoor activity such as trekking, climbing, caving, canyoning, cycling, off-road driving or skiing.</dd>
        </dl>
        <h3>How these Terms fit with other conditions</h3>
        <ol>
          <li><strong>These General Terms</strong> set the common framework for all bookings.</li>
          <li><strong>Activity- and product-specific conditions</strong> add rules for particular services — for example our <Link href={WINTER_TERMS_PATH}>Ski &amp; Snowboard Lesson Terms</Link>, the vehicle agreement for self-drive expeditions (<X to="self-drive" />) and the conditions in <X to="activity-conditions" />. Where they deal with a specific matter, they apply to that matter.</li>
          <li><strong>Your written booking offer and confirmation</strong> state the agreed services, price, payment schedule and any conditions particular to your trip.</li>
        </ol>
        <p>
          Nothing in these Terms or in any product-specific conditions removes or limits rights you have under laws
          that cannot be excluded by contract, including Georgian consumer protection law.
        </p>
      </Sec>

      {/* 02 ─────────────────────────────────────────────────────────────── */}
      <Sec id="booking">
        <h3>The five stages of a booking</h3>
        <div className="t-table-wrap">
          <table className="t-table">
            <thead><tr><th scope="col">Stage</th><th scope="col">What it means</th><th scope="col">Binding?</th></tr></thead>
            <tbody>
              <tr><td>Booking enquiry</td><td>You send a request through our website, by email or on WhatsApp. No payment is taken.</td><td>No — it does not reserve a place.</td></tr>
              <tr><td>Provisional reservation</td><td>Where we agree to hold a place or service for you for a limited time while you decide, we tell you in writing until when.</td><td>No — it lapses if not confirmed in time.</td></tr>
              <tr><td>Written offer</td><td>We send you the trip details, price, inclusions, exclusions, payment schedule and applicable conditions.</td><td>No — until you accept and pay.</td></tr>
              <tr><td>Confirmed booking</td><td>You accept the offer and these Terms, and we receive the first payment due. We then send written confirmation.</td><td>Yes.</td></tr>
              <tr><td>Confirmed (guaranteed) departure</td><td>For group departures: the minimum number of participants has been reached and we tell you the departure will run (<X to="departures" />).</td><td>Yes — the departure is confirmed to run.</td></tr>
            </tbody>
          </table>
        </div>
        <h3>When the contract is formed</h3>
        <p>
          A binding contract is formed when (a) you have accepted our written offer, including these Terms and any
          product-specific conditions it refers to, and (b) we have received the first payment due under the offer.
          We then send you a written booking confirmation by email. A booking is “completed” in payment terms only once
          every instalment has been received.
        </p>
        <h3>Availability and offers</h3>
        <p>
          Places and services are subject to availability until your booking is confirmed. Prices and availability
          shown on our website or in an offer may change until then. An offer states how long it remains valid.
        </p>
        <h3>Information you give us</h3>
        <p>
          You must give us accurate and complete information for every participant — names as shown in passports,
          contact details, and the information we ask for about experience, health and dietary needs
          (<X to="health" />). Please check your confirmation carefully and tell us straight away if anything is
          wrong. If information you give us is incorrect, we will help to correct it, but any reasonable extra costs
          that result may be charged to you.
        </p>
        <h3>The lead traveller</h3>
        <p>
          The lead traveller must be at least 18 years old and confirms that they are authorised to accept these
          Terms for everyone in the booking, that the information given about each participant is accurate, and that
          they have each participant’s permission to share it with us. The lead traveller is responsible for passing
          on our communications to the group and for making payments, unless we agree otherwise. Each participant is
          personally responsible for following these Terms, including the safety and conduct rules.
        </p>
        <h3>Booking errors and bookings through third parties</h3>
        <p>
          If we make an obvious error in an offer or confirmation (for example a mistyped price or date), we will tell
          you as soon as we notice it and offer the correct terms; you may then accept them or cancel and receive a
          full refund of what you have paid. If you book through a travel agent or another intermediary, your
          contract for the trip is still with us unless your confirmation states otherwise, and messages you send to
          that intermediary about the trip are treated as sent to us.
        </p>
      </Sec>

      {/* 03 ─────────────────────────────────────────────────────────────── */}
      <Sec id="prices">
        <h3>How prices are shown</h3>
        <ul>
          <li><strong>Per person</strong> — most tours are priced per person. Group-departure prices are per person for a place in the group.</li>
          <li><strong>Private trips</strong> — the per-person price usually depends on the number of travellers. Your offer states the price for your group size.</li>
          <li><strong>Vehicle occupancy</strong> — on self-drive expeditions the per-person price depends on how many people share a vehicle (<X to="self-drive" />).</li>
          <li><strong>Lessons</strong> — ski and snowboard lessons are priced per instructor and lesson, as set out in the lesson terms.</li>
        </ul>
        <p>
          Prices are shown in the currency stated on the relevant page (usually euro; ski lessons in Georgian lari).
          Your offer states the currency of payment. Prices include the taxes that apply to our services.
        </p>
        <h3>What is included</h3>
        <p>
          The tour page gives a general list of inclusions and exclusions. <strong>Your written offer and confirmation
          state exactly what is included and excluded for your trip</strong>, and they prevail over general website
          descriptions. Anything not listed as included is not included. Commonly excluded items are international
          flights, travel insurance, visas, personal expenses, tips, and meals or activities not listed as included.
        </p>
        <h3>Single travellers, group size and extras</h3>
        <p>
          Where a single room, single tent or a vehicle for one person is available, any supplement is stated in your
          offer. If the number of people in a private booking changes, the per-person price may change accordingly; we
          confirm any change in writing before it applies (<X to="amendments" />). Optional services — such as
          equipment rental, extra nights or transfers — are quoted separately and are only added with your agreement.
        </p>
        <h3>Price errors and price changes</h3>
        <p>
          <strong>Once your booking is confirmed, we will not increase its price.</strong> The price changes only if
          you ask to change the booking or add services, or if you agree to a change we propose. If a price on our
          website is clearly wrong, we will tell you before you book and you are not bound by it.
        </p>
      </Sec>

      {/* 04 ─────────────────────────────────────────────────────────────── */}
      <Sec id="payments">
        <p>
          <strong>You never pay when you send an enquiry.</strong> We ask for payment only after we have confirmed
          availability and sent you a written offer. Your offer states the amount of each payment, the date it is due
          and how to pay. The schedules for our main products are:
        </p>
        <h3>{MULTIDAY_SCOPE_TITLE}</h3>
        <p>For {MULTIDAY_SCOPE}:</p>
        <div className="t-table-wrap">
          <table className="t-table">
            <thead><tr><th scope="col">Payment</th><th scope="col">When it is due</th></tr></thead>
            <tbody>
              {MULTIDAY_PAYMENT.map(p => <tr key={p.when}><td>{p.share} of the trip price</td><td>{p.when}</td></tr>)}
            </tbody>
          </table>
        </div>
        <h3>Ski and snowboard lessons</h3>
        <p>
          A {pct(BOOKING_TERMS.depositRate)} deposit confirms the booking; the remaining balance is paid on the day, as
          described in the <Link href={WINTER_TERMS_PATH}>Ski &amp; Snowboard Lesson Terms</Link>.
        </p>
        <h3>Day tours</h3>
        <div className="t-table-wrap">
          <table className="t-table">
            <thead><tr><th scope="col">Payment</th><th scope="col">When it is due</th></tr></thead>
            <tbody>
              {DAY_PAYMENT.map(p => <tr key={p.when}><td>{p.share} of the tour price</td><td>{p.when}</td></tr>)}
            </tbody>
          </table>
        </div>
        <h3>Late bookings</h3>
        <p>
          If you book after the date on which a payment would normally be due, that payment is due when you confirm
          the booking.
        </p>
        <h3>How to pay and receipts</h3>
        <p>
          You pay through the secure payment link or the payment details we send you, or in another way we agree
          with you in writing. We do not take card payments on this website. We confirm every payment we receive in
          writing. Fees charged by your own bank or card issuer, and any currency conversion they apply, are your
          responsibility. If a payment fails, please contact us; we will send you a new link or other payment details.
        </p>
        <h3>Late or missing payments</h3>
        <p>
          If a payment is not received by its due date, we will remind you in writing and give you a reasonable
          further period to pay. If it is still not paid, we may treat the booking as cancelled by you, and the
          cancellation conditions in <X to="cancellation" /> apply. Services cannot start until all payments due
          before the start have been received.
        </p>
        <h3>Booking deposits are not security deposits</h3>
        <p>
          A <strong>booking deposit</strong> is part of the trip price. A <strong>vehicle security deposit</strong>,
          where one is required on a self-drive expedition, is separate: it is not part of the trip price, it is held
          against damage or loss under the vehicle agreement, and it is returned after the vehicle is checked in
          (<X to="self-drive" />).
        </p>
      </Sec>

      {/* 05 ─────────────────────────────────────────────────────────────── */}
      <Sec id="cancellation">
        <h3>How to cancel</h3>
        <p>
          You may cancel your booking at any time before the trip starts. Please tell us in writing — by email to{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or by WhatsApp message to {PHONE_DISPLAY} — and give
          the lead traveller’s name and the trip date. Your cancellation takes effect when we receive it (Georgian
          time), and we confirm it in writing.
        </p>
        <h3>Cancellation charges</h3>
        <p>
          When you cancel, we may keep a cancellation charge. Cancellation charges are always set out in your written
          offer before you pay, and they:
        </p>
        <ul>
          <li>depend on how long before the start you cancel — the closer to the start, the higher the charge;</li>
          <li>reflect the costs we cannot recover and the savings we can make, and are never higher than the trip price;</li>
          <li>are explained to you on request, showing how the charge was calculated.</li>
        </ul>
        <h3>{MULTIDAY_SCOPE_TITLE}</h3>
        <p>
          For {MULTIDAY_SCOPE}, the following scale applies, measured to the scheduled start of the trip (Georgian
          time). You will never be asked to pay more than you have already paid:
        </p>
        <div className="t-table-wrap">
          <table className="t-table">
            <thead><tr><th scope="col">When we receive your cancellation</th><th scope="col">Cancellation charge</th><th scope="col">Your refund</th></tr></thead>
            <tbody>
              {MULTIDAY_CANCELLATION.map(r => <tr key={r.when}><td>{r.when}</td><td>{r.charge}</td><td>{r.refund}</td></tr>)}
            </tbody>
          </table>
        </div>
        <h3>Day tours</h3>
        <p>For day tours, measured to the scheduled start time of the tour (Georgian time):</p>
        <div className="t-table-wrap">
          <table className="t-table">
            <thead><tr><th scope="col">When we receive your cancellation</th><th scope="col">Your refund</th></tr></thead>
            <tbody>
              {DAY_CANCELLATION.map(r => <tr key={r.when}><td>{r.when}</td><td>{r.refund}</td></tr>)}
            </tbody>
          </table>
        </div>
        <h3>Other services</h3>
        <p>Where the conditions differ by type of service, they are found here:</p>
        <div className="t-table-wrap">
          <table className="t-table">
            <thead><tr><th scope="col">Service</th><th scope="col">Cancellation conditions</th></tr></thead>
            <tbody>
              <tr><td>Multi-day tours</td><td>See the table above.</td></tr>
              <tr>
                <td>Ski and snowboard lessons</td>
                <td>
                  Refund of the deposit by notice period: {BOOKING_TERMS.refundTiers.map(t => `${t.label.toLowerCase()} — ${pct(t.refund)}`).join('; ')}.
                  {' '}Full details in the <Link href={WINTER_TERMS_PATH}>Ski &amp; Snowboard Lesson Terms</Link>.
                </td>
              </tr>
              <tr><td>Day tours</td><td>See the table above.</td></tr>
              <tr><td>Transfers booked on their own</td><td>Stated in your written offer or booking confirmation.</td></tr>
            </tbody>
          </table>
        </div>
        <h3>When you can cancel without a charge</h3>
        <p>
          You can cancel without a cancellation charge and receive a full refund of what you have paid if:
        </p>
        <ul>
          <li>unavoidable and extraordinary circumstances at or near the destination significantly affect the trip (<X to="extraordinary" />);</li>
          <li>we make a significant change to the main features of your trip before it starts, and you do not accept it (<X to="itinerary-changes" />).</li>
        </ul>
        <h3>Partial group cancellations</h3>
        <p>
          If some participants in a booking cancel, the cancellation charge applies to their share. The price for the
          remaining participants may change if it depends on group size or vehicle occupancy; we will tell you the new
          price in writing, and you may then choose to keep or cancel the rest of the booking under this section.
        </p>
        <h3>No-shows, late arrival and leaving early</h3>
        <p>
          If you do not arrive, or arrive too late to join, without telling us, it is treated as a cancellation on the
          start day (<X to="transfers" />). If you choose to leave a trip after it has started, or miss part of it for
          personal reasons, no refund is due for unused services, except for any costs we are able to save or recover,
          which we refund to you.
        </p>
        <h3>Refunds</h3>
        <p>
          Refunds due to you are paid within {REFUND_DAYS} days of the cancellation, using the original payment method
          where possible (<X to="complaints" />).
        </p>
      </Sec>

      {/* 06 ─────────────────────────────────────────────────────────────── */}
      <Sec id="amendments">
        <h3>Changing your booking</h3>
        <p>
          If you would like to change your dates, participants, accommodation, activities or any other detail, please
          ask us in writing. We will try to help, but changes depend on availability. We confirm in writing whether
          the change is possible and any change in price. We only pass on reasonable costs that actually arise from
          the change (for example a supplier’s change fee). The change takes effect once we confirm it.
        </p>
        <p>
          <strong>A change is not a cancellation.</strong> If the change you ask for cannot be made, your original
          booking stays in place unless you choose to cancel it under <X to="cancellation" />. Moving to a later date
          or another tour that we agree with you is treated as a change, not a cancellation. If you later cancel the
          changed booking, the cancellation conditions confirmed for the changed booking apply.
        </p>
        <h3>Transferring your place to someone else</h3>
        <p>
          You may transfer your booking to another person who meets all the conditions of the trip (for example the
          experience, age, health and driving requirements). Please tell us in writing <strong>at least 7 days before
          the trip starts</strong>. We may charge only the reasonable costs that the transfer actually causes us, and we
          tell you what they are. You and the new participant are both responsible for any unpaid balance and these
          costs.
        </p>
        <h3>Changes in group size</h3>
        <p>
          Adding participants depends on availability and price. Reducing the number of participants is treated as a
          partial cancellation (<X to="cancellation" />). For some services, such as ski lessons, the number of
          participants cannot change after confirmation, as stated in their specific terms.
        </p>
      </Sec>

      {/* 07 ─────────────────────────────────────────────────────────────── */}
      <Sec id="our-cancellation">
        <p>We may cancel a confirmed booking before it starts only if:</p>
        <ul>
          <li>a group departure does not reach its minimum number of participants, and we tell you within the notice periods in <X to="departures" />;</li>
          <li>unavoidable and extraordinary circumstances prevent us from running the trip (<X to="extraordinary" />);</li>
          <li>running the trip would be unsafe — for example because of road closures, hazardous weather or mountain conditions, or the loss of an essential service (such as a guide, vehicle or accommodation) that we cannot reasonably replace.</li>
        </ul>
        <p>We will tell you as soon as possible and you may choose:</p>
        <ul>
          <li><strong>a full refund</strong> of everything you have paid us, within {REFUND_DAYS} days; or</li>
          <li><strong>an alternative</strong> trip or date, if we can offer one — at no extra cost if it is of equal or higher value, or with a refund of the difference if it costs less.</li>
        </ul>
        <p>
          <strong>You are always entitled to a monetary refund. We will never require you to accept a travel credit
          instead.</strong> If we cancel for a reason other than those above, or without the required notice, you may
          also be entitled to compensation under applicable law (<X to="liability" />). We are not responsible for
          separate travel arrangements you made yourself (such as flights), unless we are legally liable for them.
        </p>
      </Sec>

      {/* 08 ─────────────────────────────────────────────────────────────── */}
      <Sec id="departures">
        <p>
          A <strong>scheduled departure</strong> is a date on which we plan to run a group trip. It becomes a{' '}
          <strong>confirmed (guaranteed) departure</strong> when the minimum number of participants has booked and we
          tell you so. <strong>Not every scheduled departure is guaranteed.</strong> The minimum number for each group
          trip is shown on the tour page or in your offer.
        </p>
        <h3>If the minimum is not reached</h3>
        <p>If a departure does not reach its minimum, we will tell you no later than:</p>
        <div className="t-table-wrap">
          <table className="t-table">
            <thead><tr><th scope="col">Length of trip</th><th scope="col">Our latest notice</th></tr></thead>
            <tbody>{MIN_GROUP_NOTICE.map(r => <tr key={r.length}><td>{r.length}</td><td>{r.notice}</td></tr>)}</tbody>
          </table>
        </div>
        <p>You may then choose a full refund, another departure, or — where we can offer it — running the trip privately or with a smaller group at a price we confirm in writing. Nothing changes without your agreement.</p>
      </Sec>

      {/* 09 ─────────────────────────────────────────────────────────────── */}
      <Sec id="itinerary-changes">
        <p>
          Adventure travel in the mountains depends on weather, snow, river levels and road conditions. Itineraries
          are therefore planned with flexibility, and some changes are a normal part of the experience.
        </p>
        <h3>Minor changes</h3>
        <p>
          We, or your guide during the trip, may make minor changes — for example changing the order of days,
          walking routes, campsites, start times, or a guesthouse of similar standard — where this is reasonable to
          keep the trip safe and enjoyable. We tell you about minor changes as soon as reasonably possible.
        </p>
        <h3>Significant changes before departure</h3>
        <p>
          If before the trip we have to change a main feature of your booking significantly — for example the dates,
          the main destinations or activities, the type of accommodation, or a special requirement we agreed to — we
          will tell you in writing as soon as possible, with a reasonable deadline to reply. You may accept the
          change, accept an alternative trip if we offer one, or cancel and receive a full refund without any
          cancellation charge. If you take a lower-value alternative, we refund the difference.
        </p>
        <h3>When part of a trip cannot be delivered</h3>
        <p>
          If, during the trip, a significant part of the agreed services cannot be provided, we will offer suitable
          alternative arrangements at no extra cost. If the alternative is of lower quality than agreed, or if no
          alternative can be provided, you are entitled to an appropriate price reduction for the part not delivered,
          and, where the law provides, to compensation (<X to="liability" />).
        </p>
        <h3>What we cannot guarantee</h3>
        <p>
          Reaching a summit, crossing a particular pass, completing a specific route, finding particular snow
          conditions or seeing wildlife and natural phenomena can never be guaranteed. When a guide turns a group
          back or changes a route for safety reasons, the trip is still being delivered as agreed and this alone does
          not give a right to a refund. If an alternative day or activity is offered and you choose not to take part,
          no refund is due for it.
        </p>
      </Sec>

      {/* 10 ─────────────────────────────────────────────────────────────── */}
      <Sec id="extraordinary">
        <p>
          <strong>Unavoidable and extraordinary circumstances</strong> are events beyond the control of the party
          relying on them, whose consequences could not have been avoided even if all reasonable measures had been
          taken. Examples include natural disasters, extreme weather, landslides and avalanches, closure of borders
          or protected areas, government restrictions, serious political instability, epidemics and major
          infrastructure failures.
        </p>
        <h3>Before the trip</h3>
        <p>
          If such circumstances at or near the destination significantly affect your trip, either you or we may
          cancel it before it starts. You then receive a <strong>full refund</strong> of what you have paid, without a
          cancellation charge. If you prefer, we will offer to move your booking to a new date instead — this is
          always your choice.
        </p>
        <h3>During the trip</h3>
        <p>
          We will contact you or your group as quickly as communication allows, keep you informed, and arrange
          reasonable alternatives (such as a different route or accommodation). We will also give you appropriate
          assistance (<X to="emergencies" />). Where services cannot be delivered, the rules on price reduction in{' '}
          <X to="itinerary-changes" /> apply. Where these circumstances prevent your return to the start or end point
          included in your trip, we will help arrange it and tell you how the costs will be shared under applicable
          law.
        </p>
        <p>
          Extraordinary circumstances may release either party from paying compensation for the consequences of the
          event. They do not remove our duty to refund payments for services not delivered or to give assistance.
        </p>
      </Sec>

      {/* 11 ─────────────────────────────────────────────────────────────── */}
      <Sec id="insurance">
        <h3>Insurance required to enter Georgia</h3>
        <p>
          Under Georgian law, foreign visitors must hold health and accident insurance valid in Georgia for their
          stay. At the time of writing the minimum cover set by the authorities is GEL 30,000, and the policy may be
          checked at the border. This is a legal entry requirement, separate from the activity insurance below.
          Please check the current requirements with the Ministry of Foreign Affairs of Georgia before you travel.
        </p>
        <h3>Insurance for your activities</h3>
        <p>
          Many standard travel policies exclude adventure activities, high altitude or off-road driving. Before you
          book, check that your policy covers the specific activities, altitudes and locations of your trip. We
          recommend cover for:
        </p>
        <ul className="t-cols">
          <li>emergency medical treatment</li>
          <li>personal accident</li>
          <li>search and rescue</li>
          <li>emergency evacuation, including by helicopter where available</li>
          <li>repatriation</li>
          <li>cancellation and travel interruption</li>
          <li>loss of personal belongings</li>
        </ul>
        <p>Make sure the policy names the activities involved, such as:</p>
        <ul className="t-cols">
          <li>trekking at the trip’s maximum altitude</li>
          <li>mountaineering, technical climbing and glacier travel</li>
          <li>caving and canyoning</li>
          <li>cycling and mountain biking</li>
          <li>skiing and snowboarding</li>
          <li>off-road driving</li>
        </ul>
        <h3>When activity insurance is required</h3>
        <p>
          Where a tour page or your offer states that insurance is <strong>required</strong>, you must hold a policy
          that meets that requirement and send us the policy details (insurer, policy number and emergency phone
          number) before the trip, and carry them with you. If you cannot show the required cover, we may not be able
          to let you take part in the activity concerned, for your own safety. Where insurance is
          <strong> recommended</strong>, the decision is yours, but you remain responsible for costs it would have
          covered (<X to="emergencies" />).
        </p>
        <p>
          Travel insurance is not included in our prices. We do not sell insurance and cannot advise on whether a
          specific policy is suitable. Vehicle insurance on self-drive expeditions is covered in <X to="self-drive" />.
        </p>
      </Sec>

      {/* 12 ─────────────────────────────────────────────────────────────── */}
      <Sec id="health">
        <p>
          Our trips are active and some are physically demanding or take place far from medical facilities. Please
          read the fitness and difficulty information on the tour page and prepare accordingly.
        </p>
        <h3>What you must tell us</h3>
        <p>
          Before your booking is confirmed, you must tell us about anything that could affect your safety or the
          safety of the group on the trip you have chosen — for example relevant medical conditions, recent injuries
          or surgery, pregnancy, serious allergies, medication you need to carry, mobility limitations, or previous
          problems at altitude. You must also tell us if anything relevant changes before the trip. We only ask for
          information that is relevant to the activities involved.
        </p>
        <h3>How we use it</h3>
        <p>
          We use this information only to judge whether the trip is suitable, to plan it safely and to look after you,
          and we share it only with the guides and suppliers who need it. It is handled as described in our{' '}
          <Link href="/en/privacy-policy">Privacy Policy</Link>. If you prefer not to share it, we may not be able to
          confirm that a trip is suitable for you.
        </p>
        <h3>Suitability decisions</h3>
        <p>
          We may compare your information with the requirements of the activity, and may suggest a doctor’s
          confirmation where a condition could make the activity unsafe. If we reasonably decide that a trip or
          activity is unsafe for you, we will explain why and offer an alternative where possible. If you did not tell
          us about something relevant that you knew of before booking, and it means you cannot safely take part, this
          is treated as a cancellation by you. We are not medical professionals; please ask your doctor if you are
          unsure, including about vaccinations and altitude.
        </p>
      </Sec>

      {/* 13 ─────────────────────────────────────────────────────────────── */}
      <Sec id="age">
        <p>
          Minimum ages differ between activities — trekking, mountaineering, canyoning, caving, cycling, skiing and
          self-drive expeditions each have their own requirements, which are stated on the tour page or confirmed
          when you enquire. Please always tell us the ages of children when you enquire.
        </p>
        <ul>
          <li>The lead traveller must be at least 18 years old.</li>
          <li>A parent or legal guardian must give consent for every participant under 18 and provide their age, relevant experience and emergency contact details.</li>
          <li>Participants under 18 must be accompanied by a parent, legal guardian or another responsible adult authorised by them, unless we agree otherwise in writing (for example for ski lessons, as set out in the lesson terms).</li>
          <li>The accompanying adult remains responsible for the minor’s supervision outside the guided activity and for following our safety instructions.</li>
          <li>Driving on self-drive expeditions is subject to the driver requirements in <X to="self-drive" />.</li>
        </ul>
      </Sec>

      {/* 14 ─────────────────────────────────────────────────────────────── */}
      <Sec id="risks">
        <p>
          Adventure travel involves risks that cannot be completely removed, even when everyone takes proper care.
          These include remote locations far from medical help, rough and steep terrain, altitude, rapidly changing
          weather, cold and heat, rivers and water, rockfall, wildlife and livestock, limited infrastructure and
          communication, physical exertion, and the possibility of equipment failure.
        </p>
        <p>
          By booking, you confirm that you understand that these <strong>inherent risks</strong> are part of the
          activities you have chosen. This is different from risks caused by a failure to take reasonable care:
          <strong> accepting inherent risks does not release us from responsibility for our own negligence, unlawful
          acts, or the failure of those acting for us to take reasonable care</strong> (<X to="liability" />).
        </p>
        <p>
          For some activities — for example caving, canyoning, climbing, glacier travel and self-drive expeditions —
          we may ask each participant to read and sign a short activity briefing or risk acknowledgement before
          starting. It explains the specific risks and safety rules of that activity; it does not reduce your
          statutory rights.
        </p>
      </Sec>

      {/* 15 ─────────────────────────────────────────────────────────────── */}
      <Sec id="guiding">
        <p>
          Our aim is to run trips that are safe, well organised and enjoyable. To do this we:
        </p>
        <ul>
          <li>lead activities with guides and instructors whose training and experience are appropriate to the activity; where a tour page states a specific qualification, that statement forms part of your booking;</li>
          <li>check participants’ suitability for demanding or technical activities;</li>
          <li>give a safety briefing before activities that need one;</li>
          <li>check the equipment we provide before use;</li>
          <li>assess weather, terrain and route conditions before and during each day, and manage the group and route accordingly;</li>
          <li>keep emergency plans and contacts for the areas we visit, and review risks as conditions change.</li>
        </ul>
        <h3>The guide’s safety decisions</h3>
        <p>
          Your guide or instructor may change, delay, suspend or end an activity, or decide that a participant should
          not continue, when this is reasonably necessary for safety. These decisions are taken in good faith based on
          the conditions and are final at the time they are made. Where they result in services not being delivered,
          the rules in <X to="itinerary-changes" /> apply.
        </p>
        <h3>Following instructions</h3>
        <p>
          You must follow the reasonable safety instructions of your guide or instructor, use the safety equipment
          provided as instructed, and tell them straight away if you feel unwell or unsafe.
        </p>
      </Sec>

      {/* 16 ─────────────────────────────────────────────────────────────── */}
      <Sec id="conduct">
        <p>Every participant must:</p>
        <ul>
          <li>treat guides, instructors, other participants, hosts and local people with respect;</li>
          <li>comply with Georgian law and local rules, including the rules of protected areas and border zones;</li>
          <li>not take part in activities or drive while under the influence of alcohol or drugs, or in a condition that makes them unsafe;</li>
          <li>not harass, threaten, abuse or discriminate against anyone;</li>
          <li>not act recklessly or put themselves or others at risk;</li>
          <li>not leave the group, or change the agreed route, without telling the guide;</li>
          <li>respect local customs, private property and religious sites;</li>
          <li>protect the environment: carry out all waste, use the agreed toilet arrangements, keep to paths where asked, and never light fires except where the guide allows.</li>
        </ul>
        <h3>If these rules are broken</h3>
        <p>
          Where possible, the guide will first speak to the participant. If behaviour seriously endangers, harasses or
          disrupts others, or breaks the law, the guide may restrict the participant from an activity or, as a last
          resort, remove them from the trip. In that case no refund is due for the services missed, except for costs
          we are able to save, and the participant pays the reasonable costs of their own onward travel. Participants
          are responsible for damage they cause deliberately or through negligence. Any consequences must be
          proportionate to what happened.
        </p>
      </Sec>
    </>
  )
}
