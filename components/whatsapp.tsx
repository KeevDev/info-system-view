import { MessageCircle } from "lucide-react"
import { enlaceWhatsapp } from "@/lib/sitio"

export function WhatsappFlotante() {
  return (
    <a href={enlaceWhatsapp()} target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/25 transition-transform hover:scale-105">
      <MessageCircle className="h-7 w-7" />
    </a>
  )
}
