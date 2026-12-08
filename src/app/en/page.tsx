import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import LocalTeamSection from '@/components/LocalTeamSection'
import ActivitiesSection from '@/components/ActivitiesSection'
import FeaturedAdventures from '@/components/FeaturedAdventures'
import DayToursSection from '@/components/DayToursSection'
import WhyChooseUs from '@/components/WhyChooseUs'
import RegionMap from '@/components/RegionMap'
import Reviews from '@/components/Reviews'
import TailorMadeCTA from '@/components/TailorMadeCTA'
import Footer from '@/components/Footer'
import WinterSeasonBanner from '@/components/winter/WinterSeasonBanner'
import { winterPhase } from '@/lib/winter-booking'

// Title/description come from the root layout; only the canonical is set here.
export const metadata: Metadata = {
  alternates: { canonical: '/en' },
}

export default function HomePage() {
  const phase = winterPhase()
  return (
    <>
      <Hero />
      <WinterSeasonBanner phase={phase} />
      <LocalTeamSection />
      <ActivitiesSection winterFirst={phase !== null} />
      <FeaturedAdventures />
      <DayToursSection />
      <WhyChooseUs />
      <RegionMap />
      <Reviews />
      <TailorMadeCTA />
      <Footer />
    </>
  )
}
