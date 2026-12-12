import { Bell, Bus, ChartColumn, ClipboardCheck, CreditCard, FileText, Headset, MapPinned, RefreshCw, Ticket, Wallet, Wrench } from "lucide-react"

const MODULOS = [
  { i: Ticket, t: "Venta de tiquetes", d: "Venta rápida por ruta y tramo, control de cupos, tarifas por punto intermedio e impresión inmediata." },
  { i: FileText, t: "Facturación electrónica", d: "Cada tiquete sale como factura electrónica DIAN a través de Siigo, con CUFE y QR en segundos." },
  { i: RefreshCw, t: "Rodamiento y despacho", d: "Turnos, intervalos de salida, planillas de viaje y confirmación de llegadas por ruta y taquilla." },
  { i: Wallet, t: "Recaudos y cierre de caja", d: "Consolidado por despachador y taquilla, conceptos descontados al conductor y cuadre del día." },
  { i: ClipboardCheck, t: "Alistamientos y Supertransporte", d: "Alistamiento diario, inspecciones, mantenimientos y novedades reportados al Vigía 2 de la Supertransporte." },
  { i: Wrench, t: "Mantenimiento y taller", d: "Preventivo y correctivo, órdenes de trabajo, facturación del taller e historial por vehículo." },
  { i: Bus, t: "Vehículos y documentos", d: "SOAT, técnico-mecánica, tarjeta de operación y pólizas con alertas antes de que venzan." },
  { i: MapPinned, t: "GPS y kilometraje", d: "Historial de recorridos, puntos de control y kilometraje para programar el mantenimiento." },
  { i: ChartColumn, t: "Informes y tablero", d: "Ventas, ocupación, recaudo y despachos del día anterior o de cualquier rango, exportables a Excel." },
  { i: CreditCard, t: "Pagos con QR", d: "Cobro con código QR de Bold en la taquilla, conciliado con la venta." },
  { i: Bell, t: "Avisos en el celular", d: "Notificaciones por Telegram y en la aplicación: vencimientos, novedades y alertas de la operación." },
  { i: Headset, t: "Soporte dentro de la app", d: "Mesa de ayuda con chat, tutoriales guiados en cada pantalla y acompañamiento de nuestro equipo." },
]

export function Modulos() {
  return (
    <section id="modulos" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-marca-claro">Módulos</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-noche-900 md:text-4xl">Todo lo que necesita una terminal de transporte</h2>
          <p className="mt-5 text-lg text-slate-600">Se activan según tu operación: empieza con la venta de tiquetes y suma módulos cuando los necesites.</p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MODULOS.map(({ i: Icono, t, d }) => (
            <article key={t} className="group flex gap-4 rounded-2xl border border-borde bg-white p-5 transition-colors hover:border-marca-claro">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf3fb] text-marca transition-colors group-hover:bg-marca group-hover:text-white"><Icono className="h-5 w-5" /></span>
              <div>
                <h3 className="font-semibold text-noche-900">{t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{d}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
