import { Check } from "lucide-react"

const INTEGRACIONES = [
  { t: "Siigo · DIAN", d: "Factura electrónica de tiquetes, recibos y notas crédito, con clientes y productos sincronizados." },
  { t: "Superintendencia de Transporte", d: "Envío de despachos y alistamientos al integrador de la Supertransporte." },
  { t: "Bold", d: "Pagos con código QR en la taquilla, identificados por datáfono y conciliados con la venta." },
  { t: "GPS Avanti", d: "Posición, historial y kilometraje de la flota dentro de SystemView." },
  { t: "Telegram", d: "Avisos de la operación al celular de quien los necesita." },
  { t: "Impresoras térmicas", d: "Impresión directa desde el computador (QZ Tray) o por Bluetooth desde el celular." },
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
    <section id="integraciones" className="bg-fondo py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-marca-claro">Integraciones</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-noche-900 md:text-4xl">Conectado con lo que ya usas</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {INTEGRACIONES.map(({ t, d }) => (
              <article key={t} className="rounded-2xl border border-borde bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-marca">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{d}</p>
              </article>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-marca-claro">Beneficios</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-noche-900 md:text-4xl">Lo que cambia en tu operación</h2>
          <ul className="mt-8 space-y-4">
            {BENEFICIOS.map((b) => (
              <li key={b} className="flex gap-3 rounded-2xl border border-borde bg-white p-4 shadow-sm">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#11998e] to-[#38ef7d] text-white"><Check className="h-4 w-4" /></span>
                <span className="text-slate-700">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
