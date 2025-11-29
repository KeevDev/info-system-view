"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Send } from "lucide-react"
import { motion } from "framer-motion"

export function QuoteForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    alert("¡Gracias! Nos pondremos en contacto contigo pronto.")
    setIsSubmitting(false)
  }

  return (
    <section id="cotizacion" className="border-b border-border bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl"
        >
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-3xl">Solicita tu Cotización</CardTitle>
              <CardDescription className="text-base">
                Completa el formulario y un asesor se pondrá en contacto contigo en menos de 24 horas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre completo *</Label>
                    <Input id="name" placeholder="Juan Pérez" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">Empresa *</Label>
                    <Input id="company" placeholder="Terminal de Transporte XYZ" required />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" placeholder="juan@empresa.com" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Teléfono *</Label>
                    <Input id="phone" type="tel" placeholder="+57 300 123 4567" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fleet-size">Tamaño de flota</Label>
                  <Select>
                    <SelectTrigger id="fleet-size">
                      <SelectValue placeholder="Selecciona el tamaño de tu flota" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10">1-10 buses</SelectItem>
                      <SelectItem value="11-50">11-50 buses</SelectItem>
                      <SelectItem value="51-100">51-100 buses</SelectItem>
                      <SelectItem value="100+">Más de 100 buses</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Cuéntanos sobre tus necesidades</Label>
                  <Textarea
                    id="message"
                    placeholder="Describe qué módulos te interesan y cualquier requerimiento específico..."
                    rows={4}
                  />
                </div>

                <Button type="submit" className="w-full gap-2" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Enviando..." : "Solicitar Cotización"}
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
