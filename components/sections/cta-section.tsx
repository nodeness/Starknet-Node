'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Phone, Mail } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-br from-accent/10 via-background to-accent/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-primary p-8 sm:p-12 lg:p-16 text-center"
        >
          {/* Background Decorations */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-sm font-medium text-accent uppercase tracking-widest mb-4"
            >
              Hadi Başlayalım
            </motion.p>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 text-balance"
            >
              Kurumunuzun Potansiyelini
              <span className="block">Birlikte Keşfedelim</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-primary-foreground/70 max-w-2xl mx-auto mb-10"
            >
              Eğitim ve danışmanlık ihtiyaçlarınız için ücretsiz bir değerlendirme görüşmesi yapalım.
              Size özel çözümler sunmak için buradayız.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/iletisim"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-semibold rounded-full hover:bg-accent/90 transition-all duration-300 shadow-lg shadow-accent/25"
              >
                Ücretsiz Görüşme
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              
              <a
                href="tel:+905323351222"
                className="inline-flex items-center gap-2 px-6 py-4 text-primary-foreground font-medium hover:text-accent transition-colors"
              >
                <Phone className="w-5 h-5" />
                +90 532 335 12 22
              </a>
            </motion.div>
            
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-primary-foreground/60"
            >
              <a href="mailto:erkan@erkandemirel.com.tr" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Mail className="w-4 h-4" />
                erkan@erkandemirel.com.tr
              </a>
              <span className="hidden sm:block">•</span>
              <span>İstanbul, Türkiye</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
