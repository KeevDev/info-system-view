"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, Shield, Plug } from "lucide-react"
import { motion } from "framer-motion"

const integrations = [
  {
    icon: Building2,
    title: "SIIGO",
    description: "Integración completa con SIIGO para sincronización contable automática",
    status: "Activa",
  },
  {
    icon: Shield,
    title: "Superintendencia de Transporte",
    description: "Proveedor tecnológico certificado. Cumplimiento normativo garantizado",
    status: "Certificado",
  },
  {
    icon: Plug,
    title: "API Abierta",
    description: "Conecta con cualquier software contable o sistema de terceros",
    status: "Disponible",
  },
]

export function IntegrationsSection() {
  return (
    <section id="integraciones" className="border-b border-border bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Integraciones Poderosas
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            Conecta tu plataforma con los sistemas que ya utilizas
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {integrations.map((integration, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Card className="h-full transition-all hover:shadow-lg hover:-translate-y-1">
                <CardHeader>
                  <div className="mb-4 flex items-center justify-between">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                      className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10"
                    >
                      <integration.icon className="h-6 w-6 text-secondary" />
                    </motion.div>
                    <Badge variant="secondary">{integration.status}</Badge>
                  </div>
                  <CardTitle className="text-xl">{integration.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-muted-foreground">{integration.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
