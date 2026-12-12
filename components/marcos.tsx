import Image from "next/image"
import { Lock } from "lucide-react"

// Marco de navegador para las capturas de escritorio.
export function Navegador({ src, alt, ruta, prioridad = false, className = "" }: { src: string; alt: string; ruta: string; prioridad?: boolean; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-xl border border-white/10 bg-white shadow-2xl shadow-black/40 ${className}`}>
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-white px-3 py-1 text-[11px] text-slate-500"><Lock className="h-3 w-3 shrink-0 text-[#11998e]" /><span className="truncate">systemviewcol.com{ruta}</span></span>
      </div>
      <Image src={src} alt={alt} width={1600} height={1000} className="block h-auto w-full" priority={prioridad} sizes="(min-width: 1024px) 760px, 100vw" />
    </figure>
  )
}

// Marco de celular para las capturas móviles.
export function Telefono({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`relative rounded-[2.2rem] border-[6px] border-[#0b1626] bg-[#0b1626] shadow-2xl shadow-black/50 ${className}`}>
      <span className="absolute left-1/2 top-1.5 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-[#0b1626]" />
      <Image src={src} alt={alt} width={585} height={1266} className="block h-auto w-full rounded-[1.75rem]" sizes="260px" />
    </figure>
  )
}
