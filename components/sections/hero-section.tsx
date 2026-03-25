'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const services = [
  { name: 'Yetkinlik Çalışması Danışmanlığı', color: 'bg-accent' },
  { name: 'Değişim VUCA Çeviklik', color: 'bg-blue-100' },
  { name: 'Müşteri Deneyimi Yönetimi', color: 'bg-green-100' },
  { name: 'Koçluk ve Mentorluk', color: 'bg-orange-100' },
  { name: 'Satış Gelişimi', color: 'bg-pink-100' },
  { name: 'Kişisel Performans Gelişimi', color: 'bg-purple-100' },
  { name: 'Liderlik ve Yöneticilik Gelişimi', color: 'bg-cyan-100' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-muted/50 to-background pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            <motion.p
              variants={itemVariants}
              className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-4"
            >
              Eğitim & Danışmanlık
            </motion.p>
            
            <motion.h1
              variants={itemVariants}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance leading-tight"
              suppressHydrationWarning
            >
              <span className="text-foreground" suppressHydrationWarning>{'"Kendine usta diyebilmen için önce ustanı geçeceksin sonra '}</span>
              <span className="relative">
                <span className="relative z-10" suppressHydrationWarning>{'seni geçecek bir öğrenci'}</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-accent/30 -z-0" />
              </span>
              <span className="text-foreground" suppressHydrationWarning>{' yetiştireceksin"'}</span>
            </motion.h1>
            
            <motion.p
              variants={itemVariants}
              className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              25+ yıllık deneyimle liderlik, satış, müşteri deneyimi ve kurumsal gelişim alanlarında
              dönüşüm yaratan eğitim ve danışmanlık hizmetleri.
            </motion.p>
            
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <Link
                href="/iletisim"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30"
              >
                Ücretsiz Danışmanlık
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/hakkimda"
                className="group inline-flex items-center gap-2 px-6 py-4 text-foreground font-medium hover:text-primary transition-colors"
              >
                Hakkımda
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Service Diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Center Circle */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-primary flex items-center justify-center shadow-2xl">
                  <div className="text-center">
                    <span className="text-2xl sm:text-3xl font-bold text-accent">E</span>
                    <p className="text-xs text-primary-foreground/80 mt-1">Danışmanlık<br />Konuları</p>
                  </div>
                </div>
              </div>

              {/* Orbiting Services */}
              {services.map((service, index) => {
                const angle = (index * 360) / services.length - 90
                const radius = 42
                const x = 50 + radius * Math.cos((angle * Math.PI) / 180)
                const y = 50 + radius * Math.sin((angle * Math.PI) / 180)
                
                return (
                  <motion.div
                    key={service.name}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.8 + index * 0.1,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    className="absolute"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <div className={`${service.color} px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg shadow-lg text-xs sm:text-sm font-medium text-foreground whitespace-nowrap hover:scale-105 transition-transform cursor-default`}>
                      {service.name}
                    </div>
                  </motion.div>
                )
              })}

              {/* Connection Lines */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                {services.map((_, index) => {
                  const angle = (index * 360) / services.length - 90
                  const radius = 42
                  const x = 50 + radius * Math.cos((angle * Math.PI) / 180)
                  const y = 50 + radius * Math.sin((angle * Math.PI) / 180)
                  
                  return (
                    <motion.line
                      key={index}
                      x1="50"
                      y1="50"
                      x2={x}
                      y2={y}
                      stroke="currentColor"
                      strokeWidth="0.3"
                      className="text-border"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    />
                  )
                })}
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
