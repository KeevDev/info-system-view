import { ChevronDown } from "lucide-react"
import { PREGUNTAS } from "@/lib/preguntas"

export function Preguntas() {
  return (
    <section id="preguntas" className="bg-fondo py-24">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-marca-claro">Preguntas frecuentes</p>
        <h2 className="mt-3 text-center text-3xl font-bold tracking-tight text-noche-900 md:text-4xl">Lo que más nos preguntan</h2>
        <div className="mt-10 space-y-3">
          {PREGUNTAS.map((q, i) => (
            <details key={q.p} className="group rounded-2xl border border-borde bg-white p-5 shadow-sm open:border-marca-claro" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-noche-900">
                {q.p}<ChevronDown className="h-5 w-5 shrink-0 text-marca-claro transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 leading-relaxed text-slate-600">{q.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
