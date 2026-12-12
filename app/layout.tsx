import type { Metadata, Viewport } from "next"
import { Poppins } from "next/font/google"
import { SITIO } from "@/lib/sitio"
import { PREGUNTAS } from "@/lib/preguntas"
import "./globals.css"

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-poppins", display: "swap" })

const TITULO = "SystemView | Software para terminales y empresas de transporte en Colombia"
const DESCRIPCION =
  "SystemView (System View) es la plataforma web para terminales y empresas de transporte: venta de tiquetes, rodamiento y despacho, facturación electrónica DIAN con Siigo, recaudos, mantenimiento y Supertransporte."

export const metadata: Metadata = {
  metadataBase: new URL(SITIO.url),
  title: { default: TITULO, template: "%s | SystemView" },
  description: DESCRIPCION,
  applicationName: "SystemView",
  keywords: [
    "SystemView", "System View", "Sistem View", "Systemview", "Sistema View", "systemviewcol",
    "software para terminales de transporte", "plataforma para terminales de transporte",
    "software de transporte intermunicipal", "venta de tiquetes de bus", "sistema de tiquetería",
    "rodamiento de vehículos", "despacho de buses", "planilla de viaje", "facturación electrónica de tiquetes",
    "factura electrónica transporte Siigo", "Supertransporte alistamiento", "software para cooperativas de transporte",
    "software para empresas de transporte Colombia", "recaudo transporte", "cierre de caja taquilla",
    "Vigía 2", "Vigia 2 Supertransporte", "reporte Vigía 2 alistamientos", "aliado tecnológico Supertransporte", "integración Siigo transporte", "software transporte Supertransporte", "pagos QR Bold taquilla", "GPS para buses",
  ],
  authors: [{ name: "SystemView" }],
  creator: "SystemView",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "/",
    siteName: "SystemView",
    title: TITULO,
    description: DESCRIPCION,
    images: [{ url: "/og-systemview.jpg", width: 1200, height: 630, alt: "SystemView, plataforma para terminales de transporte" }],
  },
  twitter: { card: "summary_large_image", title: TITULO, description: DESCRIPCION, images: ["/og-systemview.jpg"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  category: "software",
}

export const viewport: Viewport = { themeColor: "#011d3b", width: "device-width", initialScale: 1 }

// Datos estructurados (Google): organización, sitio, la aplicación y preguntas frecuentes.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITIO.url}/#organizacion`,
      name: "SystemView",
      alternateName: ["System View", "Sistem View", "Systemview", "SystemView Colombia"],
      url: SITIO.url,
      logo: `${SITIO.url}/logo-systemview.png`,
      email: SITIO.correo,
      areaServed: "CO",
      contactPoint: [{ "@type": "ContactPoint", telephone: "+57 315 590 9241", contactType: "sales", areaServed: "CO", availableLanguage: "es" }],
      founder: { "@type": "Person", name: "William Ruiz", jobTitle: "CEO" },
      employee: [
        { "@type": "Person", name: "William Ruiz", jobTitle: "CEO" },
        { "@type": "Person", name: "Kevin Serna", jobTitle: "Desarrollador y líder técnico" },
        { "@type": "Person", name: "Felipe Restrepo", jobTitle: "Soporte técnico" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITIO.url}/#sitio`,
      url: SITIO.url,
      name: "SystemView",
      alternateName: ["System View", "Sistem View"],
      inLanguage: "es-CO",
      publisher: { "@id": `${SITIO.url}/#organizacion` },
    },
    {
      "@type": "SoftwareApplication",
      name: "SystemView",
      alternateName: "System View",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Software para terminales y empresas de transporte",
      operatingSystem: "Web, Android, iOS, Windows",
      url: "https://systemviewcol.com",
      description: DESCRIPCION,
      inLanguage: "es",
      screenshot: [`${SITIO.url}/app/venta_ruta-escritorio.webp`, `${SITIO.url}/app/venta-movil.webp`],
      featureList: [
        "Venta de tiquetes con impresión térmica",
        "Facturación electrónica DIAN con Siigo",
        "Rodamiento, despacho y planillas de viaje",
        "Recaudos y cierre de caja",
        "Reporte al Vigía 2 de la Supertransporte: alistamientos, despachos, llegadas, mantenimientos y novedades",
        "Control de documentos de vehículos con alertas de vencimiento",
        "Mantenimiento preventivo y órdenes de trabajo",
        "Rastreo GPS e informes",
      ],
      offers: { "@type": "Offer", availability: "https://schema.org/InStock", areaServed: "CO", url: `${SITIO.url}/#contacto` },
      publisher: { "@id": `${SITIO.url}/#organizacion` },
    },
    {
      "@type": "FAQPage",
      mainEntity: PREGUNTAS.map((q) => ({ "@type": "Question", name: q.p, acceptedAnswer: { "@type": "Answer", text: q.r } })),
    },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO" className={poppins.variable}>
      <body className="font-sans">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
