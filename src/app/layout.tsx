import type { Metadata } from 'next'
import { cormorant, dmSans, hanken, spectral } from './fonts'
import './globals.css'
import CookieConsent from '@/components/CookieConsent'
import Analytics from '@/components/Analytics'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Adventure Experts Georgia — Guided Tours in the Caucasus',
    template: '%s | Adventure Experts Georgia',
  },
  description:
    'Private adventure tours and day trips across Georgia, led by certified local guides. Trekking, caving, canyoning, overlanding and more.',
  openGraph: {
    type: 'website',
    siteName: 'Adventure Experts Georgia',
    title: 'Adventure Experts Georgia — Guided Tours in the Caucasus',
    description:
      'Private adventure tours and day trips across Georgia, led by certified local guides.',
    images: ['/images/logo/og-image.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${dmSans.variable} ${hanken.variable} ${spectral.variable}`}
      >
        {children}
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  )
}
