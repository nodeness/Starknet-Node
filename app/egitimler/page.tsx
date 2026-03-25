import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { PageHeader } from '@/components/sections/page-header'
import { TrainingCategories } from './training-categories'
import { CTASection } from '@/components/sections/cta-section'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Eğitimler | Erkan Demirel',
  description: 'Kişisel ve kurumsal gelişim, satış, yönetim, liderlik ve daha fazlası için kapsamlı eğitim programları.',
}

export default function EgitimlerPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHeader
          title="Eğitimler"
          subtitle="Kurumsal ve bireysel gelişim için tasarlanmış kapsamlı eğitim programlarımız ile potansiyelinizi keşfedin."
          breadcrumbs={[{ label: 'Eğitimler' }]}
        />
        <TrainingCategories />
        <CTASection />
      </main>
      <SiteFooter />
    </>
  )
}
