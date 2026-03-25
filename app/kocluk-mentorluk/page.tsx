import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { PageHeader } from '@/components/sections/page-header'
import { ServiceList } from '@/components/sections/service-list'
import { CTASection } from '@/components/sections/cta-section'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Koçluk & Mentorluk | Erkan Demirel',
  description: 'Yönetici koçluğu, kariyer koçluğu, öğrenci koçluğu ve mentorluk programları ile bireysel gelişim desteği.',
}

const services = [
  {
    title: 'Koçluk',
    items: [
      { title: 'Yönetici Koçluğu' },
      { title: 'Üst Kademe Yönetici Koçluğu' },
      { title: 'Mentor Koçluk' },
      { title: 'İş Geliştirme Koçluğu' },
      { title: 'İlişki Koçluğu' },
      { title: 'Kariyer Koçluğu (Yapılandırılmış)' },
      {
        title: 'Öğrenci Koçluğu (12-21 Yaş)',
        items: [
          { title: 'Profile Uygun Meslek Seçimi' },
          { title: 'Özgüven Oluşturma' },
          { title: 'Öz Güven' },
        ],
      },
    ],
  },
  {
    title: 'Mentorluk',
    items: [
      { title: 'Yönetici Mentorluğu' },
      { title: 'Satış Yöneticiliği Mentorluğu' },
      { title: 'Saha Satış Mentoluğu' },
    ],
  },
]

export default function KoclukMentorlukPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHeader
          title="Koçluk & Mentorluk"
          subtitle="Bireysel ve profesyonel gelişiminizi destekleyen kişiselleştirilmiş koçluk ve mentorluk programları."
          breadcrumbs={[{ label: 'Koçluk & Mentorluk' }]}
        />
        <ServiceList services={services} columns={2} />
        <CTASection />
      </main>
      <SiteFooter />
    </>
  )
}
