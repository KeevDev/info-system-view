// Datos del sitio en un solo lugar (contacto, enlaces, SEO).
export const SITIO = {
  url: "https://info.systemviewcol.com",
  plataforma: "https://systemviewcol.com/login",
  nombre: "SystemView",
  correo: "gerenciacootranscien@gmail.com",
  whatsapp: "573155909241",
  whatsappVisible: "315 590 9241",
  // Formulario de cotización → Core (avisa al bot del servidor).
  cotizacionApi: "https://core.systemviewcol.com/api/publico/cotizacion",
}

export const enlaceWhatsapp = (texto = "Hola, quiero información de SystemView para mi empresa de transporte.") =>
  `https://wa.me/${SITIO.whatsapp}?text=${encodeURIComponent(texto)}`
