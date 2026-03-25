import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { PageHeader } from '@/components/sections/page-header'
import { ServiceList } from '@/components/sections/service-list'
import { CTASection } from '@/components/sections/cta-section'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Konuşma & Konferans Konuları | Erkan Demirel',
  description: 'Satış, insan sermayesi ve müşteri deneyimi konularında ilham verici konuşmalar ve konferanslar.',
}

const services = [
  {
    title: 'Satış',
    items: [
      { title: 'Kilit Müşteri Yönetimi' },
      { title: 'Satışta İlişki Yönetimi' },
      { title: 'Satış Artık Satış Değil' },
      { title: 'Tesadüfen mi Satış Yapıyoruz' },
      { title: 'Kişiselleştirilmiş Satış' },
    ],
  },
  {
    title: 'İnsan Sermayesi',
    items: [
      { title: 'Beynimizin Kullanma Klavuzunu Okuduk mu?' },
      { title: 'Beden Dili, Mimik ve Mikroifadeler' },
      { title: 'Liderlik ve Yöneticilik' },
    ],
  },
  {
    title: 'Müşteri Deneyimi Yönetimi',
    items: [
      { title: 'Deneyimde İletişim' },
      { title: 'Müşteri Odağı' },
      { title: 'Kişiselleştirilmiş Hizmet' },
      { title: 'Bugünün Müşterisi' },
    ],
  },
]

export default function KonusmaKonferansPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHeader
          title="Konuşma & Konferans Konuları"
          subtitle="Kurumsal etkinlikleriniz, konferanslarınız ve toplantılarınız için ilham verici konuşma konuları."
          breadcrumbs={[{ label: 'Konuşma & Konferans Konuları' }]}
        />
        <ServiceList services={services} columns={3} />
        <CTASection />
      </main>
      <SiteFooter />
    </>
  )
}
