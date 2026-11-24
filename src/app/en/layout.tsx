import Navbar from '@/components/Navbar'
import { SITE_URL } from '@/lib/site'

// Site-wide Organization + WebSite structured data (brand knowledge panel, logo).
const orgLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Adventure Experts Georgia',
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo/logo-full.png`,
      description: 'Private adventure tours and day trips across Georgia, led by certified local guides.',
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Adventure Experts Georgia',
      url: SITE_URL,
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
}

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      <Navbar />
      <main>{children}</main>
    </>
  )
}
