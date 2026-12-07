import Link from 'next/link'
import { CONTACT_EMAIL, PHONE_DISPLAY, PHONE_TEL } from '@/lib/contact'
import { TERMS_PATH as WINTER_TERMS_PATH } from '@/data/winter'
import { COMPANY, REFUND_DAYS, TERMS_EFFECTIVE, TERMS_VERSION } from '@/data/terms'
import { Sec, X } from './ui'

/** Sections 17–31 of the General Terms & Conditions. */
export default function TermsPartB() {
  return (
    <>
      {/* 17 ─────────────────────────────────────────────────────────────── */}
      <Sec id="self-drive">
        <p>
          On our guided self-drive 4×4 expeditions, <strong>we provide the vehicles</strong>. You drive a vehicle we
          supply as part of a convoy led by our expedition guide — you do not need to rent or bring your own vehicle.
          Some expeditions also offer a guided option in which our team does the driving; the driver rules in this
          section apply to anyone who drives a vehicle we supply.
        </p>
        <h3>Who does what</h3>
        <dl className="t-defs">
          <dt>Expedition organiser</dt><dd>{COMPANY.tradingName}, responsible for the expedition as a whole under these Terms.</dd>
          <dt>Vehicle provider</dt><dd>Us, or a vehicle partner we contract. Your confirmation and the vehicle agreement name the provider of your vehicle.</dd>
          <dt>Expedition guide</dt><dd>Our guide who leads the convoy, chooses the route and gives driving and safety instructions.</dd>
          <dt>Authorised driver</dt><dd>A participant who meets the driver requirements, is named in the vehicle agreement and is approved by us to drive that vehicle.</dd>
          <dt>Passenger</dt><dd>Any other participant travelling in the vehicle. Passengers must not drive.</dd>
        </dl>

        <h3>The vehicle agreement</h3>
        <p>
          Before the expedition, each vehicle is covered by a separate <strong>vehicle agreement</strong>. It sets out
          the vehicle and its equipment, the authorised drivers, the vehicle insurance and what it excludes, any
          insurance excess (deductible), the amount of any security deposit, the driver age and experience
          requirements, and the damage and return procedures. <strong>We send it to you with your offer, before you
          pay anything</strong>, and you sign it at vehicle handover. If the vehicle agreement and these Terms differ
          on a vehicle matter, the vehicle agreement applies to that matter, but it cannot reduce your rights under
          these Terms or the law.
        </p>

        <h3>Vehicles and occupancy</h3>
        <p>
          We use capable 4×4 vehicles suited to mountain and off-road routes. The specific model depends on
          availability and is confirmed before the trip. Each vehicle carries up to the number of people stated on the
          tour page. The per-person price depends on how many people share the vehicle. Solo travellers may book a
          vehicle for themselves or ask to share; sharing depends on other participants, and if no suitable
          arrangement is available we will discuss the options with you <strong>before confirming your booking — we
          never change your vehicle arrangement or price without your agreement</strong>.
        </p>

        <h3>Driver requirements</h3>
        <ul>
          <li>Every driver must hold a full, valid driving licence for the vehicle category and carry it during the expedition.</li>
          <li>An International Driving Permit may be required depending on the country that issued your licence. You are responsible for checking this and obtaining one where required.</li>
          <li>Drivers must meet the minimum age and driving-experience requirements stated in the vehicle agreement.</li>
          <li>Additional drivers must be named and approved before they drive. Sharing the driving is only allowed between authorised drivers.</li>
          <li>Off-road experience is helpful but not always required. The guide may assess your driving and, for safety, ask you to let the guide or another authorised driver drive a particular section.</li>
        </ul>

        <h3>Handover, fuel and return</h3>
        <p>
          At handover we check the vehicle with you and record its condition, fuel level, equipment and any existing
          damage, with photos. Please check this record carefully — it is the basis for the return check. Fuel is
          not included unless your confirmation says so; the guide plans refuelling stops, and you must keep the
          vehicle fuelled as instructed. At the end of the expedition we check the vehicle again with you, against the
          handover record.
        </p>

        <h3>Insurance, damage and the security deposit</h3>
        <p>
          The vehicle insurance, its exclusions and any excess are described in the vehicle agreement. Responsibility
          for damage depends on what caused it:
        </p>
        <div className="t-table-wrap">
          <table className="t-table">
            <thead><tr><th scope="col">Situation</th><th scope="col">Who bears the cost</th></tr></thead>
            <tbody>
              <tr><td>Normal wear and tear, and mechanical breakdown not caused by the driver</td><td>We do. You pay nothing.</td></tr>
              <tr><td>Accidental damage covered by the vehicle insurance</td><td>The insurer, subject to any excess stated in the vehicle agreement.</td></tr>
              <tr><td>Damage excluded from the insurance (for example to tyres, glass, roof or underbody, where excluded)</td><td>As set out in the vehicle agreement, limited to the reasonable cost of repair.</td></tr>
              <tr><td>Damage caused by negligence or breaking the driving rules below — for example ignoring the guide’s instructions or driving off the agreed route</td><td>The driver, for the reasonable cost of repair or recovery.</td></tr>
              <tr><td>Deliberate damage, or driving under the influence of alcohol or drugs</td><td>The driver, in full, as insurance usually does not apply.</td></tr>
              <tr><td>Loss of keys, documents or vehicle equipment</td><td>The driver, for the reasonable replacement cost.</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Where a <strong>security deposit</strong> is required, it is held only against costs you are responsible for
          under the vehicle agreement and is returned after the final inspection. Any deduction is explained in
          writing with evidence of the damage and the repair cost. You may dispute a deduction through the
          complaints process (<X to="complaints" />).
        </p>

        <h3>Driving rules</h3>
        <ul>
          <li>Follow the guide’s route and convoy instructions, keep the agreed position and distance, and use the radio or other communication provided.</li>
          <li>Drive off-road only where the guide directs. Do not drive the vehicle for purposes, on routes or in areas not authorised in the vehicle agreement.</li>
          <li>Everyone in the vehicle must wear a seatbelt whenever it is moving.</li>
          <li>Zero alcohol and no drugs for drivers. Do not drive if you are tired or unwell.</li>
          <li>Obey Georgian traffic law. Traffic fines and penalties incurred while you are driving are your responsibility.</li>
          <li>Do not allow anyone other than an authorised driver to drive, and do not carry passengers or goods not agreed with us.</li>
        </ul>

        <h3>Accidents, breakdowns and repairs</h3>
        <ul>
          <li>After any accident or damage, stop safely, make sure everyone is safe, tell the guide immediately and follow their instructions. Where the law or the insurer requires it, the police must be called and a report obtained before the vehicle is moved.</li>
          <li>If the vehicle breaks down, the guide and our support arrangements will help with repair, recovery or a replacement vehicle where reasonably possible. Recovery in remote areas may take time.</li>
          <li>Do not arrange repairs yourself without our approval, except where needed for immediate safety. We reimburse approved repair costs that we are responsible for.</li>
          <li>If a breakdown that is not your fault means you lose part of the expedition, the rules on price reduction in <X to="itinerary-changes" /> apply.</li>
        </ul>

        <h3>Personal belongings</h3>
        <p>
          Please remove all personal belongings before returning the vehicle. We are not responsible for items left in
          the vehicle, but we will try to return anything found, at your cost for delivery.
        </p>
      </Sec>

      {/* 18 ─────────────────────────────────────────────────────────────── */}
      <Sec id="equipment">
        <p>
          The tour page and your confirmation list three kinds of equipment, and they are treated differently:
        </p>
        <ul>
          <li><strong>Included equipment</strong> — provided as part of the trip (for example tents, sleeping mats, camp kitchen equipment, group technical gear, helmets or harnesses where listed).</li>
          <li><strong>Optional rental equipment</strong> — available at an extra cost that we quote before you book it.</li>
          <li><strong>Personal equipment</strong> — what you must bring yourself, as listed on the tour page or in your pre-departure information.</li>
        </ul>
        <p>
          Equipment we provide is checked before use, and your guide or instructor will help fit safety equipment
          such as helmets and harnesses. You must use it as instructed, tell the guide straight away about any fault,
          and return it at the end. Normal wear is our responsibility. You are responsible for the reasonable cost of
          repairing or replacing equipment that is lost, or damaged through misuse or negligence. Your own technical
          equipment must be in good condition and suitable for the activity; the guide may decide that an item is not
          safe to use.
        </p>
      </Sec>

      {/* 19 ─────────────────────────────────────────────────────────────── */}
      <Sec id="accommodation">
        <p>
          The type of accommodation for each night is stated in your offer. It may include hotels, hostels, family
          guesthouses, mountain huts, tents at a base camp, and <strong>wild camping</strong> in nature without
          facilities.
        </p>
        <ul>
          <li>In remote areas, showers, hot water, flush toilets, electricity, internet and mobile signal may be limited or unavailable. During wild camping there are usually none.</li>
          <li>Guesthouses in mountain villages are simple and family-run. Rooms and bathrooms may be shared, as stated in your offer.</li>
          <li>Unless you have booked and paid for single accommodation, you may share a room or tent with another participant of the same gender, or as agreed with you.</li>
          <li>If a listed accommodation becomes unavailable, we will provide an alternative of a similar standard. If it is of a lower standard, the rules in <X to="itinerary-changes" /> apply.</li>
          <li>If you have reduced mobility or other access needs, please tell us before booking. We will tell you honestly which trips and accommodation are suitable.</li>
        </ul>
      </Sec>

      {/* 20 ─────────────────────────────────────────────────────────────── */}
      <Sec id="meals">
        <p>
          <strong>Which meals are included differs from trip to trip, and your offer states exactly which meals are
          included.</strong> Meals not listed are not included.
        </p>
        <ul>
          <li><strong>Provided meals</strong> are prepared for you — for example breakfast and dinner at guesthouses, or meals cooked by our team at base camp.</li>
          <li><strong>Self-catering</strong> means you prepare your own food. Where a trip includes self-catering, for example during wild camping on some self-drive expeditions, we supply the cooking and kitchen equipment, but <strong>food and groceries are not included</strong> unless your offer says otherwise. We plan a stop where you can buy supplies.</li>
          <li><strong>Drinking water:</strong> safe drinking water is available in most places, but in remote areas you may need to treat or filter water. Your guide will advise you.</li>
        </ul>
        <h3>Dietary needs and allergies</h3>
        <p>
          Please tell us about dietary preferences, and especially about serious allergies or medically necessary
          diets, <strong>before you book</strong>. We will tell you honestly whether the trip can meet them. In remote
          areas and family guesthouses the choice of food is limited, and we cannot guarantee that every preference
          can be met or that food is free from traces of allergens. If you have a serious allergy, you must carry any
          medication you may need.
        </p>
      </Sec>

      {/* 21 ─────────────────────────────────────────────────────────────── */}
      <Sec id="transfers">
        <p>
          Your pre-departure information gives the meeting point and time for each trip, and the details of any airport
          transfer included. Please send us your flight details in good time and arrive at the meeting point at the
          agreed time; we recommend arriving in Georgia at least one day before multi-day trips start.
        </p>
        <ul>
          <li><strong>If you are delayed</strong>, contact us or your guide as soon as possible by phone or WhatsApp on {PHONE_DISPLAY}. We will try to help, but we cannot always hold a group, a transfer or an activity.</li>
          <li><strong>If you miss a departure or transfer</strong> through no fault of ours, we will help you join the group later where reasonably possible. The reasonable extra transport costs are yours, and no refund is due for services missed.</li>
          <li><strong>Flight delays and cancellations</strong> are the responsibility of the airline unless the flight is part of the package we sold you. Travel insurance can cover these costs.</li>
          <li><strong>If the delay is caused by us</strong> — for example a late pickup — we will make up the time where possible, or arrange alternatives at our cost and reduce the price for what cannot be delivered.</li>
        </ul>
      </Sec>

      {/* 22 ─────────────────────────────────────────────────────────────── */}
      <Sec id="documents">
        <p>
          You are responsible for having a valid passport (or another accepted travel document), any visa you need,
          the health and accident insurance required for entry (<X to="insurance" />), and meeting all other entry
          and health requirements for Georgia. Please check them with official sources before you travel.
        </p>
        <p>
          Some areas, such as border zones and protected areas, require permits. Where your offer says a permit is
          included, <strong>we arrange it</strong> and you must give us the passport details needed in good time and
          carry your passport throughout the trip. If a permit cannot be issued because the information you gave was
          wrong or late, or because of your status, we cannot be responsible for the consequences.
        </p>
      </Sec>

      {/* 23 ─────────────────────────────────────────────────────────────── */}
      <Sec id="emergencies">
        <p>
          If you are ill, injured or in difficulty during a trip, we will give you appropriate help without delay. This
          includes first aid within the training of your guide, contacting emergency and rescue services, helping you
          reach medical care, communicating with your insurer and family if you wish, and helping with alternative or
          onward travel arrangements.
        </p>
        <h3>Limits of rescue in remote areas</h3>
        <p>
          Many of our routes are far from roads and hospitals, and mobile signal can be limited. Rescue and evacuation
          depend on the local emergency and rescue services, the weather, daylight and the terrain.{' '}
          <strong>Immediate evacuation, and helicopter evacuation in particular, cannot be guaranteed.</strong>
        </p>
        <h3>If you need to stop an activity</h3>
        <p>
          If you cannot continue an activity, the guide will decide the safest way to look after you and the group.
          This may mean someone accompanying you down or back while the group continues, or the whole group changing
          plans.
        </p>
        <h3>Who pays</h3>
        <p>
          Medical treatment, evacuation, rescue and repatriation costs are normally paid by you or your insurer. We
          pay for help we must provide at our own cost under these Terms or the law, and for costs caused by our own
          fault. If you needed help because of your own negligence or deliberate act, we may charge you the actual
          costs of that assistance. Please carry your insurer’s emergency contact details at all times.
        </p>
      </Sec>

      {/* 24 ─────────────────────────────────────────────────────────────── */}
      <Sec id="liability">
        <h3>Our responsibility</h3>
        <p>
          We are responsible for providing the services in your booking as agreed, and for doing so with reasonable
          skill and care. This applies whether we provide the services ourselves or through suppliers we have chosen
          as part of your trip (<X to="suppliers" />). If something is not provided as agreed, please tell us
          straight away so we can put it right (<X to="complaints" />).
        </p>
        <p>
          If a service is not provided as agreed, you are entitled to the remedies the law provides — such as having
          the problem fixed, a price reduction, and compensation for damage caused to you.
        </p>
        <h3>When we are not responsible</h3>
        <p>We are not responsible for loss or damage to the extent that it is caused by:</p>
        <ul>
          <li>you or another participant in your booking, including by not following safety instructions or these Terms;</li>
          <li>a third party unconnected with the services in your booking, in a way that could not have been foreseen or avoided; or</li>
          <li>unavoidable and extraordinary circumstances (<X to="extraordinary" />).</li>
        </ul>
        <p>
          We are also not responsible for services that are not part of your booking, such as excursions or transport
          you arrange yourself during free time.
        </p>
        <h3>What we never exclude</h3>
        <p>
          <strong>Nothing in these Terms excludes or limits our liability where the law does not allow it to be
          excluded or limited</strong> — including liability for death or personal injury caused by our fault, for
          intentional acts or gross negligence, and your statutory rights to refunds, price reductions and
          compensation.
        </p>
        <h3>Your responsibility</h3>
        <p>
          You are responsible for loss or damage you cause, deliberately or through negligence, to us, our suppliers,
          other participants, accommodation, vehicles and equipment. You are responsible for your personal belongings;
          please keep valuables with you, as we can only accept responsibility for items we have agreed in writing to
          look after.
        </p>
      </Sec>

      {/* 25 ─────────────────────────────────────────────────────────────── */}
      <Sec id="suppliers">
        <p>
          To run our trips we work with accommodation providers, transport operators, vehicle partners, local guides
          and activity specialists, cooks, horse handlers and other local suppliers.
        </p>
        <ul>
          <li><strong>Services included in your booking</strong> are our responsibility as part of the contract with you, even when a supplier delivers them. We choose suppliers carefully and remain your point of contact if something goes wrong.</li>
          <li><strong>Independent services</strong> that you book directly with someone else — even if we recommended them — are a contract between you and that provider, under its own terms. We are not responsible for them, except where we have made a mistake in our own recommendation or arrangement.</li>
        </ul>
      </Sec>

      {/* 26 ─────────────────────────────────────────────────────────────── */}
      <Sec id="photos">
        <p>
          Our guides sometimes take photos and videos during trips. We will only use photos or videos in which you can
          be identified for our website, social media or other marketing <strong>if you have given us your separate
          consent</strong>. That consent is optional and is never a condition of booking or taking part. You can
          tell your guide at any time that you do not want to be photographed or filmed.
        </p>
        <ul>
          <li>You can withdraw consent at any time by emailing <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We will stop new uses and remove the content from channels we control; we cannot recall printed materials already distributed.</li>
          <li>We never use identifiable images of children for marketing without the consent of a parent or guardian.</li>
          <li>Please respect other participants’ wishes about being photographed, and ask before photographing local people.</li>
        </ul>
      </Sec>

      {/* 27 ─────────────────────────────────────────────────────────────── */}
      <Sec id="complaints">
        <h3>During the trip</h3>
        <p>
          If something is not right, <strong>please tell your guide straight away</strong>, or contact our office on{' '}
          <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> (phone or WhatsApp). Most problems can be fixed on the spot, and
          raising them promptly gives us the chance to put things right while you are still travelling. If you do not
          tell us during the trip, it may be harder for us to help, and this can be taken into account in any price
          reduction or compensation.
        </p>
        <h3>After the trip</h3>
        <p>
          If an issue was not resolved, please write to us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{' '}
          as soon as reasonably possible. Please include your name, trip and dates, what happened, what you would
          like us to do, and any photos or documents that help us investigate. We will acknowledge your complaint,
          investigate it fairly — including speaking to the guides and suppliers involved — and reply to you in
          writing with our decision and the reasons for it. If we need more time, we will tell you why.
        </p>
        <h3>Refunds</h3>
        <p>
          Refunds we owe you are paid within {REFUND_DAYS} days of the date they become due, using the original payment
          method where possible, or by bank transfer to an account in your name. We do not deduct our own handling
          fees from refunds.
        </p>
        <h3>If you are not satisfied</h3>
        <p>
          If you are not satisfied with our reply, you may take the matter further through the competent authorities
          or courts (<X to="law" />). Using our complaints process does not affect your statutory rights, and no time
          limit in these Terms shortens the periods the law gives you to make a claim.
        </p>
      </Sec>

      {/* 28 ─────────────────────────────────────────────────────────────── */}
      <Sec id="privacy">
        <p>
          We use the personal information you give us — including participant details, and health, dietary and
          passport information where needed — to prepare and deliver your booking, to keep you safe, to arrange
          permits, insurance checks and emergency assistance, and to meet our legal obligations. We share it only with
          the guides and suppliers who need it for your trip.
        </p>
        <p>
          How we collect, use, store and protect your data, and your rights, are explained in our{' '}
          <Link href="/en/privacy-policy">Privacy Policy</Link>. How we use cookies is explained in our{' '}
          <Link href="/en/cookie-policy">Cookie Policy</Link>.
        </p>
      </Sec>

      {/* 29 ─────────────────────────────────────────────────────────────── */}
      <Sec id="activity-conditions">
        <p>
          The following points apply to particular activities in addition to the general sections above. Where a
          trip combines several activities, each applies to that part of the trip.
        </p>
        <h3>Trekking and hiking</h3>
        <p>
          Check the difficulty, daily distances, ascent and maximum altitude on the tour page and prepare
          accordingly. Mountain weather, snow and river levels may require route or campsite changes
          (<X to="itinerary-changes" />). The guide may ask a participant who cannot keep a safe pace to take an easier
          option or a different route.
        </p>
        <h3>Mountaineering, climbing and glacier travel</h3>
        <p>
          These trips have technical requirements — for example a climbing grade or previous experience — stated on
          the tour page. You must describe your experience honestly. The guide leads all technical sections, sets the
          acclimatisation plan, checks your personal technical equipment, and decides turnaround times.{' '}
          <strong>Summits are never guaranteed</strong>, and a turnaround decision for safety is not a reason for a
          refund. Insurance covering mountaineering and evacuation at the trip’s maximum altitude may be required
          (<X to="insurance" />).
        </p>
        <h3>Caving and canyoning</h3>
        <p>
          These activities depend on water levels and weather; after heavy rain a cave or canyon may be unsafe. If we
          cancel for these reasons, we offer another date, an alternative activity or a full refund. Helmets and
          technical equipment are provided as stated and must be worn as instructed. Participants may be asked about
          swimming ability, fitness, claustrophobia and fear of heights before starting.
        </p>
        <h3>Cycling and mountain biking</h3>
        <p>
          A helmet must be worn whenever riding. You must have the riding experience stated on the tour page and
          follow traffic law on public roads. Bicycles we provide are checked before the trip; you are responsible for
          damage beyond normal wear caused by misuse or negligence (<X to="equipment" />). If you bring your own bike,
          it must be in good, safe condition.
        </p>
        <h3>Overlanding</h3>
        <p>
          Self-drive 4×4 expeditions are covered by <X to="self-drive" /> and the vehicle agreement.
        </p>
        <h3>Ski and snowboard lessons</h3>
        <p>
          Lessons in Gudauri are governed by our <Link href={WINTER_TERMS_PATH}>Ski &amp; Snowboard Lesson Terms</Link>,
          which set out their own payment, cancellation, weather and safety rules. These General Terms apply to
          matters the lesson terms do not cover.
        </p>
        <h3>Day tours and transfers</h3>
        <p>
          Please be at the meeting point on time; tours start and end at the times confirmed, and late arrival may
          shorten the tour without a refund. If you miss the departure, it is treated as a no-show. You can cancel free of
          charge up to 48 hours before the start; after that, or for a no-show, the deposit is not refunded
          (<X to="cancellation" />).
        </p>
        <h3>Private and tailor-made trips</h3>
        <p>
          Private trips are built around your wishes and the price agreed in your offer. Private multi-day trips
          follow the same payment schedule and cancellation scale as all other multi-day tours (<X to="cancellation" />).
          If a trip needs special commitments to suppliers — such as exclusive accommodation, special permits, charter
          transport or specialist guides — that the standard scale would not cover, we explain this in your offer
          before you pay, and any different conditions apply only if you agree to them.
        </p>
      </Sec>

      {/* 30 ─────────────────────────────────────────────────────────────── */}
      <Sec id="law">
        <p>
          These Terms and every booking are governed by the laws of Georgia. If a dispute arises, please contact us
          first — we will always try to find a fair solution (<X to="complaints" />). If we cannot agree, either party
          may refer the dispute to the competent courts of Georgia.
        </p>
        <p>
          If you are a consumer living outside Georgia, nothing in this section deprives you of any protection given
          to you by mandatory provisions of the law of your country of residence that apply to your booking, or of
          your right to bring proceedings in a court that is competent under those rules.
        </p>
        <p>
          If any part of these Terms is found to be invalid, the rest of the Terms remains in force.
        </p>
      </Sec>

      {/* 31 ─────────────────────────────────────────────────────────────── */}
      <Sec id="version">
        <p>
          <strong>Version {TERMS_VERSION}</strong>, effective {TERMS_EFFECTIVE}.
        </p>
        <p>
          We may update these Terms from time to time and will publish the new version on this page with its version
          number and effective date. <strong>Your booking is governed by the version you accepted when you
          confirmed it.</strong> Later versions apply to an existing booking only if you agree to them in writing. If
          you would like a copy of the version that applies to your booking, please ask us.
        </p>
        <div className="t-contact">
          <p className="t-contact-name">{COMPANY.tradingName}</p>
          <p>Identification code {COMPANY.idCode}<br />{COMPANY.city}, {COMPANY.country}</p>
          <p>
            Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><br />
            Phone / WhatsApp: <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
          </p>
        </div>
      </Sec>
    </>
  )
}
