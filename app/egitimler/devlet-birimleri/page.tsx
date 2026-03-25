import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { PageHeader } from '@/components/sections/page-header'
import { ServiceList } from '@/components/sections/service-list'
import { CTASection } from '@/components/sections/cta-section'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Devlet Birimleri Taktiksel Eğitimleri | Erkan Demirel',
  description: 'Suçlu iletişimi, rehine müzakere teknikleri, profil analizi ve mikro ifadeler eğitimleri.',
}

const services = [
  {
    title: 'Suçlu İletişimi',
    items: [],
  },
  {
    title: 'Rehine Müzakere Teknikleri',
    items: [],
  },
  {
    title: 'Profil Analistliği Uzmanlık Eğitimleri',
    items: [],
  },
  {
    title: 'Mikro İfadeler ve Uzaktan Okuma',
    items: [],
  },
]

export default function DevletBirimleriPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHeader
          title="Devlet Birimleri Taktiksel Eğitimleri"
          subtitle="Güvenlik birimleri ve devlet kurumları için özel olarak tasarlanmış taktiksel eğitim programları."
          breadcrumbs={[
            { label: 'Eğitimler', href: '/egitimler' },
            { label: 'Devlet Birimleri Taktiksel' },
          ]}
        />
        <ServiceList services={services} columns={2} />
        <CTASection />
      </main>
      <SiteFooter />
    </>
  )
}
