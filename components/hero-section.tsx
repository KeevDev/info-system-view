"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle2, Bus } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface AnimatedBus {
  id: number
  x: number
  y: number
  duration: number
  delay: number
  direction: "left" | "right"
  size: number
}

export function HeroSection() {
  const [buses, setBuses] = useState<AnimatedBus[]>([])

  useEffect(() => {
    // Generate random buses
    const generateBuses = () => {
      const newBuses: AnimatedBus[] = []
      const busCount = 6

      for (let i = 0; i < busCount; i++) {
        newBuses.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          duration: 15 + Math.random() * 20,
          delay: Math.random() * 5,
          direction: Math.random() > 0.5 ? "right" : "left",
          size: 24 + Math.random() * 16,
        })
      }

      setBuses(newBuses)
    }

    generateBuses()
    const interval = setInterval(generateBuses, 30000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative overflow-hidden border-b border-border bg-background py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="relative">
            {buses.map((bus) => (
              <motion.div
                key={bus.id}
                className="absolute pointer-events-none"
                initial={{
                  x: bus.direction === "right" ? "-100%" : "100%",
                  y: `${bus.y}%`,
                  opacity: 0,
                }}
                animate={{
                  x: bus.direction === "right" ? "100vw" : "-100vw",
                  y: `${bus.y}%`,
                  opacity: [0, 0.6, 0.6, 0],
                }}
                transition={{
                  duration: bus.duration,
                  delay: bus.delay,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
                style={{
                  left: bus.direction === "right" ? 0 : "auto",
                  right: bus.direction === "left" ? 0 : "auto",
                  top: 0,
                  transform: bus.direction === "left" ? "scaleX(-1)" : "scaleX(1)",
                }}
              >
                <Bus className="text-primary drop-shadow-lg" style={{ width: bus.size, height: bus.size }} />
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="relative z-10"
            >
              <Badge variant="secondary" className="mb-6 gap-1">
                <CheckCircle2 className="h-3 w-3" />
                Proveedor Tecnológico Certificado - Superintendencia de Transporte
              </Badge>
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground md:text-6xl"
          >
            La plataforma completa para gestionar tu terminal de transporte
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mb-8 text-pretty text-lg text-muted-foreground md:text-xl"
          >
            Optimiza la venta de tiquetes, rodamiento, recaudo y mantenimiento de tu flota. Cumple con todas las
            normativas de la Superintendencia de Transporte de Colombia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button asChild size="lg" className="gap-2">
              <Link href="#cotizacion">
                Solicitar Cotización
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#modulos">Ver Módulos</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-secondary/5 blur-3xl" />
    </section>
  )
}
