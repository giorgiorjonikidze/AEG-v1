import type { TourData } from '@/data/tours'

/* Lucide icon paths (ISC licence), inlined to match the project's inline-SVG icon
   approach and avoid adding lucide-react as a dependency. */
const ICONS: Record<string, string> = {
  award: '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
  'clipboard-check': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  'cloud-sun': '<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>',
  'radio-tower': '<path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9"/><path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5"/><circle cx="12" cy="9" r="2"/><path d="M16.2 4.8c2 2 2.26 5.11.8 7.47"/><path d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1"/><path d="M9.5 18h5"/><path d="m8 22 4-11 4 11"/>',
  'chart-no-axes-combined': '<path d="M12 16v5"/><path d="M16 14v7"/><path d="M20 10v11"/><path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.708 0L2 15"/><path d="M4 18v3"/><path d="M8 14v7"/>',
}

export default function TourGuidingStandards({ tour }: { tour: TourData }) {
  const g = tour.guidingStandards
  if (!g) return null

  return (
    <section id="guiding-standards" className="tp-standards" style={{ padding: '60px 0 4px' }}>
      <style dangerouslySetInnerHTML={{ __html: `
        .gs-grid { display:flex; flex-wrap:wrap; justify-content:center; gap:14px; }
        .gs-card { flex:0 0 calc((100% - 42px) / 4); box-sizing:border-box; background:#FAF8F3; border:1px solid #EDE4D6; border-radius:16px; padding:22px 20px 20px; transition:border-color .2s ease, background .2s ease; }
        @media (hover:hover){ .gs-card:hover { border-color:#D9CBB5; background:#FFFFFF; } }
        @media (max-width:900px){ .gs-card { flex-basis:calc((100% - 14px) / 2); } }
        @media (max-width:520px){ .gs-card { flex-basis:100%; display:flex; align-items:flex-start; gap:14px; padding:18px; } .gs-card .gs-icon { margin-bottom:0 !important; } }
        @media (prefers-reduced-motion:reduce){ .gs-card { transition:none; } }
      ` }} />

      <div style={{ textAlign: 'center', maxWidth: 760, margin: '0 auto 30px' }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#C75A37', marginBottom: 10, fontFamily: 'var(--font-hanken), sans-serif' }}>{g.eyebrow}</div>
        <h2 style={{ fontFamily: 'var(--font-spectral), serif', fontSize: 'clamp(26px,3vw,36px)', fontWeight: 500, color: '#1E1C19', margin: '0 0 12px', lineHeight: 1.15 }}>{g.heading}</h2>
        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: '#6F6A60', fontFamily: 'var(--font-hanken), sans-serif' }}>{g.subtitle}</p>
      </div>

      <ul className="gs-grid" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {g.items.map(item => (
          <li key={item.title} className="gs-card">
            <span className="gs-icon" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 44, height: 44, borderRadius: 12, background: 'rgba(46,64,52,.06)', color: '#2E4034', marginBottom: 16, flexShrink: 0 }}>
              <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
                aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[item.icon] ?? ICONS['shield-check'] }} />
            </span>
            <span style={{ display: 'block', fontFamily: 'var(--font-hanken), sans-serif' }}>
              <span style={{ display: 'block', fontSize: 15.5, fontWeight: 600, color: '#1E1C19', lineHeight: 1.3, marginBottom: 5 }}>{item.title}</span>
              <span style={{ display: 'block', fontSize: 14, color: '#6F6A60', lineHeight: 1.45 }}>{item.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
