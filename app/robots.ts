import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
    ],
    // El segundo es el mismo mapa en otra dirección (`next.config.mjs`): Search Console guardó el primero cuando el sitio era de WordPress
    // y desde enero de 2026 no lo volvió a leer.
    sitemap: ["https://vektra.digital/sitemap.xml", "https://vektra.digital/mapa-del-sitio.xml"],
  }
}
