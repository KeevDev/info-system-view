"use client"

import { useState, type FormEvent } from "react"
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react"
import { SITIO, enlaceWhatsapp } from "@/lib/sitio"

const campo = "w-full rounded-lg border border-borde bg-white px-3.5 py-2.5 text-slate-800 outline-none transition-colors placeholder:text-slate-400 focus:border-marca-claro focus:ring-2 focus:ring-marca-claro/20"
const etiqueta = "mb-1.5 block text-sm font-semibold text-slate-600"

export function Contacto() {
  const [estado, setEstado] = useState<"listo" | "enviando" | "ok" | "error">("listo")
  const [mensaje, setMensaje] = useState("")

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const datos = Object.fromEntries(new FormData(e.currentTarget).entries())
    setEstado("enviando"); setMensaje("")
    try {
      const r = await fetch(SITIO.cotizacionApi, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(datos) })
      const j = await r.json().catch(() => ({}))
      if (r.ok && j.ok) { setEstado("ok"); setMensaje(j.message || "¡Gracias! Te contactaremos pronto."); return }
      setEstado("error"); setMensaje(j.message || "No pudimos enviar la solicitud. Escríbenos por WhatsApp.")
    } catch {
      setEstado("error"); setMensaje("No pudimos enviar la solicitud. Escríbenos por WhatsApp.")
    }
  }

  return (
    <section id="contacto" className="fondo-noche relative overflow-hidden py-24 text-white">
      <div className="rejilla absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 lg:grid-cols-[1fr_1.2fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cielo">Contacto</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Llevemos tu terminal a SystemView</h2>
          <p className="mt-5 text-lg text-white/75">Cuéntanos de tu empresa y te mostramos la plataforma con tus rutas. Sin compromiso.</p>
          <div className="mt-8 space-y-4">
            <a href={enlaceWhatsapp()} target="_blank" rel="noopener" className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#25d366] text-white"><MessageCircle className="h-6 w-6" /></span>
              <span><span className="block text-sm text-white/60">WhatsApp</span><span className="font-semibold">{SITIO.whatsappVisible}</span></span>
            </a>
            <a href={`mailto:${SITIO.correo}?subject=${encodeURIComponent("Información de SystemView")}`} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cielo to-[#00c6fb] text-white"><Mail className="h-6 w-6" /></span>
              <span className="min-w-0"><span className="block text-sm text-white/60">Correo</span><span className="block truncate font-semibold">{SITIO.correo}</span></span>
            </a>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 text-slate-800 shadow-2xl md:p-8">
          {estado === "ok" ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
              <CheckCircle2 className="h-16 w-16 text-[#11998e]" />
              <h3 className="mt-4 text-2xl font-bold text-noche-900">Solicitud enviada</h3>
              <p className="mt-2 max-w-sm text-slate-600">{mensaje}</p>
            </div>
          ) : (
            <form onSubmit={enviar} className="space-y-5">
              <h3 className="text-xl font-bold text-noche-900">Solicita una demo o cotización</h3>
              <div className="grid gap-5 sm:grid-cols-2">
                <div><label htmlFor="nombre" className={etiqueta}>Nombre completo</label><input id="nombre" name="nombre" required maxLength={120} autoComplete="name" className={campo} /></div>
                <div><label htmlFor="empresa" className={etiqueta}>Empresa</label><input id="empresa" name="empresa" required maxLength={150} autoComplete="organization" className={campo} /></div>
                <div><label htmlFor="email" className={etiqueta}>Correo</label><input id="email" name="email" type="email" required maxLength={150} autoComplete="email" className={campo} /></div>
                <div><label htmlFor="telefono" className={etiqueta}>Celular</label><input id="telefono" name="telefono" type="tel" required maxLength={30} pattern="[0-9+\-\s()]{7,30}" autoComplete="tel" className={campo} /></div>
              </div>
              <div>
                <label htmlFor="flota" className={etiqueta}>Tamaño de la flota</label>
                <select id="flota" name="flota" className={campo} defaultValue="">
                  <option value="">Selecciona una opción</option>
                  <option>1 a 10 vehículos</option><option>11 a 50 vehículos</option><option>51 a 100 vehículos</option><option>Más de 100 vehículos</option><option>Somos una terminal</option>
                </select>
              </div>
              <div><label htmlFor="mensaje" className={etiqueta}>¿Qué necesitas?</label><textarea id="mensaje" name="mensaje" rows={4} maxLength={2000} className={campo} placeholder="Rutas, taquillas, módulos que te interesan…" /></div>
              {/* Trampa para bots: las personas no la ven. */}
              <div className="hidden" aria-hidden="true"><label htmlFor="sitio_web">Sitio web</label><input id="sitio_web" name="sitio_web" tabIndex={-1} autoComplete="off" /></div>
              {estado === "error" && <p className="rounded-lg bg-[#fbeef0] px-4 py-3 text-sm text-[#8d222c]" role="alert">{mensaje}</p>}
              <button type="submit" disabled={estado === "enviando"} className="btn-principal inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold disabled:opacity-70">
                {estado === "enviando" ? "Enviando…" : "Enviar solicitud"} <Send className="h-4 w-4" />
              </button>
              <p className="text-center text-xs text-slate-500">Usamos tus datos solo para responder esta solicitud.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
