import { Cloud, Printer, Smartphone, ShieldCheck } from "lucide-react"

const PILARES = [
  { i: Cloud, t: "Aplicación en la nube", d: "Se usa desde el navegador, en cualquier computador. Sin servidores en tu oficina, sin instalaciones y con copias de seguridad diarias.", c: "from-violeta-1 to-violeta-2" },
  { i: Smartphone, t: "También en el celular", d: "Se instala como app en el celular. Despachadores, conductores y gerencia consultan y trabajan desde donde estén.", c: "from-cielo to-[#00c6fb]" },
  { i: Printer, t: "Imprime en la taquilla", d: "Tiquetes y planillas en impresora térmica, conectada al computador o por Bluetooth al celular.", c: "from-[#11998e] to-[#38ef7d]" },
  { i: ShieldCheck, t: "Cumple la norma", d: "Factura electrónica ante la DIAN y reportes a la Superintendencia de Transporte desde la misma operación.", c: "from-[#2c3e50] to-[#4b6584]" },
]

export function QueEs() {
  return (
    <section id="plataforma" className="bg-fondo py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-marca-claro">¿Qué es SystemView?</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-noche-900 md:text-4xl">Una sola aplicación para toda la operación del transporte</h2>
          <p className="mt-5 text-lg text-slate-600">
            Del tiquete al cierre de caja: la taquilla vende, el despachador saca los vehículos, la factura electrónica sale sola y la gerencia ve
            todo en tiempo real. Todo con el mismo usuario, en el computador o en el celular.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILARES.map(({ i: Icono, t, d, c }) => (
            <article key={t} className="rounded-2xl border border-borde bg-white p-6 shadow-sm transition-colors hover:border-marca-claro">
              <span className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${c} text-white shadow-md`}><Icono className="h-6 w-6" /></span>
              <h3 className="mt-5 text-lg font-semibold text-noche-900">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
