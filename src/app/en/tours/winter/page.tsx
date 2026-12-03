import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getActivityBySlug } from '@/data/activities'
import { SITE_URL } from '@/lib/site'
import ActivityPageTemplate from '@/components/ActivityPageTemplate'
import WinterLessons from '@/components/winter/WinterLessons'
import WinterInfo from '@/components/winter/WinterInfo'

const activity = getActivityBySlug('winter')

const title = activity?.metaTitle ?? 'Ski & Snowboard Lessons in Gudauri'
const description = activity?.metaDescription
const path = '/en/tours/winter'
// Absolute production URL, so share previews never resolve to localhost.
const shareImage = { url: `${SITE_URL}${activity?.heroImage ?? ''}`, alt: 'Skiing in Gudauri, Georgia' }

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

export default function WinterPage() {
  if (!activity) notFound()
  return (
    <ActivityPageTemplate
      activity={activity}
      tours={[]}
      toursSection={<WinterLessons />}
      afterTours={<WinterInfo />}
    />
  )
}
