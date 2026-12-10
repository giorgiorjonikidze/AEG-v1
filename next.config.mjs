/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // The agreement PDF reads the Georgian font files at runtime.
    outputFileTracingIncludes: {
      '/api/agreement': ['./src/fonts/**/*'],
    },
  },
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
      // Ski lessons page moved to a descriptive URL (2026-12-09). Explicit 301.
      { source: '/en/tours/winter', destination: '/en/tours/gudauri-ski-snowboard-lessons', statusCode: 301 },
      { source: '/en/tours/winter/terms', destination: '/en/tours/gudauri-ski-snowboard-lessons/terms', statusCode: 301 },
    ]
  },
}

export default nextConfig
