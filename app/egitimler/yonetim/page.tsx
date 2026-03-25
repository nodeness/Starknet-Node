import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { PageHeader } from '@/components/sections/page-header'
import { ServiceList } from '@/components/sections/service-list'
import { CTASection } from '@/components/sections/cta-section'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Yönetim Eğitimleri | Erkan Demirel',
  description: 'Liderlik okulu, satış yönetimi, etkin liderlik ve yöneticilik, koçluk ve mentorluk becerileri geliştirme programları.',
}

const services = [
  {
    title: 'Liderlik Okulu Programı',
    items: [
      { title: 'LO1 – Kendini Keşfet' },
      { title: 'LO2 – Takımını Yönet' },
      { title: 'LO3 – Değişimi Yönet' },
    ],
  },
  {
    title: 'Satış Yönetimi',
    items: [
      { title: 'Satış Yönetimi' },
      { title: 'Saha Satış Yönetimi' },
      { title: 'Kanal Bayi Yönetimi' },
    ],
  },
  {
    title: 'Etkin Liderlik ve Yöneticilik',
    items: [],
  },
  {
    title: 'Koçluk ve Mentorlük Becerilerini Geliştirme',
    items: [
      { title: 'Koçluk Eğitimleri' },
      { title: 'Mentorluk Eğitimleri' },
    ],
  },
  {
    title: 'Profile Göre Yönetim',
    items: [],
  },
  {
    title: 'Hedeflerle Yönetim',
    items: [],
  },
  {
    title: 'Değerlerle Yönetim',
    items: [],
  },
  {
    title: 'Yönetici Yönetimi',
    items: [],
  },
]

export default function YonetimEgitimPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHeader
          title="Yönetim Eğitimleri"
          subtitle="Liderlik, yöneticilik ve koçluk becerilerini geliştiren kapsamlı programlar. Takımınızı başarıya taşıyın."
          breadcrumbs={[
            { label: 'Eğitimler', href: '/egitimler' },
            { label: 'Yönetim Eğitimleri' },
          ]}
        />
        <ServiceList services={services} columns={2} />
        <CTASection />
      </main>
      <SiteFooter />
    </>
  )
}
