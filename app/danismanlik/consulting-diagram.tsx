'use client'

import { motion } from 'framer-motion'

const consultingAreas = [
  {
    name: 'Satış',
    color: 'bg-accent',
    items: ['Satış Yönetimi', 'Saha Satış Yönetimi', '2.EL', 'Bayi Yönetim Sistemleri'],
  },
  {
    name: 'Kurumsallaşma',
    color: 'bg-blue-400',
    items: ['Aile Şirketlerinin Kurumsallaşması'],
  },
  {
    name: 'Müşteri Deneyimi Yönetimi (MDY-CX)',
    color: 'bg-orange-400',
    items: [
      'Dokunma Noktalarının Belirlenmesi',
      'Aksiyonların Belirlenmesi',
      'Eğitimler',
      'Sürekliliğin Oluşturulması',
    ],
  },
]

const cxDetails = [
  'Müşteri Deneyimi Nasıl Yönetilir',
  'Cüzdan Payımızı Arttırmak',
  'Müşteri Analizi',
  'Deneyim İletişimi',
  'Zor Müşterileri Memnun Etmek',
  'Tavsiye Edilmek',
]

export function ConsultingDiagram() {
  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold">Danışmanlık Konuları</h2>
          <p className="mt-4 text-muted-foreground">
            Üç ana alanda kapsamlı danışmanlık hizmetleri sunuyoruz
          </p>
        </motion.div>

        {/* Modern Flow Diagram */}
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
            {consultingAreas.map((area, index) => (
              <motion.div
                key={area.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                <div className="bg-card rounded-2xl border border-border p-6 lg:p-8 shadow-premium h-full">
                  {/* Header */}
                  <div className={`${area.color} inline-flex px-4 py-2 rounded-lg mb-6`}>
                    <span className="font-semibold text-white text-sm">{area.name}</span>
                  </div>

                  {/* Items */}
                  <ul className="space-y-3">
                    {area.items.map((item, itemIndex) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.15 + itemIndex * 0.05 }}
                        className="flex items-center gap-3"
                      >
                        <div className={`w-2 h-2 rounded-full ${area.color}`} />
                        <span className="text-sm text-foreground">{item}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Extra CX Details for third card */}
                  {index === 2 && (
                    <div className="mt-8 pt-6 border-t border-border">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                        MDY-CX Detayları
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {cxDetails.map((detail) => (
                          <div key={detail} className="text-xs text-muted-foreground bg-muted/50 px-3 py-2 rounded-lg">
                            {detail}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Connector Arrow (hidden on mobile) */}
                {index < 2 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <div className="w-8 h-0.5 bg-border" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Central Hub (visual connection) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="hidden lg:flex absolute -bottom-16 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-32 h-32 rounded-full bg-primary flex items-center justify-center shadow-2xl">
              <div className="text-center">
                <span className="text-3xl font-bold text-accent">E</span>
                <p className="text-[10px] text-primary-foreground/70 mt-1">Danışmanlık</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom spacing for hub */}
        <div className="hidden lg:block h-24" />
      </div>
    </section>
  )
}
