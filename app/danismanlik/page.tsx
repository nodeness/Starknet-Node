import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { PageHeader } from '@/components/sections/page-header'
import { ConsultingDiagram } from './consulting-diagram'
import { ServiceList } from '@/components/sections/service-list'
import { CTASection } from '@/components/sections/cta-section'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Danışmanlık Hizmetleri | Erkan Demirel',
  description: 'Satış, kurumsallaşma ve müşteri deneyimi yönetimi konularında stratejik danışmanlık hizmetleri.',
}

const services = [
  {
    title: 'Satış',
    items: [
      { title: 'Satış Yönetimi' },
      { title: 'Saha Satış Yönetimi' },
      { title: 'Bayi Yönetim Sistemi' },
      { title: 'EL Sistem Kurulumu ve Sürdürülebilirlik' },
    ],
  },
  {
    title: 'Kurumsallaşma',
    items: [
      { title: 'Aile Şirketlerinin Kurumsallaşması' },
    ],
  },
  {
    title: 'Müşteri Deneyimi Yönetimi',
    items: [
      { title: 'Dokunma Noktalarının Belirlenmesi' },
      { title: 'Aksiyonların Belirlenmesi' },
      { title: 'Eğitimler' },
      { title: 'Müşteri Deneyimi Nasıl Yönetilir' },
      { title: 'Cüzdan Payımızı Arttırmak' },
      { title: 'Müşteri Analizi' },
      { title: 'Deneyim İletişimi' },
      { title: 'Zor Müşterileri Tavsiye Eden Seviyeye Çıkarmak' },
      { title: 'Tavsiye Edilmek' },
      { title: 'Sürekliliğin Oluşturulması' },
    ],
  },
]

export default function DanismanlikPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHeader
          title="Danışmanlık Hizmetleri"
          subtitle="Satış, kurumsallaşma ve müşteri deneyimi yönetimi konularında kurumunuza özel stratejik danışmanlık çözümleri."
          breadcrumbs={[{ label: 'Danışmanlık Hizmetleri' }]}
        />
        <ConsultingDiagram />
        <ServiceList services={services} columns={3} />
        <CTASection />
      </main>
      <SiteFooter />
    </>
  )
}
