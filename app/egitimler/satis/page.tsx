import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { PageHeader } from '@/components/sections/page-header'
import { ServiceList } from '@/components/sections/service-list'
import { CTASection } from '@/components/sections/cta-section'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Satış Eğitimleri | Erkan Demirel',
  description: 'Satış teknikleri, stratejik satış, perakende satış ve müzakere becerileri eğitimleri.',
}

const services = [
  {
    title: 'Satış Teknikleri',
    items: [
      { title: 'Temel Seviye' },
      { title: 'İleri Seviye' },
      { title: 'Profile Göre Satış' },
      { title: 'Satışta İlişki Yönetimi' },
      { title: 'Satışçı Olmayanlar İçin Satış' },
    ],
  },
  {
    title: 'Stratejik Satış',
    items: [
      { title: 'Müşteri Odaklı Satış' },
      { title: 'Kilit Müşteri Yönetimi' },
    ],
  },
  {
    title: 'Perakende Satış',
    items: [
      { title: 'Mağazadan Satış' },
      { title: 'Bankodan Satış Becerileri' },
    ],
  },
  {
    title: 'Satış Müzakeresi',
    items: [
      { title: 'Pazarlık' },
      { title: 'Toplantı Yönetimi' },
      { title: 'Satış Sunum Teknikleri' },
    ],
  },
  {
    title: 'Network Oluşturmak',
    items: [
      { title: 'Portföy Yönetimi' },
    ],
  },
  {
    title: 'Sektörel',
    items: [
      { title: 'Operasyonel Kiralama Satış' },
      { title: 'Otomotiv SSH İçin Ekstra İşçilik Parça, Aksesuar Satış Eğitimi' },
      { title: 'El Satış' },
    ],
  },
  {
    title: '45 Çeşit Satış Kapatma Tekniği Workshop',
    items: [],
  },
]

export default function SatisEgitimPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHeader
          title="Satış Eğitimleri"
          subtitle="Satış ekibinizin performansını artıracak kapsamlı eğitim programları. Temel tekniklerden ileri düzey stratejilere kadar."
          breadcrumbs={[
            { label: 'Eğitimler', href: '/egitimler' },
            { label: 'Satış Eğitimleri' },
          ]}
        />
        <ServiceList services={services} columns={2} />
        <CTASection />
      </main>
      <SiteFooter />
    </>
  )
}
