'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Calendar, User } from 'lucide-react'

const articles = [
  {
    title: 'Eğitimciler İçin Sanal Alanda Eğitim Teknikleri',
    excerpt: 'Bilgi paylaştıkça çoğalır ilkesini göz önünde bulundurarak özellikle bu dönemde sanal alanda eğitim...',
    date: 'Mayıs 30, 2020',
    author: 'Erkan Demirel',
    category: 'Makaleler',
    href: '#',
    image: '/images/article-1.jpg',
  },
  {
    title: 'Kurumsal Akademiler ve Etkileri',
    excerpt: "Kurumsal akademiler, Dünya'da 'Corporate University' olarak bilinir. Türkçe'de karşılığı 'Şirket Üniversitesi'...",
    date: 'Mayıs 30, 2020',
    author: 'Erkan Demirel',
    category: 'Makaleler',
    href: '#',
    image: '/images/article-2.jpg',
  },
  {
    title: 'Yönetim Geribildirimini Hakkında Tavsiyeler',
    excerpt: 'İyi niyetli olan ve başarıyla verilen geribildiririm güven ve itimat sağlar. Bu, bir çalışma grubu için...',
    date: 'Mayıs 27, 2020',
    author: 'Erkan Demirel',
    category: 'Makaleler',
    href: '#',
    image: '/images/article-3.jpg',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export function ArticlesSection() {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-4">
            Blog
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Makaleler
          </h2>
        </motion.div>

        {/* Articles Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {articles.map((article) => (
            <motion.article key={article.title} variants={cardVariants}>
              <Link href={article.href} className="group block h-full">
                <div className="h-full flex flex-col bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl hover:shadow-black/5 transition-all duration-500">
                  {/* Image Placeholder */}
                  <div className="relative aspect-[16/10] bg-gradient-to-br from-muted to-muted/50 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
                        <span className="text-2xl font-bold text-foreground">M</span>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6 flex flex-col">
                    {/* Meta */}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {article.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <User className="w-3.5 h-3.5" />
                        {article.author}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-3 line-clamp-2">
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
                      {article.excerpt}
                    </p>

                    {/* Read More */}
                    <div className="mt-4 pt-4 border-t border-border">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-accent transition-colors">
                        Devamını Oku
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-foreground text-foreground font-semibold rounded-full hover:bg-foreground hover:text-background transition-all duration-300"
          >
            Tümünü Gör
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
