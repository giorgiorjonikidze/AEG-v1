import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getActivityBySlug } from '@/data/activities'
import { SITE_URL } from '@/lib/site'
import { BEGINNER_GROUP, DURATIONS, INSTRUCTORS, KIDS_GROUP, KIDS_PRIVATE, PRIVATE_PRICES, PRIVATE_RULES, CURRENCY, WINTER_PATH, type DurationId } from '@/data/winter'
import ActivityPageTemplate from '@/components/ActivityPageTemplate'
import WinterLessons from '@/components/winter/WinterLessons'
import WinterInfo, { WinterFinalCta, WinterInstructors, WINTER_FAQ } from '@/components/winter/WinterInfo'

const activity = getActivityBySlug('winter')

const title = activity?.metaTitle ?? 'Gudauri Ski & Snowboard Lessons'
const fullTitle = `${title} | Adventure Experts Georgia`
const description = activity?.metaDescription
const url = `${SITE_URL}${WINTER_PATH}`
// Absolute production URL, so share previews never resolve to localhost.
const shareImage = { url: `${SITE_URL}${activity?.heroImage ?? ''}`, alt: 'Ski and snowboard lessons in Gudauri, Georgia' }

export const metadata: Metadata = {
  title,
  description,
  // Only English exists today — add hreflang entries when localized pages ship.
  alternates: { canonical: url, languages: { en: url, 'x-default': url } },
  openGraph: {
    type: 'website',
    siteName: 'Adventure Experts Georgia',
    locale: 'en_US',
    title: fullTitle,
    description,
    url,
    images: [shareImage],
  },
  twitter: { card: 'summary_large_image', title: fullTitle, description, images: [shareImage] },
}

// ── Structured data: one connected graph, built only from verified config. ──
const ORG_ID = `${SITE_URL}/#organization` // defined site-wide in src/app/en/layout.tsx
const SERVICE_ID = `${url}#service`
const PAGE_ID = `${url}#webpage`
const GUDAURI = {
  '@type': 'Place',
  name: 'Gudauri Ski Resort',
  address: { '@type': 'PostalAddress', addressLocality: 'Gudauri', addressRegion: 'Mtskheta-Mtianeti', addressCountry: 'GE' },
}

const durationLabel = (d: DurationId) => DURATIONS[d].label.toLowerCase()
const offers = [
  {
    '@type': 'Offer',
    name: `First-timer group ski lesson, ${BEGINNER_GROUP.hours} hours (${BEGINNER_GROUP.time})`,
    url: `${url}#act-lessons`,
    price: BEGINNER_GROUP.pricePerPerson,
    priceCurrency: CURRENCY,
    priceSpecification: { '@type': 'UnitPriceSpecification', price: BEGINNER_GROUP.pricePerPerson, priceCurrency: CURRENCY, referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitText: 'person' } },
  },
  // Private lessons: one Offer per length, priced for the whole group (1 person = lowest price).
  ...(Object.keys(PRIVATE_PRICES) as DurationId[]).map(d => ({
    '@type': 'Offer',
    name: `Private ski or snowboard lesson, ${durationLabel(d)}`,
    url: `${url}#act-lessons`,
    priceCurrency: CURRENCY,
    priceSpecification: {
      '@type': 'PriceSpecification',
      minPrice: PRIVATE_PRICES[d][0],
      maxPrice: PRIVATE_PRICES[d][PRIVATE_PRICES[d].length - 1],
      priceCurrency: CURRENCY,
      description: `Price for the whole private group of 1–${PRIVATE_RULES.ski.maxPeople} people (snowboard up to ${PRIVATE_RULES.snowboard.maxPeople}).`,
    },
  })),
  {
    '@type': 'Offer',
    name: `Kids Ski Group course (ages ${KIDS_GROUP.minAge}–${KIDS_GROUP.maxAge})`,
    url: `${url}#act-lessons`,
    priceCurrency: CURRENCY,
    priceSpecification: {
      '@type': 'PriceSpecification',
      minPrice: Math.min(...Object.values(KIDS_GROUP.prices)),
      maxPrice: Math.max(...Object.values(KIDS_GROUP.prices)),
      priceCurrency: CURRENCY,
      description: `Per child for the complete course, ${KIDS_GROUP.mornings[0]}–${KIDS_GROUP.mornings[KIDS_GROUP.mornings.length - 1]} mornings, ${KIDS_GROUP.time}.`,
    },
  },
]

const graphLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': PAGE_ID,
      url,
      name: fullTitle,
      description,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': SERVICE_ID },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      primaryImageOfPage: { '@type': 'ImageObject', url: shareImage.url },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/en` },
        { '@type': 'ListItem', position: 2, name: 'Tours', item: `${SITE_URL}/en/tours` },
        { '@type': 'ListItem', position: 3, name: 'Ski & Snowboard Lessons in Gudauri', item: url },
      ],
    },
    {
      '@type': 'Service',
      '@id': SERVICE_ID,
      name: 'Ski & Snowboard Lessons in Gudauri',
      serviceType: 'Ski and snowboard instruction',
      description,
      url,
      image: shareImage.url,
      provider: { '@id': ORG_ID },
      areaServed: GUDAURI,
      audience: { '@type': 'PeopleAudience', suggestedMinAge: KIDS_PRIVATE.disciplines.ski.minAge },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Ski & snowboard lessons',
        itemListElement: offers,
      },
    },
    // Instructors: only the verified facts shown on the page (first name, discipline, languages).
    ...INSTRUCTORS.map(p => ({
      '@type': 'Person',
      '@id': `${url}#instructor-${p.id}`,
      name: p.name,
      jobTitle: p.disciplines.length > 1 ? 'Ski & snowboard instructor' : 'Ski instructor',
      image: `${SITE_URL}${p.photo}`,
      knowsLanguage: p.languages,
      worksFor: { '@id': ORG_ID },
    })),
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: WINTER_FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
}

export default function WinterPage() {
  if (!activity) notFound()
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graphLd) }} />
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
