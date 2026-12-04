import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getActivityBySlug } from '@/data/activities'
import { SITE_URL } from '@/lib/site'
import { KIDS_GROUP, PRIVATE_PRICES, SERVICES, CURRENCY } from '@/data/winter'
import ActivityPageTemplate from '@/components/ActivityPageTemplate'
import WinterLessons from '@/components/winter/WinterLessons'
import WinterInfo, { WinterFinalCta, WinterInstructors, WINTER_FAQ } from '@/components/winter/WinterInfo'

const activity = getActivityBySlug('winter')

const title = activity?.metaTitle ?? 'Ski & Snowboard Lessons in Gudauri'
const fullTitle = `${title} | Adventure Experts Georgia`
const description = activity?.metaDescription
const path = '/en/tours/winter'
const url = `${SITE_URL}${path}`
// Absolute production URL, so share previews never resolve to localhost.
const shareImage = { url: `${SITE_URL}${activity?.heroImage ?? ''}`, alt: 'Skier in the snow-covered mountains of Gudauri, Georgia' }

export const metadata: Metadata = {
  title,
  description,
  // Only English exists today — add hreflang entries when localized pages ship.
  alternates: { canonical: url, languages: { en: url, 'x-default': url } },
  openGraph: {
    type: 'website',
    siteName: 'Adventure Experts Georgia',
    title: fullTitle,
    description,
    url,
    images: [shareImage],
  },
  twitter: { card: 'summary_large_image', title: fullTitle, description, images: [shareImage] },
}

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/en` },
    { '@type': 'ListItem', position: 2, name: 'Tours', item: `${SITE_URL}/en/tours` },
    { '@type': 'ListItem', position: 3, name: 'Ski & Snowboard Lessons in Gudauri', item: url },
  ],
}

// Offers use the real configured "from" prices; no ratings or availability claims.
const serviceLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Ski & Snowboard Lessons in Gudauri',
  serviceType: 'Ski and snowboard instruction',
  description,
  url,
  areaServed: { '@type': 'Place', name: 'Gudauri, Georgia' },
  provider: { '@type': 'Organization', name: 'Adventure Experts Georgia', url: SITE_URL },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Winter lessons',
    itemListElement: SERVICES.map(s => ({
      '@type': 'Offer',
      name: s.name,
      description: s.description,
      url: `${url}#act-lessons`,
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: s.id === 'kids-group' ? KIDS_GROUP.prices[3] : PRIVATE_PRICES['2h'][0],
        priceCurrency: CURRENCY,
        ...(s.id === 'kids-group' ? { description: 'Per child, complete course' } : { description: 'Per lesson, whole group' }),
      },
    })),
  },
}

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: WINTER_FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}

export default function WinterPage() {
  if (!activity) notFound()
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <ActivityPageTemplate
        activity={activity}
        tours={[]}
        toursSection={<WinterLessons beforeBooking={<WinterInstructors />} />}
        afterTours={<WinterInfo />}
        bottomSection={<WinterFinalCta />}
      />
    </>
  )
}
