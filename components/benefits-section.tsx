"use client"

import { CheckCircle2 } from "lucide-react"
import { motion } from "framer-motion"

const benefits = [
  "Reducción del 60% en tiempo de emisión de tiquetes",
  "Control total del recaudo y cuadre de caja automático",
  "Cumplimiento normativo con la Superintendencia",
  "Reportes en tiempo real para mejor toma de decisiones",
  "Reducción de errores humanos en un 85%",
  "Integración contable automática con SIIGO",
  "Gestión completa del mantenimiento de flota",
  "Soporte técnico especializado 24/7",
]

export function BenefitsSection() {
  return (
    <section id="beneficios" className="border-b border-border bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Beneficios que transforman tu operación
            </h2>
            <p className="mb-8 text-pretty text-lg text-muted-foreground">
              Más de 50 terminales de transporte en Colombia confían en nuestra plataforma para optimizar sus
              operaciones diarias y cumplir con todas las normativas vigentes.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                  <span className="text-sm leading-relaxed text-foreground">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="aspect-square w-full rounded-2xl border border-border bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/5 p-8 shadow-xl"
            >
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mb-6 text-8xl"
                  >
                    🚌
                  </motion.div>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="text-2xl font-bold text-foreground"
                  >
                    +50
                  </motion.p>
                  <p className="mt-2 text-sm text-muted-foreground">Terminales de transporte</p>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    className="mt-6 text-2xl font-bold text-foreground"
                  >
                    +500
                  </motion.p>
                  <p className="mt-2 text-sm text-muted-foreground">Buses gestionados diariamente</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
