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
  // Cada foto subida desde el panel se pide del ancho que hace falta (`lib/cargador-de-fotos.ts`): sin esto, una tarjeta de 300 px bajaba el
  // original de varios MB.
  images: {
    loader: "custom",
    loaderFile: "./lib/cargador-de-fotos.ts",
    deviceSizes: [480, 768, 1080, 1440, 1920],
    imageSizes: [96, 240],
  },
  async rewrites() {
    return [{ source: "/mapa-del-sitio.xml", destination: "/sitemap.xml" }]
  },
  // La dirección sin www y los trabajos a los que se les cambió la dirección desde el panel.
  async redirects() {
    const cambios = {
      "agua-viva-dashboard": "dashboard-administrativo-agua-viva",
      "rie-app-flutter": "app-de-turnos-odontologicos-rie-app",
    }
    // El sitio contesta igual en www y sin www: para que Google cuente una sola dirección, la de www manda a la otra.
    // Menos lo que atiende la API: quien le escribe a esa dirección puede no seguir una redirección.
    const sinWww = [
      {
        source: "/:ruta((?!api/).*)",
        has: [{ type: "host", value: "www.vektra.digital" }],
        destination: "https://vektra.digital/:ruta",
        permanent: true,
      },
    ]
    const trabajos = Object.entries(cambios).flatMap(([antes, ahora]) =>
      ["/trabajos", "/en/portfolio"].map((carpeta) => ({
        source: `${carpeta}/${antes}`,
        destination: `${carpeta}/${ahora}`,
        permanent: true,
      })),
    )
    return [...sinWww, ...trabajos]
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
