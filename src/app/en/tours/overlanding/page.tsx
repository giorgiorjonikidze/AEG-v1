import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getActivityBySlug } from '@/data/activities'
import { TOURS } from '@/data/tours'
import { SITE_URL } from '@/lib/site'
import ActivityPageTemplate from '@/components/ActivityPageTemplate'
import DepartureCalendar from '@/components/DepartureCalendar'

const activity = getActivityBySlug('overlanding')

const title = activity?.metaTitle ?? 'Overlanding Tours in Georgia'
const description = activity?.metaDescription
const path = '/en/tours/overlanding'
// Absolute production URL, so share previews never resolve to localhost.
const shareImage = { url: `${SITE_URL}${activity?.heroImage ?? ''}`, alt: 'A self-drive 4x4 expedition in the mountains of Georgia' }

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

export default function OverlandingPage() {
  if (!activity) notFound()
  const tours = TOURS.filter(t => t.category === activity.categoryTag)
  return (
    <ActivityPageTemplate
      activity={activity}
      tours={tours}
      hideViewAll
      afterTours={
        <DepartureCalendar
          tours={tours}
          eyebrow="Plan your adventure"
          heading="Upcoming Expedition Departures"
          subtitle="Explore our scheduled group expeditions and find the dates that work for you."
          allLabel="All Group Expeditions"
          noun="expedition"
          shortNames={{
            'west-georgia-overland': 'West Georgia',
            'east-georgia-overland': 'East Georgia',
            'overland-guria-adjara': 'Guria & Adjara',
            'vashlovani-overland-expedition': 'Vashlovani',
          }}
          cta={{
            heading: 'Prefer your own dates?',
            text: 'Our overland routes can also be arranged as private expeditions, depending on availability and logistics.',
            label: 'Plan a Private Expedition',
            href: '/en/contact',
          }}
        />
      }
    />
  )
}
