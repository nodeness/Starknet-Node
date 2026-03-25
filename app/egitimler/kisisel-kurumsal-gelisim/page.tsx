import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { PageHeader } from '@/components/sections/page-header'
import { ServiceList } from '@/components/sections/service-list'
import { CTASection } from '@/components/sections/cta-section'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Kişisel ve Kurumsal Gelişim Eğitimleri | Erkan Demirel',
  description: 'Zaman yönetimi, iletişim, stres yönetimi, problem çözme ve kişisel kalite konularında kapsamlı eğitim programları.',
}

const services = [
  {
    title: 'Zaman Yönetimi',
    items: [],
  },
  {
    title: 'İletişim',
    items: [
      { title: 'Sözlü İletişim' },
      { title: 'Etkin e-mail Eğitimi' },
      { title: 'Davranışsal İletişim Eğitimi' },
    ],
  },
  {
    title: 'Stres Yönetimi',
    items: [],
  },
  {
    title: 'Kişisel Kalite',
    items: [],
  },
  {
    title: 'Problem Çözme ve Karar Verme',
    items: [],
  },
  {
    title: 'Tasarım Odaklı Düşünme',
    items: [],
  },
  {
    title: 'Kurumsal İletişim',
    items: [],
  },
  {
    title: 'Şikayet Yönetimi',
    items: [],
  },
  {
    title: 'Müşteri Odaklılık Kültürü Oluşturmak',
    items: [],
  },
  {
    title: 'Takım Kültürü Oluşturmak',
    items: [],
  },
  {
    title: 'Etkin Toplantı Yönetimi',
    items: [],
  },
  {
    title: 'Zor İnsanlarla Başa Çıkma Sanatı',
    items: [],
  },
  {
    title: 'Müzakere (Satış – Satınalma)',
    items: [],
  },
  {
    title: 'Çatışma Yönetimi',
    items: [],
  },
]

export default function KisiselKurumsalPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHeader
          title="Kişisel ve Kurumsal Gelişim Eğitimleri"
          subtitle="Bireysel ve kurumsal performansı artıran kapsamlı gelişim programları. Potansiyelinizi açığa çıkarın."
          breadcrumbs={[
            { label: 'Eğitimler', href: '/egitimler' },
            { label: 'Kişisel ve Kurumsal Gelişim' },
          ]}
        />
        <ServiceList services={services} columns={3} />
        <CTASection />
      </main>
      <SiteFooter />
    </>
  )
}
