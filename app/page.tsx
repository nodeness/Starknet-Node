import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { HeroSection } from '@/components/sections/hero-section'
import { ServicesSection } from '@/components/sections/services-section'
import { StatsSection } from '@/components/sections/stats-section'
import { GallerySection } from '@/components/sections/gallery-section'
import { ArticlesSection } from '@/components/sections/articles-section'
import { CTASection } from '@/components/sections/cta-section'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ServicesSection />
        <GallerySection />
        <StatsSection />
        <ArticlesSection />
        <CTASection />
      </main>
      <SiteFooter />
    </>
  )
}
