import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { PageHeader } from '@/components/sections/page-header'
import { ServiceList } from '@/components/sections/service-list'
import { CTASection } from '@/components/sections/cta-section'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Eğitimci Eğitimleri | Erkan Demirel',
  description: 'Sunum teknikleri, eğitim tasarımı, drama ve hikayeleştirme becerileri ile profesyonel eğitimci yetiştirme programları.',
}

const services = [
  {
    title: 'Eğitimcinin Akademisi',
    items: [
      { title: 'Eğitimcinin Sunum Teknikleri' },
      { title: 'Deneyimli Eğitimcinin Eğitimi – Majeutic Model' },
      { title: 'Eğitim Tasarımcılığı – Tasarımcı Düşünme' },
      { title: 'Drama ve Hikayeleştirme' },
    ],
  },
  {
    title: 'Eğitimcinin Eğitimi',
    items: [],
  },
  {
    title: 'Eğitimcinin Sunum Teknikleri',
    items: [],
  },
  {
    title: 'İş Başı Eğitimcilik',
    items: [],
  },
  {
    title: 'Yetişkin Nasıl Eğitilir – Androgoji',
    items: [],
  },
  {
    title: 'PPT Sunum Hazırlama Eğitimi',
    items: [],
  },
  {
    title: 'Yeni Eğitim Hazırlama Teknikleri',
    items: [],
  },
  {
    title: 'Eğitimde Oyunlaştırma ve Hikayeleştirme',
    items: [],
  },
  {
    title: 'Online Eğitimcilik Eğitimi',
    items: [],
  },
]

export default function EgitimciPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHeader
          title="Eğitimci Eğitimleri"
          subtitle="Profesyonel eğitimci olmak için gereken tüm beceriler. Sunum tekniklerinden eğitim tasarımına kapsamlı programlar."
          breadcrumbs={[
            { label: 'Eğitimler', href: '/egitimler' },
            { label: 'Eğitimci Eğitimleri' },
          ]}
        />
        <ServiceList services={services} columns={2} />
        <CTASection />
      </main>
      <SiteFooter />
    </>
  )
}
