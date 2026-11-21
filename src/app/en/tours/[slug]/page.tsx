import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTourBySlug, TOURS } from '@/data/tours'
import Footer from '@/components/Footer'
import TailorMadeCTA from '@/components/TailorMadeCTA'
import TourHero from '@/components/tour/TourHero'
import TourJumpNav from '@/components/tour/TourJumpNav'
import TourOverview from '@/components/tour/TourOverview'
import TourItinerary from '@/components/tour/TourItinerary'
import TourRouteMap from '@/components/tour/TourRouteMap'
import TourInclusions from '@/components/tour/TourInclusions'
import TourGallery from '@/components/tour/TourGallery'
import TourFAQ from '@/components/tour/TourFAQ'
import TourRelated from '@/components/tour/TourRelated'
import Reviews from '@/components/Reviews'
import TourMobileBar from '@/components/tour/TourMobileBar'
import TourBookingCard from '@/components/tour/TourBookingCard'
import TourBookingSection from '@/components/tour/TourBookingSection'
import DayTourItinerary from '@/components/tour/DayTourItinerary'
import DayTourBookingCard from '@/components/tour/DayTourBookingCard'
import DayTourMobileBar from '@/components/tour/DayTourMobileBar'

export async function generateStaticParams() {
  return TOURS.map(t => ({ slug: t.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const tour = getTourBySlug(params.slug)
  if (!tour) return {}
  return {
    title: tour.name,
    description: `${tour.emotionalLine} ${tour.quickFacts.duration} guided tour from ${tour.quickFacts.start}. From ${tour.currency}${tour.price.toLocaleString()} per person.`,
    openGraph: {
      title: tour.name,
      description: tour.emotionalLine,
      images: [{ url: tour.heroImage }],
    },
  }
}

export default function TourPage({ params }: { params: { slug: string } }) {
  const tour = getTourBySlug(params.slug)
  if (!tour) notFound()

  const priceStr = `${tour.currency}${tour.price.toLocaleString()}`
  const hasGroup = !tour.isDayTour && !!tour.groupDepartures?.length
  // Wide layout: itinerary keeps its width, the route map sits to its right,
  // and the itinerary + map row sets the page's max width. Scoped for now.
  const wideItinMap = tour.slug === 'east-georgia-overland'

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'TouristTrip',
            name: tour.name,
            description: tour.overview,
            touristType: tour.category,
            itinerary: { '@type': 'ItemList', numberOfItems: tour.itinerary.length },
            offers: { '@type': 'Offer', price: tour.price, priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
          }),
        }}
      />

      <main>
        <TourHero tour={tour} priceStr={priceStr} />
        <TourJumpNav />

        {wideItinMap ? (
          /* Wide layout: itinerary keeps its width (left), the route map sits sticky to its
             right, and that row sets the page's max width. Other sections stay at reading width. */
          <>
            <style dangerouslySetInnerHTML={{ __html: `
              .eg-itin-row { display: grid; grid-template-columns: minmax(0,820px) 1fr; gap: 32px; align-items: start; margin-top: 44px; }
              .eg-itin-row .tp-itinerary { margin-top: 0 !important; }
              .eg-itin-map { position: sticky; top: 96px; }
              @media (max-width: 1024px) {
                .eg-itin-row { grid-template-columns: 1fr; margin-top: 24px; }
                .eg-itin-map { position: static; margin-top: 24px; }
              }
              /* Accommodation in two columns (long list) */
              .eg-text-lg .incl-accom-cols { columns: 2; }
              @media (max-width: 560px) { .eg-text-lg .incl-accom-cols { columns: 1; } }
              /* Gallery spans full width — slightly larger tiles & breathing room */
              .eg-text-lg .gallery-grid { gap: 14px; }
              /* Reading text +2px (H1 hero title untouched; booking UI untouched) */
              .eg-text-lg #overview-text p, .eg-text-lg #itinerary p { font-size: 18px !important; }
              .eg-text-lg #faq p { font-size: 17px !important; }
              .eg-text-lg #overview-text h2,
              .eg-text-lg #details h2,
              .eg-text-lg #gallery h2,
              .eg-text-lg #faq h2 { font-size: clamp(28px,3.1vw,38px) !important; }
              .eg-text-lg #itinerary h2 { font-size: clamp(32px,5vw,46px) !important; }
              .eg-text-lg #itinerary button > span:nth-of-type(2) { font-size: clamp(19px,2.3vw,24px) !important; }
              .eg-text-lg #trip-highlights li span { font-size: 16.5px !important; }
              .eg-text-lg #details li span, .eg-text-lg #details li { font-size: 16px !important; }
              .eg-text-lg #faq [aria-expanded] { font-size: 17px !important; }
            ` }} />
            <div className="eg-text-lg" style={{ maxWidth: 1400, margin: '0 auto', padding: '0 28px' }}>
              <TourOverview tour={tour} />
              <div className="eg-itin-row">
                <TourItinerary tour={tour} showMap={false} />
                <TourRouteMap tour={tour} height={620} className="eg-itin-map" />
              </div>
              <TourGallery tour={tour} />
              <div style={{ maxWidth: 820, margin: '0 auto' }}>
                <TourInclusions tour={tour} />
              </div>
            </div>
            <div style={{ maxWidth: 1400, margin: '0 auto', padding: '36px 28px 8px' }}>
              <TourBookingSection tour={tour} priceStr={priceStr} />
            </div>
            <div className="eg-text-lg" style={{ maxWidth: 1400, margin: '0 auto', padding: '0 28px' }}>
              <div style={{ maxWidth: 820, margin: '0 auto' }}>
                <TourFAQ tour={tour} />
                <Reviews rows tourSlug={tour.slug} />
              </div>
            </div>
          </>
        ) : hasGroup ? (
          /* Group-departure tours: single column + wide booking section above FAQ (no sidebar) */
          <>
            <div style={{ maxWidth: 820, margin: '0 auto', padding: '0 28px' }}>
              <TourOverview tour={tour} />
              <TourItinerary tour={tour} />
              <TourInclusions tour={tour} />
              <TourGallery tour={tour} />
            </div>
            <div style={{ maxWidth: 1080, margin: '0 auto', padding: '36px 28px 8px' }}>
              <TourBookingSection tour={tour} priceStr={priceStr} />
            </div>
            <div style={{ maxWidth: 820, margin: '0 auto', padding: '0 28px' }}>
              <TourFAQ tour={tour} />
              <Reviews rows tourSlug={tour.slug} />
            </div>
          </>
        ) : (
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 28px', display: 'grid', gridTemplateColumns: '1fr 384px', gap: 56, alignItems: 'start' }}
            className="tour-layout">
            <style dangerouslySetInnerHTML={{ __html: `
              .tour-layout > * { min-width: 0; }
              @media (max-width: 1024px) {
                .tour-layout { grid-template-columns: 1fr !important; }
                .tour-sidebar { display: none !important; }
              }
            ` }} />

            {/* Main content column */}
            <div>
              <TourOverview tour={tour} />
              {tour.isDayTour
                ? <DayTourItinerary tour={tour} />
                : <TourItinerary tour={tour} />
              }
              <TourInclusions tour={tour} />
              <TourGallery tour={tour} />
              <TourFAQ tour={tour} />
              <Reviews rows tourSlug={tour.slug} />
            </div>

            {/* Sticky sidebar — desktop only */}
            <div className="tour-sidebar" style={{ position: 'sticky', top: 100, paddingTop: 40 }}>
              {tour.isDayTour
                ? <DayTourBookingCard tour={tour} />
                : <TourBookingCard tour={tour} priceStr={priceStr} />
              }
            </div>
          </div>
        )}

        <TourRelated tour={tour} />
        <TailorMadeCTA />
      </main>

      <Footer />
      {tour.isDayTour
        ? <DayTourMobileBar tour={tour} />
        : <TourMobileBar tour={tour} priceStr={priceStr} />
      }
    </>
  )
}
