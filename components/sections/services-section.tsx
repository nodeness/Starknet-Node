'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { GraduationCap, Users, Briefcase, Mic, ArrowUpRight } from 'lucide-react'

const services = [
  {
    icon: GraduationCap,
    title: 'Eğitimler',
    description: 'Kişisel ve Kurumsal Gelişim Eğitimleri',
    details: 'Satış, yönetim, liderlik ve kişisel gelişim alanlarında kapsamlı eğitim programları',
    href: '/egitimler',
    gradient: 'from-accent/20 to-accent/5',
  },
  {
    icon: Users,
    title: 'Koçluk ve Mentorluk',
    description: 'Kişisel ve Kurumsal Koçluk/Mentorluk',
    details: 'Yönetici koçluğu, kariyer koçluğu ve mentorluk programları ile bireysel gelişim desteği',
    href: '/kocluk-mentorluk',
    gradient: 'from-blue-500/20 to-blue-500/5',
  },
  {
    icon: Briefcase,
    title: 'Danışmanlık',
    description: 'Kişisel ve Kurumsal Danışmanlık',
    details: 'Satış, kurumsallaşma ve müşteri deneyimi yönetimi konularında stratejik danışmanlık',
    href: '/danismanlik',
    gradient: 'from-emerald-500/20 to-emerald-500/5',
  },
  {
    icon: Mic,
    title: 'Konuşma & Konferans',
    description: 'Konuşma ve Konferans Konuları',
    details: 'Satış, insan sermayesi ve müşteri deneyimi konularında ilham verici konuşmalar',
    href: '/konusma-konferans',
    gradient: 'from-rose-500/20 to-rose-500/5',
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
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export function ServicesSection() {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">
            Hizmetlerimiz
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Kurumsal Dönüşümünüz İçin
            <span className="block text-muted-foreground">Kapsamlı Çözümler</span>
          </h2>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={cardVariants}>
              <Link href={service.href} className="group block h-full">
                <div className={`relative h-full p-8 lg:p-10 rounded-2xl bg-gradient-to-br ${service.gradient} border border-border/50 hover:border-border transition-all duration-500 hover:shadow-xl hover:shadow-black/5`}>
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-background shadow-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                    <service.icon className="w-6 h-6 text-foreground" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm font-medium text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  <p className="text-sm text-muted-foreground/80 leading-relaxed mb-6">
                    {service.details}
                  </p>

                  {/* Link */}
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    Detaylı Bilgi
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  {/* Decorative */}
                  <div className="absolute top-6 right-6 w-20 h-20 rounded-full bg-gradient-to-br from-white/50 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
