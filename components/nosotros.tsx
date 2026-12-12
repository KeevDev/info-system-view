import Image from "next/image"
import { Code2 } from "lucide-react"

const EQUIPO = [
  { n: "William Ruiz", c: "CEO", d: "Dirige SystemView y la relación con las empresas de transporte. Conoce la operación de una terminal desde adentro.", foto: "/equipo/william-ruiz.webp" },
  { n: "Kevin Serna", c: "Desarrollador y líder técnico", d: "Diseña y construye la plataforma: venta, facturación electrónica, integraciones y la infraestructura que la mantiene en línea.", foto: null },
  { n: "Felipe Restrepo", c: "Soporte técnico", d: "Acompaña a cada empresa en la puesta en marcha, capacita a los equipos y resuelve el día a día.", foto: "/equipo/felipe-restrepo.webp" },
]

export function Nosotros() {
  return (
    <section id="nosotros" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-marca-claro">Quiénes somos</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-noche-900 md:text-4xl">Nacimos dentro del transporte</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              SystemView se construyó junto a empresas de transporte de pasajeros del Eje Cafetero, resolviendo problemas reales de la taquilla, el
              despacho y la caja. Por eso cada pantalla está pensada para quien la usa todos los días.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Somos un equipo pequeño y cercano: cuando escribes, te responde alguien que conoce tu operación.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {EQUIPO.map((p) => (
              <article key={p.n} className="rounded-2xl border border-borde bg-white p-8 text-center shadow-sm transition-colors hover:border-marca-claro">
                <div className="mx-auto h-32 w-32 overflow-hidden rounded-full bg-gradient-to-br from-violeta-1 to-violeta-2 p-1 shadow-md">
                  {p.foto ? (
                    <Image src={p.foto} alt={`${p.n}, ${p.c} de SystemView`} width={400} height={400} className="h-full w-full rounded-full object-cover" />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center rounded-full bg-noche-800 text-white" role="img" aria-label={`${p.n}, ${p.c} de SystemView`}><Code2 className="h-11 w-11" /></span>
                  )}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-noche-900">{p.n}</h3>
                <p className="mt-1 inline-block rounded-full bg-[#eaf3fb] px-3 py-0.5 text-xs font-semibold text-marca">{p.c}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{p.d}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
