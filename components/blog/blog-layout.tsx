'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, Share2, User } from 'lucide-react'

interface BlogLayoutProps {
  title: string
  date: string
  author?: string
  tags?: string[]
  children: React.ReactNode
}

export function BlogLayout({ title, date, author = 'Erkan DEMİREL', tags, children }: BlogLayoutProps) {
  return (
    <article className="py-12 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="mb-8">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/makaleler" className="hover:text-primary transition-colors">Makaleler</Link>
            </li>
          </ol>
        </nav>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="bg-accent py-6 px-8 mb-8">
            <h1 className="text-2xl font-bold text-accent-foreground">Blog</h1>
          </div>
          
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {date}
              </span>
            </div>
            <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors">
              <Share2 className="w-4 h-4" />
              Paylaş
            </button>
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-balance mb-6">
            {title}
          </h2>
        </motion.header>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-h2:text-2xl prose-h3:text-xl prose-p:text-muted-foreground prose-p:leading-relaxed prose-li:text-muted-foreground prose-strong:text-foreground"
        >
          {children}
        </motion.div>

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex items-center gap-2 flex-wrap">
              <User className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Erkan DEMİREL</span>
              <span className="text-muted-foreground">|</span>
              <span className="text-sm text-muted-foreground">Makaleler</span>
              <span className="text-muted-foreground">|</span>
              {tags.map((tag, index) => (
                <span key={tag} className="text-sm text-primary">
                  {tag}{index < tags.length - 1 ? ', ' : ''}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Author Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 p-8 bg-muted/50 rounded-xl"
        >
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-bold text-primary">ED</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">About Erkan DEMİREL</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Uzman Eğitmen, Danışman, Müşteri Deneyimi Uzmanı, Eğitmen Eğitmeni, Konuşmacı, Profil Analisti. Erkan Demirel, 1973 yılında Bartın'da doğdu. Anadolu Üniversitesi İşletme Bölümü'nün ardından, Bahçeşehir Üniversitesi MBA programını yüksek onur derecesi ile bitirdi ve Anadolu.edu.tr'de Davranış Bilimleri Doktora programına kabul edildi.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </article>
  )
}
