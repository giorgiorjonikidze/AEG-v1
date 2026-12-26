import Image from 'next/image'
import Link from 'next/link'
import type { ActivityData } from '@/data/activities'
import type { TourData } from '@/data/tours'
import type { ReactNode } from 'react'
import TailorMadeCTA from '@/components/TailorMadeCTA'
import Footer from '@/components/Footer'
import ActivityJumpNav from '@/components/ActivityJumpNav'
import ActivityGallery from '@/components/ActivityGallery'
import TourFAQ from '@/components/tour/TourFAQ'

const css = `
  .act-hero{position:relative;height:clamp(480px,70vh,780px);overflow:hidden;}
  .act-hero-img{object-fit:cover;object-position:center 40%;}
  .act-hero-overlay{position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,22,12,.22) 0%,rgba(14,22,12,0) 28%,rgba(14,22,12,.62) 100%);pointer-events:none;}
  .act-hero-content{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:clamp(28px,5vw,72px);}
  /* Taller hero that grows with its content (eyebrow + price + 4 chips) instead of clipping under the navbar. */
  .act-hero-tall{height:auto;min-height:clamp(560px,86vh,880px);display:flex;}
  .act-hero-tall .act-hero-content{position:relative;inset:auto;flex:1;padding-top:clamp(112px,14vh,150px);}
  /* Darker overlay for the text-heavy hero: strong on the text side, lighter on the right so the photo still reads. */
  .act-hero-tall .act-hero-overlay{background:linear-gradient(90deg,rgba(10,14,10,.72) 0%,rgba(10,14,10,.5) 50%,rgba(10,14,10,.22) 100%),linear-gradient(180deg,rgba(10,14,10,.35) 0%,rgba(10,14,10,0) 30%,rgba(10,14,10,.45) 100%);}
  @media(max-width:700px){.act-hero-tall .act-hero-overlay{background:rgba(10,14,10,.55);}}
  .act-chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px;}
  .act-chip{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);border-radius:100px;padding:8px 16px;font-size:13px;color:rgba(255,255,255,.92);backdrop-filter:blur(4px);}

  .act-hero-ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px;}
  .act-hero-cta{display:inline-flex;align-items:center;justify-content:center;font-size:15px;font-weight:500;letter-spacing:.2px;color:#fff;text-decoration:none;padding:14px 26px;border-radius:6px;border:1px solid rgba(255,255,255,.6);background:rgba(14,22,12,.35);backdrop-filter:blur(4px);transition:background .2s ease;}
  .act-hero-cta:hover{background:rgba(14,22,12,.55);}
  .act-hero-cta-primary,.act-hero-cta-primary:hover{background:#9B4E30;border-color:transparent;}
  .act-hero-cta:focus-visible{outline:2.5px solid #fff;outline-offset:3px;}
  .act-help-cta:focus-visible,.act-tour-card:focus-visible{outline:2.5px solid #C75A37;outline-offset:3px;}

  .act-body{max-width:1240px;margin:0 auto;padding:0 clamp(20px,5vw,48px);}

  .act-intro-grid{display:grid;grid-template-columns:1fr 340px;gap:64px;padding:72px 0 64px;align-items:start;}
  .act-intro-prose{font-size:17px;line-height:1.75;color:#4a463f;}
  .act-intro-prose p{margin:0;}
  .act-intro-prose p+p{margin-top:18px;}
  .act-why-card{background:#23332A;color:#fff;border-radius:8px;padding:36px 32px;}
  .act-why-card h3{font-family:var(--font-spectral),serif;font-size:20px;font-weight:500;color:#fff;margin:0 0 20px;}
  .act-why-item{display:flex;gap:14px;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.1);}
  .act-why-item:last-child{border-bottom:none;padding-bottom:0;}
  .act-why-dot{width:6px;height:6px;background:#C75A37;border-radius:50%;flex:none;margin-top:8px;}
  .act-intro-photo{position:relative;aspect-ratio:4/5;border-radius:12px;overflow:hidden;margin-bottom:18px;background:#E6E0D3;}
  .act-intro-photo img{object-fit:cover;}
  @media(max-width:900px){.act-intro-photo{aspect-ratio:4/3;}}
  .act-why-light{background:#FAF8F3;color:#1E1C19;border:1px solid rgba(30,28,25,.08);}
  .act-why-light h3{color:#1E1C19;}
  .act-why-light .act-why-item{border-bottom-color:rgba(30,28,25,.08);}
  .act-why-light .act-why-item p{color:#6b6459 !important;}
  .act-why-light .act-why-title{color:#1E1C19;}

  .act-section{scroll-margin-top:130px;padding:56px 0;border-top:1px solid rgba(30,28,25,.08);}
  .act-eyebrow{font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#A8A296;margin-bottom:12px;}
  .act-h2{font-family:var(--font-spectral),serif;font-size:clamp(26px,3vw,36px);font-weight:500;color:#1E1C19;margin:0 0 8px;}
  .act-sub{font-size:15px;color:#7a7469;margin:0 0 36px;line-height:1.6;}

  .act-facts-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;}
  .act-fact-card{background:#FAF8F3;border:1px solid rgba(30,28,25,.08);border-radius:8px;padding:24px 20px;}
  .act-fact-icon{width:36px;height:36px;background:#2E4034;border-radius:8px;display:flex;align-items:center;justify-content:center;margin-bottom:14px;}
  .act-fact-label{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#A8A296;margin-bottom:6px;}
  .act-fact-value{font-size:14.5px;color:#1E1C19;line-height:1.5;font-weight:500;}

  .act-how-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;}
  .act-how-step{background:#FAF8F3;border:1px solid rgba(30,28,25,.08);border-radius:8px;padding:24px 22px;}
  .act-how-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;}
  .act-how-num{font-family:var(--font-spectral),serif;font-size:28px;line-height:1;color:rgba(199,90,55,.45);}
  .act-how-title{font-size:15.5px;font-weight:600;color:#1E1C19;margin:0 0 6px;}
  .act-how-body{font-size:14px;line-height:1.6;color:#6b6459;margin:0;}
  .act-why-title{display:block;color:#fff;font-weight:600;font-size:14.5px;margin-bottom:3px;}


  .act-tours-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px;}
  .act-tour-card{border-radius:16px;overflow:hidden;border:1px solid #ECE8DE;background:#fff;text-decoration:none;color:#1E1C19;display:flex;flex-direction:column;height:100%;box-shadow:0 1px 3px rgba(30,28,25,.05);transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s ease,border-color .35s ease;}
  .act-tour-card:hover{transform:translateY(-6px);box-shadow:0 22px 46px -16px rgba(30,28,25,.28);border-color:#E2DCCF;}
  .act-tour-img-wrap{position:relative;width:100%;aspect-ratio:4/3;overflow:hidden;flex:none;background:#EBE6DB;}
  .act-tour-img-wrap img{object-fit:cover;transition:transform .6s cubic-bezier(.2,.7,.2,1);}
  .act-tour-card:hover .act-tour-img-wrap img{transform:scale(1.06);}
  .act-tour-daypill{position:absolute;top:12px;left:12px;display:inline-flex;align-items:center;gap:5px;background:rgba(255,255,255,.92);backdrop-filter:blur(4px);color:#1E1C19;font-size:12px;font-weight:600;padding:7px 10px;border-radius:99px;box-shadow:0 2px 8px rgba(30,28,25,.12);}
  .act-tour-body{padding:18px 19px 20px;display:flex;flex-direction:column;gap:9px;flex:1;}
  .act-tour-name{font-family:var(--font-spectral),serif;font-size:21px;font-weight:500;color:#1E1C19;line-height:1.2;margin:0;}
  .act-tour-hook{margin:0;font-size:14.5px;line-height:1.45;color:#79736A;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
  .act-tour-best{margin:0;font-size:13.5px;line-height:1.45;color:#4a463f;}
  .act-tour-best strong{font-weight:600;color:#2E4034;}
  .act-tour-place{display:flex;align-items:center;gap:6px;font-size:13.5px;color:#8C8576;}
  .act-tour-meta{display:flex;align-items:center;gap:16px;padding:12px 0 2px;border-top:1px solid #F1EDE3;font-size:13.5px;color:#5C564E;}
  .act-tour-pill{display:inline-flex;align-items:center;gap:5px;}
  .act-tour-pill:first-child{flex:none;}
  .act-tour-grouppill{display:inline-flex;align-items:center;gap:5px;background:rgba(46,64,52,.1);color:#2E4034;font-weight:700;font-size:11.5px;padding:3px 9px;border-radius:99px;}
  .act-tour-foot{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin-top:auto;padding-top:14px;}
  .act-tour-price{font-size:13px;color:#A8A296;}
  .act-tour-price strong{font-family:var(--font-spectral),serif;font-size:19px;color:#1E1C19;font-weight:600;}
  .act-tour-cta{display:inline-flex;align-items:center;gap:6px;flex-shrink:0;background:#C75A37;color:#fff;padding:9px 13px;border-radius:10px;font-size:13px;font-weight:600;transition:box-shadow .3s ease;}
  .act-tour-card:hover .act-tour-cta{box-shadow:0 10px 20px -8px rgba(199,90,55,.6);}
  .act-tour-cta svg{transition:transform .3s ease;}
  .act-tour-card:hover .act-tour-cta svg{transform:translateX(3px);}

  .act-help{margin-top:32px;background:#FAF8F3;border:1px solid rgba(30,28,25,.08);border-radius:8px;padding:28px 32px;display:flex;align-items:center;justify-content:space-between;gap:20px 40px;flex-wrap:wrap;}
  .act-help-text{flex:1 1 340px;max-width:680px;}
  .act-help h3{font-family:var(--font-spectral),serif;font-size:21px;font-weight:500;color:#1E1C19;margin:0 0 6px;}
  .act-help p{font-size:15px;line-height:1.6;color:#6b6459;margin:0;}
  .act-help-cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#2E4034;color:#fff;text-decoration:none;padding:13px 22px;border-radius:6px;font-size:14px;font-weight:500;}
  .act-diff-note{font-size:14px;line-height:1.6;color:#6b6459;margin:20px 0 0;}
  .act-diff-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;}
  .act-diff-card{border-radius:8px;padding:28px 24px;border:1px solid rgba(30,28,25,.09);}
  .act-diff-easy{background:#f0f7f2;border-color:#b5d9be;}
  .act-diff-moderate{background:#fdf6ee;border-color:#f0d3a8;}
  .act-diff-challenging{background:#fdf0ed;border-color:#f0bdb0;}
  .act-diff-badge{display:inline-block;font-size:10.5px;letter-spacing:2px;text-transform:uppercase;font-weight:600;padding:5px 12px;border-radius:100px;margin-bottom:14px;}
  .act-diff-easy .act-diff-badge{background:#d4edda;color:#1a5c30;}
  .act-diff-moderate .act-diff-badge{background:#fde9c3;color:#7a4a00;}
  .act-diff-challenging .act-diff-badge{background:#fad4cd;color:#7a2010;}
  .act-diff-desc{font-size:14.5px;color:#4a463f;line-height:1.55;margin-bottom:14px;}
  .act-diff-meta{display:flex;flex-direction:column;gap:5px;}
  .act-diff-row{font-size:12.5px;color:#7a7469;display:flex;gap:8px;}
  .act-diff-row strong{color:#1E1C19;font-weight:500;min-width:90px;}

  .act-season-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;}
  .act-season-card{border-radius:8px;padding:24px 20px;border:1px solid rgba(30,28,25,.08);}
  .act-season-prime{background:#EBF4EE;border-color:#a8cfb0;}
  .act-season-good{background:#FEF9EC;border-color:#e8d58a;}
  .act-season-limited{background:#F5F5F4;border-color:#d4d0ca;}
  .act-season-period{font-size:15px;font-weight:600;color:#1E1C19;margin-bottom:8px;}
  .act-season-prime .act-season-period{color:#1a5c30;}
  .act-season-good .act-season-period{color:#6b4a00;}
  .act-season-limited .act-season-period{color:#6b6459;}
  .act-season-note{font-size:13.5px;color:#4a463f;line-height:1.6;}

  .act-practical-item{padding:24px 0;border-bottom:1px solid rgba(30,28,25,.07);display:flex;gap:20px;align-items:start;}
  .act-practical-num{font-family:var(--font-spectral),serif;font-size:28px;font-weight:400;color:rgba(199,90,55,.3);flex:none;width:36px;line-height:1;}
  .act-practical-heading{font-size:14px;font-weight:600;color:#1E1C19;margin-bottom:5px;letter-spacing:.3px;}
  .act-practical-body{font-size:14px;color:#6b6459;line-height:1.65;}

  .act-faq{display:flex;flex-direction:column;}
  .act-faq-item{border-bottom:1px solid rgba(30,28,25,.08);padding:22px 0;}
  .act-faq-q{font-size:16px;font-weight:500;color:#1E1C19;margin-bottom:10px;}
  .act-faq-a{font-size:14.5px;color:#6b6459;line-height:1.7;}


  @media(max-width:900px){
    .act-intro-grid{grid-template-columns:1fr;gap:36px;padding:48px 0 40px;}
    .act-how-grid{grid-template-columns:repeat(2,1fr);}
.act-diff-grid,.act-season-grid{grid-template-columns:1fr;}
  }
  @media(max-width:640px){
    .act-tours-grid{grid-template-columns:1fr;}
    .act-how-grid{grid-template-columns:1fr;}
    .act-hero-cta{flex:1 1 100%;}
    .act-help{padding:24px 20px;}
    .act-help-cta{width:100%;}
  }
`

function IconArrow() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
}

const ICONS: Record<string, () => JSX.Element> = {
  difficulty: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m2 20 5-10 4 6 3-4 5 8"/></svg>,
  clock:      () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
  calendar:   () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
  fitness:    () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><path d="M6 1v3M10 1v3M14 1v3"/></svg>,
  check:      () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>,
  wheel:      () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2.2"/><path d="M12 3.6v6.2M6.5 17l4.1-3.6M17.5 17l-4.1-3.6"/></svg>,
  car:        () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>,
  home:       () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  route:      () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg>,
  pin:        () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
  clipboardCheck: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>,
  graduationCap: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>,
  shieldCheck: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>,
  users:      () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  radioTower: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9"/><path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5"/><circle cx="12" cy="9" r="2"/><path d="M16.2 4.8c2 2 2.26 5.11.8 7.47"/><path d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1"/><path d="M9.5 18h5"/><path d="m8 22 4-11 4 11"/></svg>,
}

const DIFF_BG: Record<string, string> = { Easy: 'act-diff-easy', Moderate: 'act-diff-moderate', Challenging: 'act-diff-challenging' }

interface Props {
  activity: ActivityData
  tours: TourData[]
  /** Hide the "View all tours" link under the tour grid (when the page already lists every tour). */
  hideViewAll?: boolean
  /** Optional page-specific section rendered after the Tours section (and the gallery, when it follows Tours). */
  afterTours?: ReactNode
  /** Replaces the whole Tours section (e.g. Winter: lesson packages + booking form). */
  toursSection?: ReactNode
  /** Replaces the bottom Tailor-Made CTA band. */
  bottomSection?: ReactNode
}

export default function ActivityPageTemplate({ activity, tours, hideViewAll = false, afterTours, toursSection, bottomSection }: Props) {
  const quickFactsSection = (
    <section id="act-facts" className="act-section">
      <p className="act-eyebrow">What to expect</p>
      <h2 className="act-h2">Quick facts</h2>
      <p className="act-sub">Everything you need to know at a glance before choosing a tour.</p>
      <div className="act-facts-grid">
        {activity.quickFacts.map(f => {
          const Icon = ICONS[f.icon] ?? ICONS.check
          return (
            <div key={f.label} className="act-fact-card">
              <div className="act-fact-icon"><Icon /></div>
              <div className="act-fact-label">{f.label}</div>
              <div className="act-fact-value">{f.value}</div>
            </div>
          )
        })}
      </div>
    </section>
  )

  const howSection = activity.howItWorks && (
    <section id="act-how" className="act-section">
      <p className="act-eyebrow">{activity.howItWorks.eyebrow}</p>
      <h2 className="act-h2">{activity.howItWorks.heading}</h2>
      {activity.howItWorks.sub && <p className="act-sub">{activity.howItWorks.sub}</p>}
      <ol className="act-how-grid" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {activity.howItWorks.steps.map((step, i) => {
          const Icon = ICONS[step.icon] ?? ICONS.check
          return (
            <li key={step.title} className="act-how-step">
              <div className="act-how-top">
                <div className="act-fact-icon" style={{ marginBottom: 0 }}><Icon /></div>
                <span className="act-how-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="act-how-title">{step.title}</h3>
              <p className="act-how-body">{step.body}</p>
            </li>
          )
        })}
      </ol>
    </section>
  )

  const heroChips = activity.heroChips ?? activity.quickFacts.slice(0, 3).map(f => ({ icon: f.icon, label: f.value }))

  const gallerySection = activity.gallery.length > 0 && (
    <section id="act-gallery" className="act-section">
      <p className="act-eyebrow">In the field</p>
      <h2 className="act-h2">Our photos</h2>
      <p className="act-sub">Every photo taken by our team and guides on location in Georgia — no stock images.</p>
      <ActivityGallery images={activity.gallery} activityName={activity.name} />
    </section>
  )

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* Root layout already provides <main> — avoid a nested main landmark. */}
      <div className={`act-root act-root-${activity.slug}`}>
        {/* ── Hero ── */}
        <section className={`act-hero${activity.heroEyebrow || activity.heroPrice ? ' act-hero-tall' : ''}`}>
          <Image src={activity.heroImage} alt={activity.heroAlt ?? activity.name} fill priority className="act-hero-img" sizes="100vw" style={activity.heroPosition ? { objectPosition: activity.heroPosition } : undefined} />
          <div className="act-hero-overlay" />
          <div className="act-hero-content">
            <div style={{ maxWidth: 680 }}>
              {activity.heroEyebrow && (
                <p style={{ margin: '0 0 14px', fontSize: 12, letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(255,255,255,.82)', fontWeight: 600, textShadow: '0 1px 10px rgba(0,0,0,.35)' }}>{activity.heroEyebrow}</p>
              )}
              <h1 style={{ fontFamily: 'var(--font-spectral), serif', fontWeight: 500, fontSize: 'clamp(36px,5.5vw,68px)', color: '#fff', margin: 0, lineHeight: 1.06, letterSpacing: '-1px', textShadow: '0 2px 32px rgba(0,0,0,.4)' }}>
                {activity.heroTitle ?? <>{activity.name}<br /><span style={{ color: 'rgba(255,255,255,.78)' }}>in Georgia</span></>}
              </h1>
              <p style={{ fontSize: 'clamp(15px,2vw,18px)', color: 'rgba(255,255,255,.88)', margin: '18px 0 0', lineHeight: 1.6, textShadow: '0 1px 12px rgba(0,0,0,.35)' }}>
                {activity.tagline}
              </p>
              {heroChips.length > 0 && (
              <div className="act-chips">
                {heroChips.map(c => {
                  const Icon = ICONS[c.icon] ?? ICONS.check
                  return (
                    <span key={c.label} className="act-chip">
                      <Icon />
                      {c.label}
                    </span>
                  )
                })}
              </div>
              )}
              {activity.heroPrice && (
                <p style={{ margin: '22px 0 0', color: '#fff', fontSize: 15, textShadow: '0 1px 12px rgba(0,0,0,.4)' }}>
                  {activity.heroPrice.label} <strong style={{ fontFamily: 'var(--font-spectral), serif', fontSize: 26, fontWeight: 600, marginLeft: 4 }}>{activity.heroPrice.value}</strong>
                  {activity.heroPrice.note && <span style={{ color: 'rgba(255,255,255,.75)', marginLeft: 6 }}>{activity.heroPrice.note}</span>}
                </p>
              )}
              {activity.heroCtas && (
                <div className="act-hero-ctas">
                  {activity.heroCtas.map((c, i) => {
                    const cls = `act-hero-cta${i === 0 ? ' act-hero-cta-primary' : ''}`
                    return c.href.startsWith('#')
                      ? <a key={c.href} href={c.href} className={cls}>{c.label}</a>
                      : <Link key={c.href} href={c.href} className={cls}>{c.label}</Link>
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        <ActivityJumpNav labels={activity.jumpNavLabels} />

        <div className="act-body">

          {/* ── Intro + Why Us ── */}
          <div id="act-intro" className="act-intro-grid">
            <div>
              <p className="act-eyebrow">{activity.introEyebrow ?? `Why ${activity.name.toLowerCase()} in Georgia`}</p>
              <h2 className="act-h2" style={{ marginBottom: 24 }}>{activity.introHeading ?? `A hidden gem for ${activity.name.toLowerCase()} enthusiasts`}</h2>
              <div className="act-intro-prose">
                {activity.intro.split('\n\n').map(p => <p key={p}>{p}</p>)}
              </div>
            </div>
            <div>
            {activity.introImage && (
              <div className="act-intro-photo">
                <Image src={activity.introImage.src} alt={activity.introImage.alt} fill sizes="(max-width:900px) 100vw, 340px" style={activity.introImage.focus ? { objectPosition: activity.introImage.focus } : undefined} />
              </div>
            )}
            <div className={`act-why-card${activity.whyCardLight ? ' act-why-light' : ''}`}>
              <h3>{activity.whyTitle ?? 'Why adventure with us'}</h3>
              {activity.whyUs.map((item, i) => (
                <div key={i} className="act-why-item">
                  <div className="act-why-dot" />
                  <p style={{ margin: 0, fontSize: 14, color: 'rgba(255,255,255,.8)', lineHeight: 1.65 }}>
                    {typeof item === 'string' ? item : <><strong className="act-why-title">{item.title}</strong>{item.body}</>}
                  </p>
                </div>
              ))}
              <Link href="/en/about" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 24, color: '#C75A37', fontSize: 13.5, fontWeight: 500, textDecoration: 'none' }}>
                About our team <IconArrow />
              </Link>
            </div>
            </div>
          </div>

          {/* ── How it works (after Overview — only when set) ── */}
          {howSection}

          {/* ── Quick Facts (after Overview — only when factsAfterIntro) ── */}
          {activity.factsAfterIntro && quickFactsSection}

          {/* ── Tours (or a page-specific replacement) ── */}
          {toursSection ?? (
          <section id="act-tours" className="act-section">
            <p className="act-eyebrow">Our tours</p>
            <h2 className="act-h2">Handpicked, led by locals</h2>
            <p className="act-sub">{activity.toursSub ?? 'Real routes, honest difficulty ratings, always private.'}</p>
            {tours.length > 0 ? (
              <>
                <div className="act-tours-grid">
                  {tours.map(t => (
                    <Link key={t.slug} href={`/en/tours/${t.slug}`} className="act-tour-card">
                      <div className="act-tour-img-wrap">
                        <Image src={activity.cardNotes?.[t.slug]?.image ?? t.heroImage} alt={activity.cardNotes?.[t.slug]?.imageAlt ?? t.name} fill sizes="(max-width:640px) 100vw, (max-width:900px) 50vw, 33vw" />
                        <span className="act-tour-daypill">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                          {t.quickFacts.duration}
                        </span>
                      </div>
                      <div className="act-tour-body">
                        <h3 className="act-tour-name">{t.name}</h3>
                        <p className="act-tour-hook">{activity.cardNotes?.[t.slug]?.hook ?? activity.cardDetails?.[t.slug]?.hook ?? t.emotionalLine}</p>
                        {activity.cardDetails?.[t.slug]?.requirement && (
                          <p className="act-tour-best"><strong>Requirement</strong> {activity.cardDetails[t.slug].requirement}</p>
                        )}
                        {activity.cardNotes?.[t.slug] && (
                          <p className="act-tour-best"><strong>Best for</strong> {activity.cardNotes[t.slug].bestFor}</p>
                        )}
                        <div className="act-tour-place">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#C75A37" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                          {t.region} · {t.category}
                        </div>
                        {t.groupDepartures && t.groupDepartures.length > 0 && (
                          <div style={{ marginBottom: 10 }}>
                            <span className="act-tour-grouppill">
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/></svg>
                              {t.groupOnly ? 'Scheduled group departure' : <>Private &amp; group departures</>}
                            </span>
                          </div>
                        )}
                        {activity.cardNotes && !t.groupDepartures?.length && (
                          <div style={{ marginBottom: 10 }}>
                            <span className="act-tour-grouppill">Private trek</span>
                          </div>
                        )}
                        <div className="act-tour-meta">
                          <span className="act-tour-pill">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#A8A296" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                            {t.quickFacts.duration}
                          </span>
                          <span className="act-tour-pill">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#A8A296" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/><path d="M12 6v4"/><path d="M12 14h.01"/></svg>
                            {t.quickFacts.difficulty.split(/ — | · /)[0]}
                          </span>
                        </div>
                        <div className="act-tour-foot">
                          <span className="act-tour-price">From <strong>{t.currency}{t.price.toLocaleString('en-US')}</strong> / person</span>
                          <span className="act-tour-cta">
                            View Tour
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
                {activity.toursNote && <p className="act-diff-note">{activity.toursNote}</p>}
                {activity.helpChoose && (
                  <div className="act-help">
                    <div className="act-help-text">
                      <h3>{activity.helpChoose.heading}</h3>
                      <p>{activity.helpChoose.body}</p>
                    </div>
                    <Link href={activity.helpChoose.cta.href} className="act-help-cta">
                      {activity.helpChoose.cta.label} <IconArrow />
                    </Link>
                  </div>
                )}
                {!hideViewAll && (
                  <div style={{ marginTop: 32, textAlign: 'center' }}>
                    <Link href="/en/tours" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#1E1C19', fontSize: 14, border: '1px solid rgba(30,28,25,.2)', borderRadius: 6, padding: '12px 24px', textDecoration: 'none' }}>
                      View all tours <IconArrow />
                    </Link>
                  </div>
                )}
              </>
            ) : (
              <div style={{ background: '#FAF8F3', border: '1px solid rgba(30,28,25,.08)', borderRadius: 8, padding: '40px 32px', textAlign: 'center' }}>
                <p style={{ color: '#7a7469', fontSize: 15, margin: '0 0 16px' }}>Tours coming soon — we are building our catalogue for this activity.</p>
                <Link href="/en/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#C75A37', color: '#fff', textDecoration: 'none', padding: '12px 24px', borderRadius: 6, fontSize: 14, fontWeight: 500 }}>
                  Enquire about a custom trip <IconArrow />
                </Link>
              </div>
            )}
          </section>
          )}

          {/* ── Gallery (default position — after Tours) ── */}
          {!activity.galleryAfterSeason && gallerySection}

          {afterTours}

          {/* ── Quick Facts (default position — after Gallery) ── */}
          {!activity.factsAfterIntro && activity.quickFacts.length > 0 && quickFactsSection}

          {/* ── Difficulty ── */}
          {activity.difficultyLevels.length > 0 && (
          <section id="act-difficulty" className="act-section">
            <p className="act-eyebrow">Difficulty explained</p>
            <h2 className="act-h2">Which level is right for you?</h2>
            <p className="act-sub">{activity.difficultySub ?? 'Every tour page shows a difficulty rating — here is exactly what each one means.'}</p>
            <div className="act-diff-grid">
              {activity.difficultyLevels.map(d => (
                <div key={d.level} className={`act-diff-card ${DIFF_BG[d.level]}`}>
                  <span className="act-diff-badge">{d.level}</span>
                  <p className="act-diff-desc">{d.description}</p>
                  <div className="act-diff-meta">
                    {d.distance   && <div className="act-diff-row"><strong>Distance</strong>{d.distance}</div>}
                    {d.elevation  && <div className="act-diff-row"><strong>Elevation</strong>{d.elevation}</div>}
                    <div className="act-diff-row"><strong>Experience</strong>{d.experience}</div>
                  </div>
                </div>
              ))}
            </div>
            {activity.difficultyNote && <p className="act-diff-note">{activity.difficultyNote}</p>}
          </section>
          )}

          {/* ── Season (hidden when empty) ── */}
          {activity.seasons.length > 0 && (
          <section id="act-season" className="act-section">
            <p className="act-eyebrow">Planning your trip</p>
            <h2 className="act-h2">Best time to go</h2>
            <p className="act-sub">Conditions change significantly by season — here is a clear breakdown.</p>
            <div className="act-season-grid">
              {activity.seasons.map(s => (
                <div key={s.period} className={`act-season-card act-season-${s.type}`}>
                  <div className="act-season-period">{s.period}</div>
                  <div className="act-season-note">{s.note}</div>
                </div>
              ))}
            </div>
          </section>
          )}

          {/* ── Gallery (after Best time — only when galleryAfterSeason) ── */}
          {activity.galleryAfterSeason && gallerySection}

          {/* ── Practical (hidden when empty) ── */}
          {activity.practical.length > 0 && (
          <section id="act-practical" className="act-section">
            <p className="act-eyebrow">Good to know</p>
            <h2 className="act-h2">Practical information</h2>
            <p className="act-sub">Everything you need to prepare well and arrive confident.</p>
            <div>
              {activity.practical.map((item, i) => (
                <div key={item.heading} className="act-practical-item">
                  <span className="act-practical-num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <div className="act-practical-heading">{item.heading}</div>
                    <div className="act-practical-body">{item.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
          )}

          {/* ── FAQ (hidden when empty — a page may render its own) ── */}
          {activity.faq.length > 0 && (
          <section id="act-faq" className="act-section">
            <p className="act-eyebrow">FAQ</p>
            <h2 className="act-h2">Common questions</h2>
            {activity.faq.some(f => f.section) ? (
              <div style={{ marginTop: 32 }}>
                <TourFAQ faq={activity.faq} bare />
              </div>
            ) : (
              <div className="act-faq" style={{ marginTop: 32 }}>
                {activity.faq.map(item => (
                  <div key={item.q} className="act-faq-item">
                    <div className="act-faq-q">{item.q}</div>
                    <div className="act-faq-a">{item.a}</div>
                  </div>
                ))}
              </div>
            )}
          </section>
          )}

        </div>
      </div>

      {bottomSection ?? <TailorMadeCTA {...activity.bottomCta} />}
      <Footer />
    </>
  )
}
