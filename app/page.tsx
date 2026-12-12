import { Encabezado } from "@/components/encabezado"
import { Portada } from "@/components/portada"
import { Clientes } from "@/components/clientes"
import { QueEs } from "@/components/que-es"
import { Modulos } from "@/components/modulos"
import { Galeria } from "@/components/galeria"
import { Integraciones } from "@/components/integraciones"
import { Nosotros } from "@/components/nosotros"
import { Preguntas } from "@/components/preguntas"
import { Contacto } from "@/components/contacto"
import { Pie } from "@/components/pie"
import { WhatsappFlotante } from "@/components/whatsapp"

export default function Inicio() {
  return (
    <>
      <Encabezado />
      <main>
        <Portada />
        <Clientes />
        <QueEs />
        <Modulos />
        <Galeria />
        <Integraciones />
        <Nosotros />
        <Preguntas />
        <Contacto />
      </main>
      <Pie />
      <WhatsappFlotante />
    </>
  )
}
