'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const galleryImages = [
  { id: 1, alt: 'Eğitim karesi 1', aspect: 'aspect-[4/3]' },
  { id: 2, alt: 'Eğitim karesi 2', aspect: 'aspect-square' },
  { id: 3, alt: 'Eğitim karesi 3', aspect: 'aspect-[4/3]' },
  { id: 4, alt: 'Eğitim karesi 4', aspect: 'aspect-[3/4]' },
  { id: 5, alt: 'Eğitim karesi 5', aspect: 'aspect-square' },
  { id: 6, alt: 'Eğitim karesi 6', aspect: 'aspect-[4/3]' },
]

export function GallerySection() {
  return (
    <section className="py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-4">
            Foto Galeri
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Eğitimlerden Kareler
          </h2>
          <Link
            href="/galeri"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-accent transition-colors"
          >
            Tüm Fotoğraflar
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative ${image.aspect} overflow-hidden rounded-xl lg:rounded-2xl group cursor-pointer`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-muted to-accent/10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-bold text-foreground">{image.id}</span>
                </div>
              </div>
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
