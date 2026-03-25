import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { AboutHero } from './about-hero'
import { ProjectsSection } from './projects-section'
import { ClientsSection } from './clients-section'
import { CTASection } from '@/components/sections/cta-section'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Erkan Demirel Kimdir? | Eğitim & Danışmanlık',
  description: 'Uzman Eğitmen, Danışman, Müşteri Deneyimi Uzmanı. 1973 yılında Bartın\'da doğdu. Anadolu Üniversitesi İşletme Bölümü\'nün ardından, Bahçeşehir Üniversitesi MBA.',
}

export default function HakkimdaPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <AboutHero />
        <ProjectsSection />
        <ClientsSection />
        <CTASection />
      </main>
      <SiteFooter />
    </>
  )
}
