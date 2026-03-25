'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Users, Award, Target } from 'lucide-react'

const projects = [
  {
    icon: TrendingUp,
    title: "İŞ BANKASI",
    description: "90 kurumdan beriler sürdürülen, farklılaşma ve yenilemeyi merkeze alan yönetim danışmanlığı sonucunda müşteri memnuniyeti projelerimizi tamamlayarak %85 Türkçe danışmanlık ve eğitim projesinde bulunduk.",
  },
  {
    icon: Users,
    title: "BKİ OTOMOTIV SAM",
    description: "Şirket krizinden iş geçişi için dörtbin müşteri kazanma yönetiminde, müşteri deneyimi çalıştırması şeklinde çalışmış projedir. 60.000 dolar aylık kazanç ve şirket kaynağı.",
  },
  {
    icon: Award,
    title: "BKİ OTOMOTIV BAYİ",
    description: "Türkiye genelinde yerleşik net bakım bayilerinde proje büyük müşteri dokunma noktalarını yönetim karşılama standart etkileşim tasarlanarak müşteri memnuniyetinde 3X artış sağlandı.",
  },
  {
    icon: Target,
    title: "BEŞ YILDIZ OTEL ZİNCİRİ",
    description: "Memnuniyeti bir yılda artırmak isteyen otel müşteri memnuniyetini merkeze alarak hassasiyetler ve farklılaşma ile CRM ve satışta kritik başarılar yakalandı.",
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

export function ProjectsSection() {
  return (
    <section id="projeler" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">
            Başarı Hikayeleri
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Projelerimiz
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {projects.map((project) => (
            <motion.div key={project.title} variants={cardVariants}>
              <div className="h-full p-8 lg:p-10 rounded-2xl bg-gradient-to-br from-muted/50 to-background border border-border hover:shadow-xl hover:shadow-black/5 transition-all duration-500">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                  <project.icon className="w-6 h-6 text-accent" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-4">
                  {project.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
