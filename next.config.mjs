/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      // Root → default locale. A config-level redirect is emitted by the edge
      // as a clean 308 with a Location header (crawler-safe), unlike a runtime
      // redirect() in a Server Component, which Vercel can cache without one.
      { source: '/', destination: '/en', permanent: true },
      // Tour renamed: 'Discover Georgia as a Local' → 'West Georgia Overland' (slug changed).
      { source: '/en/tours/discover-georgia-as-a-local', destination: '/en/tours/west-georgia-overland', permanent: true },
      { source: '/en/tours/tusheti-khevsureti-trek', destination: '/en/tours/tusheti-to-kazbegi-trek', permanent: true },
    ]
  },
}

export default nextConfig
