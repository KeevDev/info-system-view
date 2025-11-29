import Link from "next/link"
import { Bus, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Bus className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">SystemView</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              La plataforma líder en gestión de terminales de transporte en Colombia. Proveedor tecnológico certificado
              por la Superintendencia de Transporte.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Módulos</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#modulos" className="hover:text-foreground">
                  Venta de Tiquetes
                </Link>
              </li>
              <li>
                <Link href="#modulos" className="hover:text-foreground">
                  Rodamiento
                </Link>
              </li>
              <li>
                <Link href="#modulos" className="hover:text-foreground">
                  Recaudo
                </Link>
              </li>
              <li>
                <Link href="#modulos" className="hover:text-foreground">
                  Módulo de Taller
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Empresa</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#beneficios" className="hover:text-foreground">
                  Beneficios
                </Link>
              </li>
              <li>
                <Link href="#integraciones" className="hover:text-foreground">
                  Integraciones
                </Link>
              </li>
              <li>
                <Link href="#cotizacion" className="hover:text-foreground">
                  Cotización
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground">
                  Soporte
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Contacto</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:info@transportpro.com" className="hover:text-foreground">
                  info@transportpro.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+573001234567" className="hover:text-foreground">
                  +57 300 123 4567
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Bogotá, Colombia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} SystemView. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
