"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Ticket, RefreshCw, DollarSign, FileText, Wrench, Link2 } from "lucide-react"
import { motion } from "framer-motion"

const modules = [
  {
    icon: Ticket,
    title: "Venta de Tiquetes",
    description:
      "Sistema completo de venta de pasajes con control de disponibilidad, asignación de asientos y emisión de tiquetes electrónicos.",
  },
  {
    icon: RefreshCw,
    title: "Rodamiento",
    description:
      "Gestión del ciclo de salida de buses, control de turnos, programación de rutas y seguimiento en tiempo real de la operación.",
  },
  {
    icon: Link2,
    title: "Integraciones Contables",
    description:
      "Conexión directa con SIIGO y otros software contables mediante API. Sincronización automática de transacciones y reportes.",
  },
  {
    icon: DollarSign,
    title: "Recaudo",
    description:
      "Control total del recaudo de efectivo y pagos electrónicos. Cuadre de caja automático y conciliación bancaria.",
  },
  {
    icon: FileText,
    title: "Informes y Reportes",
    description:
      "Dashboards en tiempo real, reportes personalizables y análisis de datos para toma de decisiones estratégicas.",
  },
  {
    icon: Wrench,
    title: "Módulo de Taller",
    description:
      "Gestión de mantenimientos preventivos y correctivos. Alistamientos diarios según normativa de la Superintendencia de Transporte.",
  },
]

export function ModulesSection() {
  return (
    <section id="modulos" className="border-b border-border bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Módulos Integrados
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            Todo lo que necesitas para gestionar tu terminal de transporte en una sola plataforma
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((module, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full transition-all hover:shadow-lg hover:-translate-y-1">
                <CardHeader>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                  >
                    <module.icon className="h-6 w-6 text-primary" />
                  </motion.div>
                  <CardTitle className="text-xl">{module.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">{module.description}</CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
