import { Hero } from '@/components/sections/Hero'
import { FeaturedCollections } from '@/components/sections/FeaturedCollections'
import { InteractiveEarth } from '@/components/sections/InteractiveEarth'
import { RockCategories } from '@/components/sections/RockCategories'
import { Statistics } from '@/components/sections/Statistics'
import { Testimonials } from '@/components/sections/Testimonials'
import { Newsletter } from '@/components/sections/Newsletter'
import { PageTransition } from '@/components/layout/PageTransition'

export default function Home() {
  return (
    <PageTransition>
      <main>
        <Hero />
        <FeaturedCollections />
        <InteractiveEarth />
        <RockCategories />
        <Statistics />
        <Testimonials />
        <Newsletter />
      </main>
    </PageTransition>
  )
}
