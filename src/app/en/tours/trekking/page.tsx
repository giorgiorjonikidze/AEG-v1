import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getActivityBySlug } from '@/data/activities'
import { TOURS } from '@/data/tours'
import { SITE_URL } from '@/lib/site'
import ActivityPageTemplate from '@/components/ActivityPageTemplate'
import DepartureCalendar from '@/components/DepartureCalendar'

const activity = getActivityBySlug('trekking')

const title = activity?.metaTitle ?? 'Trekking & Hiking Tours in Georgia'
const description = activity?.metaDescription
const path = '/en/tours/trekking'
// Absolute production URL, so share previews never resolve to localhost.
const shareImage = { url: `${SITE_URL}${activity?.heroImage ?? ''}`, alt: 'Trekking in the mountains of Georgia' }

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}${path}` },
  openGraph: {
    type: 'website',
    siteName: 'Adventure Experts Georgia',
    title,
    description,
    url: `${SITE_URL}${path}`,
    images: [shareImage],
  },
  twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
}

export default function TrekkingPage() {
  if (!activity) notFound()
  const tours = TOURS.filter(t => t.category === activity.categoryTag)
  return (
    <ActivityPageTemplate
      activity={activity}
      tours={tours}
      afterTours={
        <DepartureCalendar
          tours={tours}
          eyebrow="Plan your adventure"
          heading="Upcoming Trek Departures"
          subtitle="Explore our scheduled small-group treks and find the dates that work for you."
          allLabel="All Group Treks"
          noun="trek"
          cta={{
            heading: 'Prefer your own dates?',
            text: 'Our trekking routes can also be arranged as private adventures, depending on availability and logistics.',
            label: 'Plan a Private Trek',
            href: '/en/contact',
          }}
        />
      }
    />
  )
}
