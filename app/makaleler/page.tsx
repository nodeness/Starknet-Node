import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { PageHeader } from '@/components/sections/page-header'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Makaleler | Erkan Demirel',
  description: 'Eğitim, danışmanlık, müşteri deneyimi ve liderlik konularında makaleler.',
}

const articles = [
  {
    title: 'ACCEL Modeli ile "Etkili Sunum Teknikleri" İçin 6 Başucu Notu',
    excerpt: 'İyi bir sunum çok sayıda değişkene bağlıdır. Sunum sürekli olarak geliştirebileceğiniz ve kendi tarzınızı oluşturabileceğiniz bir süreçtir.',
    date: 'Mayıs 31, 2020',
    href: '/makaleler/accel-modeli-etkili-sunum-teknikleri',
  },
  {
    title: 'Bugün Çok Önem Kazanan "Müşteri Deneyimi"ni Uygulamak İçin 10 TackTICKS',
    excerpt: 'Günümüzde tüm dünyada sektöründe lider kuruluşlar, "Mükemmel Müşteri Hizmeti"ne odaklanmak artık bir hiyen faktör.',
    date: 'Mayıs 31, 2020',
    href: '/makaleler/musteri-deneyimi-10-tackticks',
  },
  {
    title: 'Eğitimciler İçin Sanal Alanda Eğitim Teknikleri',
    excerpt: 'Bilgi paylaştıkça çoğalır ilkesini göz önünde bulundurarak özellikle bu dönemde sanal alanda eğitim.',
    date: 'Mayıs 30, 2020',
    href: '/makaleler/egitimciler-icin-sanal-alanda-egitim-teknikleri',
  },
]

export default function MakalelerPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHeader
          title="Makaleler"
          subtitle="Eğitim, danışmanlık, müşteri deneyimi ve liderlik konularında yazılar."
          breadcrumbs={[{ label: 'Makaleler' }]}
        />
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              {articles.map((article) => (
                <Link
                  key={article.href}
                  href={article.href}
                  className="block group p-8 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors"
                >
                  <p className="text-sm text-muted-foreground mb-3">{article.date}</p>
                  <h2 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-muted-foreground">{article.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
