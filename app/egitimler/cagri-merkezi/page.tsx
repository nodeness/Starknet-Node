import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { PageHeader } from '@/components/sections/page-header'
import { ServiceList } from '@/components/sections/service-list'
import { CTASection } from '@/components/sections/cta-section'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Telefon ve Çağrı Merkezi Eğitim Programları | Erkan Demirel',
  description: 'Telefonda iletişim, şikayet yönetimi, ikna etme ve satış teknikleri eğitimleri.',
}

const services = [
  {
    title: 'Telefonda Kızgın Müşterilerle Başa Çıkma',
    items: [],
  },
  {
    title: 'Telefonda Etkin İletişim',
    items: [],
  },
  {
    title: 'Telefonda Zor İnsanlar ve Zor Durumlarla Başa Çıkma',
    items: [],
  },
  {
    title: 'Telefonda Temel İletişim Becerileri',
    items: [],
  },
  {
    title: 'Telefonda Şikayet Yönetimi',
    items: [],
  },
  {
    title: 'Telefonda Etkileme ve İkna Etme Becerileri',
    items: [],
  },
  {
    title: 'Telefonda Satış Teknikleri',
    items: [],
  },
]

export default function CagriMerkeziPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHeader
          title="Telefon ve Çağrı Merkezi Eğitim Programları"
          subtitle="Çağrı merkezi ekibinizin iletişim ve satış becerilerini geliştiren profesyonel eğitim programları."
          breadcrumbs={[
            { label: 'Eğitimler', href: '/egitimler' },
            { label: 'Telefon ve Çağrı Merkezi' },
          ]}
        />
        <ServiceList services={services} columns={2} />
        <CTASection />
      </main>
      <SiteFooter />
    </>
  )
}
