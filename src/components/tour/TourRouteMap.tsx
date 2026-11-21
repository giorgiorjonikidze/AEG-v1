import type { CSSProperties } from 'react'
import type { TourData } from '@/data/tours'

/** Google Maps embed URL: draws the driving route through `mapRoute` waypoints,
 *  or falls back to a region pin. */
export function mapEmbedSrc(tour: TourData): string {
  const enc = (place: string) => encodeURIComponent(`${place}, Georgia`)
  if (tour.mapRoute && tour.mapRoute.length >= 2) {
    const [origin, ...rest] = tour.mapRoute
    return `https://maps.google.com/maps?saddr=${enc(origin)}&daddr=${rest.map(enc).join('+to:')}&output=embed`
  }
  return `https://maps.google.com/maps?q=${encodeURIComponent(tour.region)}&z=9&output=embed`
}

export default function TourRouteMap({ tour, height = 420, className, style }: {
  tour: TourData
  height?: number
  className?: string
  style?: CSSProperties
}) {
  return (
    <div id="route-map" className={className} style={style}>
      <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid #ECE7DC', boxShadow: '0 4px 20px -8px rgba(30,28,25,.14)' }}>
        <iframe
          title={`${tour.name} route map`}
          src={mapEmbedSrc(tour)}
          width="100%"
          height={height}
          style={{ display: 'block', border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <p style={{ margin: '10px 0 0', fontSize: 12, color: '#A8A296', textAlign: 'center', fontFamily: "'Hanken Grotesk',sans-serif" }}>
        {tour.mapRoute ? tour.routeFlow : tour.region}
      </p>
    </div>
  )
}
