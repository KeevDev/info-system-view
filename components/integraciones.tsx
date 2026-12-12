import Image from "next/image"
import { Check, Printer } from "lucide-react"

type Integracion = { t: string; d: string; logo?: string; ancho?: number; alto?: number; texto?: React.ReactNode }

// Con quién está conectado SystemView. Los logos son de cada marca (uso solo para identificarlas).
const SUPER = {
  t: "Superintendencia de Transporte · Vigía 2",
  d: "SystemView, con su aliado tecnológico reconocido por la Supertransporte, reporta al Vigía 2: alistamientos, despachos y llegadas, mantenimientos preventivos y correctivos, y novedades. Además lleva el control de documentos de los vehículos (SOAT, tarjetas de operación y pólizas) con alertas de vencimiento.",
  puntos: ["Alistamientos", "Despachos y llegadas", "Mantenimientos preventivos y correctivos", "Novedades", "SOAT, tarjetas de operación y pólizas"],
}

const INTEGRACIONES: Integracion[] = [
  { t: "Siigo · DIAN", d: "Factura electrónica de tiquetes, recibos y notas crédito ante la DIAN por Siigo; el tiquete muestra el CUFE y el QR en segundos.", logo: "/integraciones/siigo.svg", ancho: 750, alto: 750 },
  { t: "Bold", d: "Cobro con código QR en la taquilla, identificado por datáfono y conciliado con la venta.", texto: <span className="text-3xl font-extrabold tracking-tight text-[#121e6c]">bold<span className="text-[#ee424e]">.</span></span> },
  { t: "GPS Avanti", d: "Posición, historial de recorridos y kilometraje de la flota dentro de SystemView.", texto: <span className="text-2xl font-bold text-marca">Avanti <span className="font-semibold text-marca-claro">GPS</span></span> },
  { t: "Telegram", d: "Avisos de la operación al celular: vencimientos, novedades, alertas y solicitudes.", logo: "/integraciones/telegram.svg", ancho: 24, alto: 24 },
  { t: "WhatsApp", d: "La planilla de viaje le llega al conductor por WhatsApp desde la misma pantalla.", logo: "/integraciones/whatsapp.svg", ancho: 24, alto: 24 },
  { t: "Impresoras térmicas", d: "Impresión directa desde el computador (QZ Tray) o por Bluetooth desde el celular.", texto: <span className="inline-flex items-center gap-2 text-2xl font-bold text-noche-800"><Printer className="h-8 w-8 text-marca-claro" /> QZ Tray</span> },
]

const BENEFICIOS = [
  "Menos filas en la taquilla: el tiquete y la factura salen en el mismo paso",
  "La caja cuadra con lo vendido: cada peso tiene su planilla y su despachador",
  "Los vehículos no salen con documentos vencidos",
  "La gerencia ve la operación del día sin esperar informes",
  "Cada usuario ve solo lo que le corresponde según su cargo",
  "Soporte de personas que conocen la operación de una terminal",
]

export function Integraciones() {
  return (
    <>
      <section id="integraciones" className="bg-fondo py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-marca-claro">Integraciones</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-noche-900 md:text-4xl">Conectado con las entidades y herramientas que ya usas</h2>
            <p className="mt-5 text-lg text-slate-600">SystemView habla directamente con la facturación, los entes de control, los pagos y el GPS. Sin digitar dos veces.</p>
          </div>
          <article className="mt-14 grid grid-cols-1 items-center gap-8 rounded-2xl border border-marca-claro/40 bg-white p-6 shadow-sm md:grid-cols-[260px_1fr] md:p-8">
            <div className="flex justify-center md:justify-start">
              <Image src="/integraciones/supertransporte.png" alt="Logo Vigilado Supertransporte" width={600} height={142} className="h-auto w-full max-w-[260px]" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-noche-900">{SUPER.t}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{SUPER.d}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {SUPER.puntos.map((p) => (
                  <li key={p} className="rounded-full bg-[#eaf3fb] px-3 py-1 text-xs font-semibold text-marca">{p}</li>
                ))}
              </ul>
            </div>
          </article>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INTEGRACIONES.map((x) => (
              <article key={x.t} className={`flex flex-col rounded-2xl border border-borde bg-white p-6 shadow-sm transition-colors hover:border-marca-claro`}>
                <div className="flex h-16 items-center">
                  {x.logo ? (
                    <Image src={x.logo} alt={`Logo de ${x.t}`} width={x.ancho} height={x.alto}
                      className={x.ancho === x.alto ? (x.t.startsWith("Siigo") ? "h-16 w-auto scale-[1.6] origin-left" : "h-12 w-12") : "h-11 w-auto max-w-full object-contain"} />
                  ) : x.texto}
                </div>
                <h3 className="mt-4 font-semibold text-noche-900">{x.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{x.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="beneficios" className="bg-white py-24">
        <div className="mx-auto max-w-5xl px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-marca-claro">Beneficios</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-noche-900 md:text-4xl">Lo que cambia en tu operación</h2>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
            {BENEFICIOS.map((b) => (
              <li key={b} className="flex gap-3 rounded-2xl border border-borde bg-white p-4 shadow-sm">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#11998e] to-[#38ef7d] text-white"><Check className="h-4 w-4" /></span>
                <span className="text-slate-700">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
