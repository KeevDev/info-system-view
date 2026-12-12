/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sitio estático: `next build` deja todo en out/ y lo sirve nginx (ver Dockerfile).
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
}

export default nextConfig
