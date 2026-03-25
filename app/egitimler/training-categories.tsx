'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, BookOpen, Users, TrendingUp, Presentation, Mountain, Phone, Shield } from 'lucide-react'

const categories = [
  {
    icon: BookOpen,
    title: 'Kişisel ve Kurumsal Gelişim Eğitimleri',
    description: 'Zaman yönetimi, iletişim, stres yönetimi ve kişisel kalite konularında kapsamlı programlar.',
    href: '/egitimler/kisisel-kurumsal-gelisim',
    color: 'from-blue-500/20 to-blue-500/5',
  },
  {
    icon: TrendingUp,
    title: 'Satış Eğitimleri',
    description: 'Satış teknikleri, stratejik satış, perakende satış ve müzakere becerileri eğitimleri.',
    href: '/egitimler/satis',
    color: 'from-green-500/20 to-green-500/5',
  },
  {
    icon: Users,
    title: 'Yönetim Eğitimleri',
    description: 'Liderlik okulu, satış yönetimi, etkin liderlik ve koçluk becerileri programları.',
    href: '/egitimler/yonetim',
    color: 'from-accent/20 to-accent/5',
  },
  {
    icon: Presentation,
    title: 'Eğitimci Eğitimleri',
    description: 'Sunum teknikleri, eğitim tasarımı, drama ve hikayeleştirme becerileri.',
    href: '/egitimler/egitimci',
    color: 'from-purple-500/20 to-purple-500/5',
  },
  {
    icon: Mountain,
    title: 'Deneyimleyerek Öğrenme Programları',
    description: 'Outdoor ve indoor aktivitelerle deneyimsel öğrenme programları.',
    href: '/egitimler/deneyimsel',
    color: 'from-orange-500/20 to-orange-500/5',
  },
  {
    icon: Phone,
    title: 'Telefon ve Çağrı Merkezi Eğitim Programları',
    description: 'Telefonda iletişim, şikayet yönetimi ve satış teknikleri eğitimleri.',
    href: '/egitimler/cagri-merkezi',
    color: 'from-cyan-500/20 to-cyan-500/5',
  },
  {
    icon: Shield,
    title: 'Devlet Birimleri Taktiksel Eğitimleri',
    description: 'Suçlu iletişimi, rehine müzakere teknikleri ve profil analizi eğitimleri.',
    href: '/egitimler/devlet-birimleri',
    color: 'from-rose-500/20 to-rose-500/5',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

export function TrainingCategories() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {categories.map((category) => (
            <motion.div key={category.title} variants={cardVariants}>
              <Link href={category.href} className="group block h-full">
                <div className={`h-full p-8 rounded-2xl bg-gradient-to-br ${category.color} border border-border/50 hover:border-border transition-all duration-500 hover:shadow-xl hover:shadow-black/5`}>
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-background shadow-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                    <category.icon className="w-6 h-6 text-foreground" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {category.description}
                  </p>

                  {/* Link */}
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-accent transition-colors">
                    Programları Gör
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
