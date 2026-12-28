import path from "node:path"
import { fileURLToPath } from "node:url"

const projectRoot = path.dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  // El título, la descripción y la dirección canónica llegan siempre en el <head>: sin esto, en las páginas que se arman por pedido van
  // al final y los buscadores que no ejecutan JavaScript no los ven.
  htmlLimitedBots: /.*/,
  turbopack: {
    root: projectRoot,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.gstatic.com",
      },
      {
        protocol: "https",
        hostname: "commons.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "randomuser.me",
      },
      {
        protocol: "https",
        hostname: "cdn.simpleicons.org",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  // Trabajos a los que se les cambió la dirección desde el panel.
  async redirects() {
    const cambios = {
      "agua-viva-dashboard": "dashboard-administrativo-agua-viva",
      "rie-app-flutter": "app-de-turnos-odontologicos-rie-app",
    }
    return Object.entries(cambios).flatMap(([antes, ahora]) =>
      ["/trabajos", "/en/portfolio"].map((carpeta) => ({
        source: `${carpeta}/${antes}`,
        destination: `${carpeta}/${ahora}`,
        permanent: true,
      })),
    )
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ]
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.ignoreWarnings = [
        ...(config.ignoreWarnings ?? []),
        { message: /Failed to parse source map/i },
      ]
    }
    return config
  },
}

export default nextConfig
