import { LogIn, Mail, MessageCircle } from "lucide-react"
import { Marca } from "./marca"
import { SITIO, enlaceWhatsapp } from "@/lib/sitio"

export function Pie() {
  return (
    <footer className="bg-noche-950 text-white/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Marca claro />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            SystemView (System View) es la plataforma para terminales y empresas de transporte de pasajeros en Colombia: venta de tiquetes,
            rodamiento, facturación electrónica, recaudos y mantenimiento.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white">Explora</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#plataforma" className="hover:text-white">Qué es SystemView</a></li>
            <li><a href="#modulos" className="hover:text-white">Módulos</a></li>
            <li><a href="#app" className="hover:text-white">Pantallas</a></li>
            <li><a href="#integraciones" className="hover:text-white">Integraciones</a></li>
            <li><a href="#clientes" className="hover:text-white">Clientes</a></li>
            <li><a href="#nosotros" className="hover:text-white">Quiénes somos</a></li>
            <li><a href="#preguntas" className="hover:text-white">Preguntas frecuentes</a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white">Contacto</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a href={enlaceWhatsapp()} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-white"><MessageCircle className="h-4 w-4" /> WhatsApp {SITIO.whatsappVisible}</a></li>
            <li><a href={`mailto:${SITIO.correo}`} className="inline-flex items-center gap-2 break-all hover:text-white"><Mail className="h-4 w-4 shrink-0" /> {SITIO.correo}</a></li>
            <li><a href={SITIO.plataforma} className="inline-flex items-center gap-2 font-semibold text-cielo hover:text-white"><LogIn className="h-4 w-4" /> Ingresar a la plataforma</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">© {new Date().getFullYear()} SystemView · Colombia</div>
    </footer>
  )
}
