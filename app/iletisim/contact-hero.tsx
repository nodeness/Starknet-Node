"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Linkedin } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    label: "Adres",
    value: "Uskumruköy Mh. Terrace Doğa Evleri No:13/A Zekeriyaköy, Sarıyer - İstanbul",
    href: "https://maps.google.com",
  },
  {
    icon: Phone,
    label: "Telefon",
    value: "+90 532 335 12 22",
    href: "tel:+905323351222",
  },
  {
    icon: Mail,
    label: "E-posta",
    value: "erkan@erkandemirel.com.tr",
    href: "mailto:erkan@erkandemirel.com.tr",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/erkandemirel",
    href: "https://linkedin.com/in/erkandemirel",
  },
]

export function ContactHero() {
  return (
    <section className="pt-32 pb-16 bg-foreground text-background">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <span className="text-sm font-medium tracking-widest text-primary uppercase mb-4 block">
            İletişim
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Birlikte Çalışalım
          </h1>
          <p className="text-xl text-background/70 max-w-2xl mb-12">
            Eğitim, danışmanlık ve koçluk hizmetleri için benimle iletişime geçin. 
            Kurumunuzun ihtiyaçlarına özel çözümler üretelim.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {contactInfo.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="group bg-background/5 backdrop-blur-sm border border-background/10 rounded-2xl p-6 hover:bg-background/10 transition-all duration-300"
            >
              <item.icon className="w-6 h-6 text-primary mb-4" />
              <p className="text-sm text-background/50 mb-1">{item.label}</p>
              <p className="text-background group-hover:text-primary transition-colors">
                {item.value}
              </p>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
