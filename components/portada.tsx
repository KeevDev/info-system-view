import { ArrowRight, BadgeCheck, LogIn, MessageCircle } from "lucide-react"
import { Carretera } from "./bus"
import { Navegador, Telefono } from "./marcos"
import { SITIO, enlaceWhatsapp } from "@/lib/sitio"

export function Portada() {
  return (
    <section className="fondo-noche relative overflow-hidden pb-44 pt-28 text-white md:pt-36">
      <div className="rejilla absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 lg:grid-cols-[1.05fr_1fr] lg:px-8">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/85">
            <BadgeCheck className="h-4 w-4 text-cielo" /> Software colombiano para el transporte de pasajeros
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl xl:text-6xl">
            La plataforma para tu <span className="texto-degradado">terminal y empresa de transporte</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            <strong className="font-semibold text-white">SystemView</strong> es una aplicación web, en la nube, para vender tiquetes, despachar vehículos, facturar
            electrónicamente y cuadrar la caja. Funciona en el computador de la taquilla y en el celular, sin instalar nada.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contacto" className="btn-principal inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold">
              Solicitar una demo <ArrowRight className="h-4 w-4" />
            </a>
            <a href={SITIO.plataforma} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 font-semibold transition-colors hover:bg-white/10">
              <LogIn className="h-4 w-4" /> Ingresar a la plataforma
            </a>
          </div>
          <a href={enlaceWhatsapp()} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
            <MessageCircle className="h-4 w-4 text-[#25d366]" /> ¿Prefieres hablar ya? Escríbenos al WhatsApp {SITIO.whatsappVisible}
          </a>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
            <li>✓ Factura electrónica DIAN</li><li>✓ Reporte al Vigía 2 (Supertransporte)</li><li>✓ En el celular</li>
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-2xl pb-20 pl-10 lg:max-w-none lg:pl-16">
          <Navegador src="/app/venta_ruta-escritorio.webp" alt="Pantalla de venta de tiquetes de SystemView con los servicios en terminal de una ruta" ruta="/VentaTickets/venta" prioridad className="flotar" />
          <div className="absolute bottom-0 left-0 w-[28%] max-w-[190px]">
            <Telefono src="/app/venta-movil.webp" alt="Venta de tiquetes de SystemView en el celular" />
          </div>
        </div>
      </div>
      <Carretera />
    </section>
  )
}
