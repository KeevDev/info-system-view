import Image from "next/image"

// Logo de SystemView: el ojo + "SystemVIEW" como en el logo oficial.
export function Marca({ claro = false, className = "" }: { claro?: boolean; className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <Image src={claro ? "/logo-ojo-blanco.png" : "/logo-ojo.png"} alt="" width={327} height={199} className="h-8 w-auto sm:h-9" priority />
      <span className={`text-lg font-bold sm:text-[1.35rem] leading-none tracking-tight ${claro ? "text-white" : "text-marca"}`}>
        System<span className={claro ? "text-cielo" : "text-marca-claro"}>VIEW</span>
      </span>
    </span>
  )
}
