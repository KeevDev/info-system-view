"use client"

import { motion } from "framer-motion"
import { Bus } from "lucide-react"
import { useEffect, useState } from "react"

interface BusConfig {
  id: number
  startX: string
  startY: string
  endX: string
  endY: string
  duration: number
  delay: number
  size: number
  rotation: number
  opacity: number
}

function generateRandomBus(id: number): BusConfig {
  const directions = [
    // Izquierda a derecha
    {
      startX: "-10%",
      endX: "110%",
      startY: `${Math.random() * 80 + 10}%`,
      endY: `${Math.random() * 80 + 10}%`,
      rotation: 0,
    },
    // Derecha a izquierda
    {
      startX: "110%",
      endX: "-10%",
      startY: `${Math.random() * 80 + 10}%`,
      endY: `${Math.random() * 80 + 10}%`,
      rotation: 180,
    },
    // Diagonal arriba-derecha
    {
      startX: "-10%",
      endX: "110%",
      startY: `${Math.random() * 50 + 40}%`,
      endY: `${Math.random() * 30}%`,
      rotation: -20,
    },
    // Diagonal abajo-derecha
    {
      startX: "-10%",
      endX: "110%",
      startY: `${Math.random() * 30}%`,
      endY: `${Math.random() * 50 + 40}%`,
      rotation: 20,
    },
  ]

  const direction = directions[Math.floor(Math.random() * directions.length)]

  return {
    id,
    startX: direction.startX,
    startY: direction.startY,
    endX: direction.endX,
    endY: direction.endY,
    duration: Math.random() * 15 + 10, // 10-25 segundos
    delay: Math.random() * 5, // 0-5 segundos de delay inicial
    size: Math.random() * 30 + 40, // 40-70px
    rotation: direction.rotation,
    opacity: Math.random() * 0.4 + 0.3, // 0.3-0.7 opacidad
  }
}

export function AnimatedBuses() {
  const [buses, setBuses] = useState<BusConfig[]>([])

  useEffect(() => {
    const initialBuses = Array.from({ length: 12 }, (_, i) => generateRandomBus(i))
    setBuses(initialBuses)

    // Regenerar buses cada cierto tiempo para mantener variedad
    const interval = setInterval(() => {
      setBuses((prev) => {
        const newBuses = [...prev]
        const randomIndex = Math.floor(Math.random() * newBuses.length)
        newBuses[randomIndex] = generateRandomBus(randomIndex)
        return newBuses
      })
    }, 6000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      {buses.map((bus) => (
        <motion.div
          key={bus.id}
          initial={{ x: bus.startX, y: bus.startY }}
          animate={{ x: bus.endX, y: bus.endY }}
          transition={{
            duration: bus.duration,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
            delay: bus.delay,
            repeatDelay: Math.random() * 3 + 1,
          }}
          className="absolute"
          style={{
            rotate: bus.rotation,
            opacity: bus.opacity,
          }}
        >
          <Bus
            className="text-primary dark:text-primary/90 drop-shadow-lg"
            style={{ width: bus.size, height: bus.size }}
          />
        </motion.div>
      ))}
    </div>
  )
}
