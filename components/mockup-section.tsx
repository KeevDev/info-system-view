"use client"

import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import Image from "next/image"

export function MockupSection() {
  return (
    <section className="border-b border-border bg-background py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Diseñada para todos tus dispositivos
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            Accede desde cualquier lugar: escritorio, tablet o móvil
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5 p-8">
              <div className="flex items-center justify-center">
                <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }} className="relative w-full">
                  <div className="aspect-video w-full overflow-hidden rounded-lg border-4 border-border bg-card shadow-2xl">
                    <Image
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-24%20at%209.17.41%20PM-84GcYNmuRsipaYK2YkThPJIei18FdL.jpeg"
                      alt="SystemView Desktop - Módulo de Taquillas"
                      width={1200}
                      height={675}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </motion.div>
              </div>
              <p className="mt-4 text-center text-sm font-medium text-muted-foreground">
                Vista de Escritorio - Dashboard completo
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="overflow-hidden bg-gradient-to-br from-secondary/5 to-primary/5 p-8">
              <div className="flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  <div className="h-[500px] w-[250px] overflow-hidden rounded-3xl border-8 border-border bg-card shadow-2xl">
                    <Image
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-24%20at%209.18.30%20PM-6ya5zXRSp1yO42L8LW3dAlusaLwXqv.jpeg"
                      alt="SystemView Mobile - Módulo de Taquillas"
                      width={750}
                      height={1624}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </motion.div>
              </div>
              <p className="mt-4 text-center text-sm font-medium text-muted-foreground">
                Vista Móvil - Gestiona desde cualquier lugar
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
