"use client"

import { motion } from "framer-motion"

const clients = [
  "Redoks", "Divan", "Vestel", "Rexona", "Mazda",
  "Mega Metal", "JLL", "Turkcell", "Enerji SA", "Kia",
  "TEB", "Zurich", "Mindray", "Air Liquide", "Getinge",
  "TAC", "Tarkett", "GE Appliances", "Uludağ", "DP Group"
]

export function ClientsSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium tracking-widest text-primary uppercase mb-4 block">
            Referanslar
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Birlikte Çalıştığımız Firmalar
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6"
        >
          {clients.map((client, index) => (
            <motion.div
              key={client}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              className="bg-background rounded-xl p-6 flex items-center justify-center border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
            >
              <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center">
                {client}
              </span>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-muted-foreground mt-12"
        >
          ve daha fazlası...
        </motion.p>
      </div>
    </section>
  )
}
