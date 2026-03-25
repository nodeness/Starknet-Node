'use client'

import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

export interface ServiceItem {
  title: string
  href?: string
  items?: ServiceItem[]
}

interface ServiceListProps {
  services: ServiceItem[]
  columns?: 1 | 2 | 3
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
}

export function ServiceList({ services, columns = 1 }: ServiceListProps) {
  const gridClass = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 lg:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  }[columns]

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className={`grid ${gridClass} gap-8 lg:gap-12`}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="space-y-4"
            >
              {/* Main Service Title */}
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent" />
                {service.href ? (
                  <Link
                    href={service.href}
                    className="text-lg font-bold text-foreground hover:text-accent transition-colors"
                  >
                    {service.title}
                  </Link>
                ) : (
                  <h3 className="text-lg font-bold text-foreground">{service.title}</h3>
                )}
              </div>

              {/* Sub Items */}
              {service.items && service.items.length > 0 && (
                <ul className="ml-5 space-y-2 border-l-2 border-border pl-6">
                  {service.items.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      {item.href ? (
                        <Link
                          href={item.href}
                          className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors py-1"
                        >
                          <ChevronRight className="w-4 h-4 text-accent opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                          <span>{item.title}</span>
                        </Link>
                      ) : (
                        <span className="flex items-center gap-2 text-muted-foreground py-1">
                          {item.title}
                        </span>
                      )}

                      {/* Nested Items */}
                      {item.items && item.items.length > 0 && (
                        <ul className="ml-4 mt-2 space-y-1">
                          {item.items.map((subItem, subIndex) => (
                            <li key={subIndex} className="text-sm text-muted-foreground/80 pl-2 border-l border-border/50">
                              {subItem.href ? (
                                <Link href={subItem.href} className="hover:text-foreground transition-colors">
                                  {subItem.title}
                                </Link>
                              ) : (
                                subItem.title
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
