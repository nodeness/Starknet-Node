import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { PageHeader } from '@/components/sections/page-header'
import { ServiceList } from '@/components/sections/service-list'
import { CTASection } from '@/components/sections/cta-section'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Deneyimleyerek Öğrenme Programları | Erkan Demirel',
  description: 'Outdoor ve indoor aktivitelerle deneyimsel öğrenme programları. Satış, liderlik, motivasyon ve iletişim gelişimi.',
}

const services = [
  {
    title: 'Satış Programları',
    items: [],
  },
  {
    title: 'Liderlik Programları',
    items: [],
  },
  {
    title: 'Motivasyon Programları',
    items: [],
  },
  {
    title: 'İletişim Gelişim Programları',
    items: [],
  },
]

export default function DeneyimselPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHeader
          title="Deneyimleyerek Öğrenme Programları"
          subtitle="Outdoor ve indoor aktivitelerle deneyimsel öğrenme. Yaparak ve yaşayarak kalıcı öğrenme deneyimi."
          breadcrumbs={[
            { label: 'Eğitimler', href: '/egitimler' },
            { label: 'Deneyimsel Öğrenme' },
          ]}
        />
        <ServiceList services={services} columns={2} />
        <CTASection />
      </main>
      <SiteFooter />
    </>
  )
}
