# info.systemviewcol.com

Landing de SystemView: Next.js exportado como sitio estático (`out/`), servido por nginx en el stack
`/opt/SystemView/info` del servidor.

## Dónde está cada cosa

- `app/layout.tsx`: SEO (título, descripción, palabras clave, Open Graph) y datos estructurados (JSON-LD).
- `app/robots.ts`, `app/sitemap.ts`: robots.txt y sitemap.xml.
- `lib/sitio.ts`: contacto (correo, WhatsApp), enlace a la plataforma y endpoint de cotización.
- `lib/preguntas.ts`: preguntas frecuentes (página + FAQPage para Google).
- `components/`: una sección por archivo.
- `public/app/`: capturas de la aplicación con datos de demostración (sin datos de clientes).
- `public/clientes/`, `public/equipo/`: logos de empresas y fotos del equipo.

El formulario de cotización hace POST a `https://core.systemviewcol.com/api/publico/cotizacion`
(Core): llega por Telegram al bot del servidor.

## Probar

    npm ci && npx next build    # deja el sitio en out/
    npx serve out               # o cualquier servidor estático

## Desplegar

Merge a `main` → GitHub Actions construye `ghcr.io/keevdev/systemview-info:<sha>` y corre
`sv-desplegar info <sha>` en el servidor (con reversa automática si el chequeo falla).
