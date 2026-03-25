'use client'

import { motion } from 'framer-motion'
import { Award, BookOpen, Users, Building2 } from 'lucide-react'

const highlights = [
  { icon: Award, label: 'ISO 9001, 10001 Kalite Denetmen Sertifikası' },
  { icon: BookOpen, label: 'Kulüçka Danışman Sertifikası' },
  { icon: Users, label: '3500+ Katılımcı/Yıl' },
  { icon: Building2, label: '255+ Kurumsal Müşteri' },
]

export function AboutHero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-b from-muted/50 to-background overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] max-w-md mx-auto lg:mx-0 rounded-2xl bg-gradient-to-br from-muted to-muted/50 overflow-hidden shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto rounded-full bg-accent/20 flex items-center justify-center mb-4">
                    <span className="text-5xl font-bold text-foreground">ED</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Erkan Demirel</p>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 lg:right-auto lg:-left-6 bg-primary text-primary-foreground px-6 py-4 rounded-xl shadow-xl"
            >
              <p className="text-3xl font-bold text-accent">25+</p>
              <p className="text-sm text-primary-foreground/70">Yıllık Deneyim</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">
              Hakkımda
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
              Erkan Demirel Kimdir?
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Uzman Eğitmen, Danışman, Müşteri Deneyimi Uzmanı, Eğitmen Eğitmeni, 
              Konuşmacı, Profil Analisti
            </p>
            <div className="prose prose-gray max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                Erkan Demirel, 1973 yılında Bartın'da doğdu. Anadolu Üniversitesi İşletme Bölümü'nün 
                ardından, Bahçeşehir Üniversitesi MBA programını yüksek onur derecesi ile bitirdi ve 
                Anadolu.edu.tr'de Davranış Bilimleri Doktora programına kabul edildi.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                1994'de özel sektörde yönetim kariyerine ilk adımını attı. Sonrasında uzun yıllar farklı 
                markalarda yöneticilik pozisyonlarında görev aldı. Satış, Satış Yönetimi, Pazarlama, 
                Perakende, Yedek Parça ve Servis Direktörlüğü pozisyonlarında ülkemizin önemli 
                kuruluşlarında üst yönetimde bulunmuştur.
              </p>
            </div>

            {/* Highlights */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
