import Image from "next/image"

const EMPRESAS = [
  ["cootranscien", "Cootranscien"],
  ["coomoquin", "Coomoquin"],
  ["intratec", "Intratec"],
  ["nuevo-rapido-quindio", "Nuevo Rápido Quindío"],
  ["expreso-cafetero", "Expreso Cafetero"],
  ["tax-paramo", "Tax Páramo"],
  ["expreso-alcala", "Expreso Alcalá"],
]

// Carrusel continuo de empresas que trabajan con SystemView (se detiene al pasar el mouse).
export function Clientes() {
  const fila = [...EMPRESAS, ...EMPRESAS]
  return (
    <section id="clientes" className="border-b border-borde bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-marca-claro">Empresas que confían en SystemView</p>
        <h2 className="mt-2 text-center text-2xl font-bold text-noche-900 md:text-3xl">Operan todos los días con nuestra plataforma</h2>
      </div>
      <div className="bordes-difusos mt-10 overflow-hidden">
        <ul className="desfile flex w-max gap-6">
          {fila.map(([slug, nombre], i) => (
            <li key={i} className="flex h-28 w-56 shrink-0 items-center justify-center rounded-2xl border border-borde bg-white p-3 transition-colors hover:border-marca-claro" aria-hidden={i >= EMPRESAS.length}>
              <Image src={`/clientes/${slug}.webp`} alt={i < EMPRESAS.length ? `Logo de ${nombre}` : ""} width={320} height={160} className="h-full w-auto object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
