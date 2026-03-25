'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Ana Sayfa', href: '/' },
  { name: 'Kimdir?', href: '/hakkimda' },
  { name: 'Danışmanlık', href: '/danismanlik' },
  { name: 'Koçluk & Mentorluk', href: '/kocluk-mentorluk' },
  {
    name: 'Eğitimler',
    href: '/egitimler',
    submenu: [
      { name: 'Kişisel ve Kurumsal Gelişim', href: '/egitimler/kisisel-kurumsal-gelisim' },
      { name: 'Satış Eğitimleri', href: '/egitimler/satis' },
      { name: 'Yönetim Eğitimleri', href: '/egitimler/yonetim' },
      { name: 'Eğitimci Eğitimleri', href: '/egitimler/egitimci' },
      { name: 'Deneyimsel Öğrenme', href: '/egitimler/deneyimsel' },
      { name: 'Telefon ve Çağrı Merkezi', href: '/egitimler/cagri-merkezi' },
      { name: 'Devlet Birimleri Taktiksel', href: '/egitimler/devlet-birimleri' },
    ],
  },
  { name: 'Konuşma & Konferans', href: '/konusma-konferans' },
]

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled
            ? 'bg-primary/95 backdrop-blur-xl shadow-lg'
            : 'bg-primary'
        )}
      >
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 md:h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-full bg-accent flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <span className="text-xl md:text-2xl font-bold text-accent-foreground">E</span>
              </div>
              <span className="text-lg md:text-xl font-bold tracking-tight text-primary-foreground">
                ERKAN DEMİREL
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.submenu && setActiveSubmenu(item.name)}
                  onMouseLeave={() => setActiveSubmenu(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-1 px-4 py-2 text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground transition-colors rounded-lg hover:bg-white/10',
                      item.submenu && 'pr-2'
                    )}
                  >
                    {item.name}
                    {item.submenu && (
                      <ChevronDown className={cn(
                        'w-4 h-4 transition-transform duration-200',
                        activeSubmenu === item.name && 'rotate-180'
                      )} />
                    )}
                  </Link>

                  {/* Submenu */}
                  <AnimatePresence>
                    {item.submenu && activeSubmenu === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 pt-2"
                      >
                        <div className="w-64 bg-card rounded-xl shadow-2xl border border-border overflow-hidden">
                          {item.submenu.map((subitem, idx) => (
                            <Link
                              key={subitem.name}
                              href={subitem.href}
                              className="block px-4 py-3 text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                              style={{ transitionDelay: `${idx * 25}ms` }}
                            >
                              {subitem.name}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Link
              href="/iletisim"
              className="hidden md:inline-flex items-center px-5 py-2.5 bg-accent text-accent-foreground text-sm font-semibold rounded-full hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/25"
            >
              İletişime Geç
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-primary-foreground hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div 
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-primary shadow-2xl"
            >
              <div className="flex flex-col h-full pt-20 px-6 pb-6">
                <div className="flex-1 overflow-y-auto">
                  {navigation.map((item, idx) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-3 text-lg font-medium text-primary-foreground hover:text-accent transition-colors"
                      >
                        {item.name}
                      </Link>
                      {item.submenu && (
                        <div className="pl-4 border-l-2 border-white/20 ml-2 mb-2">
                          {item.submenu.map((subitem) => (
                            <Link
                              key={subitem.name}
                              href={subitem.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block py-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                            >
                              {subitem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
                <Link
                  href="/iletisim"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-4 w-full py-3 bg-accent text-accent-foreground text-center font-semibold rounded-full hover:bg-accent/90 transition-colors"
                >
                  İletişime Geç
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
