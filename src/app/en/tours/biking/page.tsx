import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getActivityBySlug } from '@/data/activities'
import { TOURS } from '@/data/tours'
import { SITE_URL } from '@/lib/site'
import ActivityPageTemplate from '@/components/ActivityPageTemplate'
import DepartureCalendar from '@/components/DepartureCalendar'

const activity = getActivityBySlug('biking')

const title = activity?.metaTitle ?? 'Mountain Biking Tours in Georgia'
const description = activity?.metaDescription
const path = '/en/tours/biking'
// Absolute production URL, so share previews never resolve to localhost.
const shareImage = { url: `${SITE_URL}${activity?.heroImage ?? ''}`, alt: 'Mountain biking in Georgia' }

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

export default function BikingPage() {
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
          heading="Upcoming Ride Departures"
          subtitle="Explore our scheduled small-group rides and find the dates that work for you."
          allLabel="All Group Rides"
          shortNames={{
            'enduro-mtb-tusheti': 'Enduro MTB Tusheti',
            'cycling-expedition-tusheti': 'Cycling Tusheti',
            'trans-georgia-tbilisi-batumi': 'Trans-Georgia Traverse',
          }}
          noun="ride"
          cta={{
            heading: 'Prefer your own dates?',
            text: 'Our biking routes can also be arranged as private adventures, depending on availability and logistics.',
            label: 'Plan a Private Ride',
            href: '/en/contact',
          }}
        />
      }
    />
  )
}
