"use client"

import { useState } from "react"
import { Navegador, Telefono } from "./marcos"

const PANTALLAS = [
  { id: "venta_ruta", t: "Venta de tiquetes", ruta: "/VentaTickets/venta", d: "Los servicios en terminal de cada ruta con su ocupación, hora de salida y retrasos. Vender es tocar el vehículo y elegir el destino." },
  { id: "venta", t: "Rutas del día", ruta: "/VentaTickets/venta", d: "Todas las rutas de la taquilla de un vistazo, con los servicios que esperan salir y los que van con retraso." },
  { id: "facturas", t: "Facturas", ruta: "/facturas/factura", d: "Cada tiquete con su factura electrónica: filtros por fecha, planilla y estado, reimpresión y exportación a Excel." },
  { id: "consolidado", t: "Cierre de caja", ruta: "/consolidado/consolidado", d: "El consolidado de despachadores por taquilla: planillas, pasajeros, conceptos y el total a entregar." },
  { id: "inicio", t: "Inicio", ruta: "/home/welcome", d: "Cada usuario ve sus accesos más usados y solo los módulos de su cargo." },
]

export function Galeria() {
  const [sel, setSel] = useState(PANTALLAS[0])
  return (
    <section id="app" className="fondo-noche relative overflow-hidden py-24 text-white">
      <div className="rejilla absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cielo">Así se ve SystemView</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Pantallas reales de la aplicación</h2>
          <p className="mt-5 text-lg text-white/70">Datos de demostración. Lo mismo en el computador de la taquilla y en el celular.</p>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Pantallas de la aplicación">
          {PANTALLAS.map((p) => (
            <button key={p.id} type="button" role="tab" aria-selected={sel.id === p.id} onClick={() => setSel(p)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${sel.id === p.id ? "bg-white text-noche-900" : "bg-white/10 text-white/80 hover:bg-white/15"}`}>
              {p.t}
            </button>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-white/75">{sel.d}</p>
        <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-[1fr_260px]">
          <Navegador key={sel.id + "e"} src={`/app/${sel.id}-escritorio.webp`} alt={`${sel.t} en SystemView (computador)`} ruta={sel.ruta} />
          <Telefono key={sel.id + "m"} src={`/app/${sel.id}-movil.webp`} alt={`${sel.t} en SystemView (celular)`} className="mx-auto w-56 lg:w-full" />
        </div>
      </div>
    </section>
  )
}
