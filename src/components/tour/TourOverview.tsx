import type { TourData } from '@/data/tours'

export default function TourOverview({ tour }: { tour: TourData }) {
  // Side-by-side overview + highlights, scoped to this tour for now.
  const sideBySide = tour.category === 'Overlanding' || tour.overviewLayout === 'wide'
  const paragraphs = tour.overview.split(/\n{2,}/).map(p => p.trim()).filter(Boolean)

  const eyebrow = (
    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' as const, color: '#C75A37', marginBottom: 10, fontFamily: 'var(--font-hanken), sans-serif' }}>Overview</div>
  )
  const heading = (
    <h2 style={{ fontFamily: 'var(--font-spectral), serif', fontSize: 'clamp(26px,3vw,36px)', fontWeight: 500, color: '#1E1C19', margin: '0 0 20px', lineHeight: 1.15 }}>
      {tour.overviewHeading ?? `Discover ${tour.region.replace(/,\s*Georgia$/i, '')}`}
    </h2>
  )

  const subheading = (p: string, i: number) => (
    <h3 key={i} style={{ fontFamily: 'var(--font-spectral), serif', fontSize: 'clamp(21px,2.2vw,25px)', fontWeight: 500, color: '#1E1C19', margin: '32px 0 14px', lineHeight: 1.25 }}>{p.slice(3)}</h3>
  )

  const highlightsCard = (
    <div id="trip-highlights" className={sideBySide ? 'tp-ov-highlights' : undefined} style={{ background: 'rgba(46,64,52,.04)', border: '1px solid rgba(46,64,52,.1)', borderRadius: 16, padding: '28px 32px' }}>
      <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase' as const, color: '#2E4034', marginBottom: 18, fontFamily: 'var(--font-hanken), sans-serif' }}>
        Trip highlights
      </div>
      <ul className="tp-highlights-cols" style={{ margin: 0, padding: 0, listStyle: 'none' }}>
        {tour.highlights.map(h => (
          <li key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12, breakInside: 'avoid', fontFamily: 'var(--font-hanken), sans-serif' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C75A37" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: 3, flexShrink: 0 }}><path d="m9 12 2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
            <span style={{ fontSize: 14.5, color: '#3D3A35', lineHeight: 1.45 }}>{h}</span>
          </li>
        ))}
      </ul>
    </div>
  )

  if (sideBySide) {
    return (
      <section id="overview" className="tp-overview" style={{ padding: '52px 0 0' }}>
        <style>{`
          .tp-ov-grid { display: grid; grid-template-columns: minmax(0,820px) 1fr; gap: 32px; align-items: start; }
          .tp-ov-highlights { position: sticky; top: 92px; }
          .tp-ov-grid .tp-highlights-cols { columns: 2; column-gap: 28px; }
          @media(max-width:1024px){
            .tp-ov-grid { grid-template-columns: 1fr; gap: 28px; }
            .tp-ov-highlights { position: static; }
          }
          @media(max-width:560px){ .tp-ov-grid .tp-highlights-cols { columns: 1; } }
          .tp-ov-wide .tp-highlights-cols { columns: 1 !important; }
          @media(min-width:561px) and (max-width:1024px){ .tp-ov-wide .tp-highlights-cols { columns: 2 !important; } }
        `}</style>
        <div className={tour.overviewLayout === 'wide' ? 'tp-ov-grid tp-ov-wide' : 'tp-ov-grid'}>
          <div id="overview-text">
            {eyebrow}
            {heading}
            {paragraphs.map((p, i) => p.startsWith('## ') ? subheading(p, i) : (
              <p key={i} style={{ fontSize: 16, lineHeight: 1.7, color: '#3D3A35', margin: i === paragraphs.length - 1 ? 0 : '0 0 20px', fontFamily: 'var(--font-hanken), sans-serif' }}>
                {p}
              </p>
            ))}
          </div>
          {highlightsCard}
        </div>
      </section>
    )
  }

  // Default layout (all other tours): single column, highlights full-width below.
  return (
    <section id="overview" className="tp-overview" style={{ padding: '52px 0 0' }}>
      <style>{`
        .tp-highlights-cols { columns: 2; column-gap: 32px; }
        @media(max-width:640px){ .tp-highlights-cols { columns: 1; } }
      `}</style>
      {eyebrow}
      {heading}
      {paragraphs.map((p, i) => p.startsWith('## ') ? subheading(p, i) : (
        <p key={i} style={{ fontSize: 16, lineHeight: 1.7, color: '#3D3A35', margin: i === paragraphs.length - 1 ? '0 0 36px' : '0 0 20px', fontFamily: 'var(--font-hanken), sans-serif', maxWidth: '68ch' }}>
          {p}
        </p>
      ))}
      {highlightsCard}
    </section>
  )
}
