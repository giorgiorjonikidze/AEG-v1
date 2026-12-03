import Image from 'next/image'

// Winter page: instructors (#act-instructors) and what's included + booking
// terms (#act-included). Rendered after the booking section.

// TODO(owner): replace placeholders with real instructor profiles
// (name, photo, discipline, certification, languages, seasons teaching).
const INSTRUCTORS: { name: string; discipline: string; bio: string; photo?: string; languages?: string; cert?: string }[] = [
  { name: 'Instructor profile coming soon', discipline: 'Ski', bio: 'Photo, certification and languages coming soon.' },
  { name: 'Instructor profile coming soon', discipline: 'Snowboard', bio: 'Photo, certification and languages coming soon.' },
  { name: 'Instructor profile coming soon', discipline: 'Ski · Kids', bio: 'Photo, certification and languages coming soon.' },
]

const css = `
  .wi-team{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}
  .wi-person{background:#FAF8F3;border:1px solid rgba(30,28,25,.08);border-radius:14px;padding:22px;display:flex;gap:16px;align-items:flex-start;}
  .wi-avatar{width:64px;height:64px;border-radius:50%;background:#E6E0D3;flex:none;display:flex;align-items:center;justify-content:center;overflow:hidden;}
  .wi-avatar img{width:100%;height:100%;object-fit:cover;}
  .wi-name{font-size:15.5px;font-weight:600;color:#1E1C19;margin:0 0 3px;}
  .wi-disc{display:inline-block;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#2E4034;background:rgba(46,64,52,.1);font-weight:700;padding:3px 8px;border-radius:99px;margin-bottom:8px;}
  .wi-bio{font-size:13.5px;color:#6b6459;line-height:1.55;margin:0;}
  .wi-meta{font-size:12.5px;color:#8C8576;margin:6px 0 0;}

  .wi-inc{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}
  .wi-box{border-radius:12px;padding:22px 22px 20px;border:1px solid rgba(30,28,25,.08);}
  .wi-box h3{font-size:15px;font-weight:600;margin:0 0 12px;color:#1E1C19;display:flex;align-items:center;gap:8px;}
  .wi-box ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9px;}
  .wi-box li{font-size:14px;color:#4a463f;line-height:1.5;display:flex;gap:9px;}
  .wi-yes{background:#f0f7f2;border-color:#b5d9be;}
  .wi-no{background:#F5F5F4;border-color:#d4d0ca;}
  .wi-extra{background:#FDF3EE;border-color:#f0cdbd;}
  .wi-terms{margin-top:22px;background:#fff;border:1px solid rgba(30,28,25,.08);border-radius:12px;padding:22px 24px;display:grid;grid-template-columns:repeat(3,1fr);gap:20px;}
  .wi-term h4{font-size:13px;letter-spacing:1.4px;text-transform:uppercase;color:#A8A296;margin:0 0 6px;font-weight:600;}
  .wi-term p{font-size:14px;color:#4a463f;line-height:1.6;margin:0;}
  @media(max-width:900px){.wi-team,.wi-inc,.wi-terms{grid-template-columns:1fr;}}
`

const Y = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1a5c30" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none', marginTop: 3 }}><path d="M20 6 9 17l-5-5"/></svg>
const N = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8C8576" strokeWidth="2.2" strokeLinecap="round" style={{ flex: 'none', marginTop: 3 }}><path d="M18 6 6 18M6 6l12 12"/></svg>
const P = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#C75A37" strokeWidth="2.2" strokeLinecap="round" style={{ flex: 'none', marginTop: 3 }}><path d="M12 5v14M5 12h14"/></svg>

export default function WinterInfo() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <section id="act-instructors" className="act-section">
        <p className="act-eyebrow">Our instructors</p>
        <h2 className="act-h2">Meet the team on the snow</h2>
        <p className="act-sub">Every lesson is taught by our own Adventure Experts Georgia instructors — local, experienced and patient.</p>
        <div className="wi-team">
          {INSTRUCTORS.map((p, i) => (
            <div key={i} className="wi-person">
              <div className="wi-avatar" aria-hidden="true">
                {p.photo
                  ? <Image src={p.photo} alt="" width={64} height={64} />
                  : <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#A8A296" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>}
              </div>
              <div>
                <span className="wi-disc">{p.discipline}</span>
                <p className="wi-name">{p.name}</p>
                <p className="wi-bio">{p.bio}</p>
                {(p.languages || p.cert) && <p className="wi-meta">{[p.cert, p.languages].filter(Boolean).join(' · ')}</p>}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="act-included" className="act-section">
        <p className="act-eyebrow">What&apos;s included</p>
        <h2 className="act-h2">Price, extras & booking terms</h2>
        <p className="act-sub">Clear and simple — no surprises on the day.</p>
        <div className="wi-inc">
          <div className="wi-box wi-yes">
            <h3>Included</h3>
            <ul>
              <li><Y />Private instructor for the booked time</li>
              <li><Y />Lesson tailored to your level and goals</li>
              <li><Y />Meeting at your hotel or any spot in Gudauri</li>
              <li><Y />Slope safety briefing and tips for the rest of your stay</li>
            </ul>
          </div>
          <div className="wi-box wi-no">
            <h3>Not included</h3>
            <ul>
              <li><N />Lift pass</li>
              <li><N />Ski / snowboard equipment and helmet</li>
              <li><N />Transport to Gudauri</li>
              <li><N />Travel / ski insurance</li>
            </ul>
          </div>
          <div className="wi-box wi-extra">
            <h3>We can arrange</h3>
            <ul>
              <li><P />Transfer from Tbilisi or the airport</li>
              <li><P />Equipment rental, reserved before you arrive</li>
              <li><P />Lift passes</li>
              <li><P />Winter days out around Kazbegi</li>
            </ul>
            <p style={{ fontSize: 13, color: '#6b6459', margin: '12px 0 0', lineHeight: 1.5 }}>Tick them in the booking form or message us — we&apos;ll send a quote.</p>
          </div>
        </div>
        <div className="wi-terms">
          <div className="wi-term">
            <h4>Payment</h4>
            <p>30% deposit to confirm your booking, via a secure payment link. The remaining 70% is paid on the day of the lesson.</p>
          </div>
          <div className="wi-term">
            <h4>Cancellation</h4>
            <p>More than 72 hours before the lesson: full refund of your deposit. Within 72 hours the deposit is non-refundable.</p>
          </div>
          <div className="wi-term">
            <h4>Weather</h4>
            <p>If the lifts are closed because of weather, we move your lesson to another day or refund your deposit.</p>
          </div>
        </div>
      </section>
    </>
  )
}
