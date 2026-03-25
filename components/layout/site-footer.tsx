'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react'

const footerLinks = {
  hizmetler: [
    { name: 'Eğitimler', href: '/egitimler' },
    { name: 'Danışmanlık', href: '/danismanlik' },
    { name: 'Koçluk & Mentorluk', href: '/kocluk-mentorluk' },
    { name: 'Konuşma & Konferans', href: '/konusma-konferans' },
  ],
  egitimler: [
    { name: 'Satış Eğitimleri', href: '/egitimler/satis' },
    { name: 'Yönetim Eğitimleri', href: '/egitimler/yonetim' },
    { name: 'Liderlik Programları', href: '/egitimler/yonetim' },
    { name: 'Kurumsal Gelişim', href: '/egitimler/kisisel-kurumsal-gelisim' },
  ],
  kurumsal: [
    { name: 'Hakkımda', href: '/hakkimda' },
    { name: 'Projeler', href: '/hakkimda#projeler' },
    { name: 'Referanslar', href: '/hakkimda#referanslar' },
    { name: 'İletişim', href: '/iletisim' },
  ],
}

const articles = [
  {
    title: 'ACCEL Modeli ile "Etkili Sunum Teknikleri" İçin 6 Başucu Notu',
    date: 'Mayıs 31, 2020',
    href: '/makaleler/accel-modeli-etkili-sunum-teknikleri',
  },
  {
    title: 'Bugün Çok Önem Kazanan "Müşteri Deneyimi"ni Uygulamak İçin 10 TackTICKS',
    date: 'Mayıs 31, 2020',
    href: '/makaleler/musteri-deneyimi-10-tackticks',
  },
  {
    title: 'Eğitimciler İçin Sanal Alanda Eğitim Teknikleri',
    date: 'Mayıs 30, 2020',
    href: '/makaleler/egitimciler-icin-sanal-alanda-egitim-teknikleri',
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <span className="text-lg font-bold text-accent-foreground">E</span>
              </div>
              <span className="text-lg font-bold">ERKAN DEMİREL</span>
            </Link>
            <p className="text-sm text-primary-foreground/70 leading-relaxed mb-6">
              Uzman Eğitmen, Danışman, Müşteri Deneyimi Uzmanı, Eğitmen Eğitmeni, Konuşmacı, Profil Analisti
            </p>
            <div className="flex gap-3">
              <a
                href="mailto:erkan@erkandemirel.com.tr"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-6">Hizmetler</h3>
            <ul className="space-y-3">
              {footerLinks.hizmetler.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Trainings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-6">Eğitimler</h3>
            <ul className="space-y-3">
              {footerLinks.egitimler.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-6">İletişim</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-sm text-primary-foreground/70">
                  Uskumruköy Mh. Terrace Doğa Evleri No:13/A Zekeriyaköy, Sarıyer - İstanbul
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href="tel:+905323351222"
                  className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  +90 532 335 12 22
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href="mailto:erkan@erkandemirel.com.tr"
                  className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  erkan@erkandemirel.com.tr
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Recent Articles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 pt-12 border-t border-white/10"
        >
          <h3 className="text-sm font-semibold uppercase tracking-wider mb-6">Son Makaleler</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((article) => (
              <Link
                key={article.title}
                href={article.href}
                className="group"
              >
                <p className="text-sm text-primary-foreground group-hover:text-accent transition-colors line-clamp-2">
                  {article.title}
                </p>
                <p className="text-xs text-primary-foreground/50 mt-2">{article.date}</p>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-primary-foreground/50">
              Copyright © 2010 - {new Date().getFullYear()} Erkan Demirel Eğitim & Danışmanlık. Tüm hakları saklıdır.
            </p>
            <div className="flex items-center gap-4 text-xs text-primary-foreground/50">
              <Link href="/gizlilik" className="hover:text-accent transition-colors">
                Gizlilik Politikası
              </Link>
              <Link href="/kvkk" className="hover:text-accent transition-colors">
                KVKK
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
