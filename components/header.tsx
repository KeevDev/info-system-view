import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Bus } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Bus className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">SystemView</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="#modulos"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Módulos
          </Link>
          <Link
            href="#integraciones"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Integraciones
          </Link>
          <Link
            href="#beneficios"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Beneficios
          </Link>
          <Link
            href="#contacto"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Contacto
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild className="hidden md:inline-flex">
            <Link href="#cotizacion">Solicitar Cotización</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
