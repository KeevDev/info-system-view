"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { LogIn, Menu, X } from "lucide-react"
import { Marca } from "./marca"
import { SITIO } from "@/lib/sitio"

const ENLACES = [
  ["#plataforma", "Plataforma"],
  ["#modulos", "Módulos"],
  ["#integraciones", "Integraciones"],
  ["#nosotros", "Quiénes somos"],
  ["#contacto", "Contacto"],
]

export function Encabezado() {
  const [abierto, setAbierto] = useState(false)
  const [bajo, setBajo] = useState(false)
  useEffect(() => {
    const f = () => setBajo(window.scrollY > 24)
    f(); window.addEventListener("scroll", f, { passive: true })
    return () => window.removeEventListener("scroll", f)
  }, [])
  const claro = !bajo && !abierto

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${claro ? "bg-transparent" : "bg-white/95 shadow-sm backdrop-blur"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-18 lg:px-8">
        <Link href="/" aria-label="SystemView, inicio"><Marca claro={claro} /></Link>
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Principal">
          {ENLACES.map(([h, t]) => (
            <a key={h} href={h} className={`whitespace-nowrap text-sm font-medium transition-colors ${claro ? "text-white/80 hover:text-white" : "text-slate-600 hover:text-marca"}`}>{t}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contacto" className={`hidden whitespace-nowrap rounded-lg border px-4 py-2 text-sm font-semibold transition-colors md:inline-flex ${claro ? "border-white/30 text-white hover:bg-white/10" : "border-borde text-marca hover:border-marca-claro"}`}>
            Solicitar demo
          </a>
          <a href={SITIO.plataforma} className="btn-principal inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold">
            <LogIn className="h-4 w-4" /> <span className="hidden sm:inline">Ingresar a la plataforma</span><span className="sm:hidden">Ingresar</span>
          </a>
          <button type="button" onClick={() => setAbierto(!abierto)} className={`rounded-lg p-2 xl:hidden ${claro ? "text-white" : "text-marca"}`} aria-label={abierto ? "Cerrar menú" : "Abrir menú"} aria-expanded={abierto}>
            {abierto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {abierto && (
        <nav className="border-t border-borde bg-white px-4 pb-4 xl:hidden" aria-label="Menú móvil">
          {ENLACES.map(([h, t]) => (
            <a key={h} href={h} onClick={() => setAbierto(false)} className="block border-b border-slate-100 py-3 font-medium text-slate-700">{t}</a>
          ))}
          <a href="#contacto" onClick={() => setAbierto(false)} className="mt-3 block rounded-lg border border-borde py-2.5 text-center font-semibold text-marca">Solicitar demo</a>
        </nav>
      )}
    </header>
  )
}
