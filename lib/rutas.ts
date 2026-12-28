/**
 * Las páginas del sitio y su par en inglés. De acá salen la dirección canónica y los idiomas de cada página (`direccionesDe`) y el sitemap:
 * una página nueva se suma a esta lista. Cada una dice su propia dirección; si la hereda del layout, el buscador la descarta como copia de
 * la portada.
 */

export const SITIO = "https://vektra.digital"

type Ruta = { es: string; en?: string; /** Fuera de los buscadores: no va al sitemap. */ oculta?: boolean }

export const RUTAS: Ruta[] = [
  { es: "/", en: "/en" },
  { es: "/servicios", en: "/en/services" },
  { es: "/servicios/diseno-web", en: "/en/services/web-design" },
  { es: "/servicios/tienda-online", en: "/en/services/online-store" },
  { es: "/servicios/marketing-digital", en: "/en/services/digital-marketing" },
  { es: "/servicios/seo", en: "/en/services/seo" },
  { es: "/servicios/apps", en: "/en/services/apps" },
  { es: "/servicios/agentes-ia", en: "/en/services/ai-agents" },
  { es: "/servicios/diseno-ui-ux", en: "/en/services/ui-ux-design" },
  { es: "/servicios/automatizacion", en: "/en/services/automation" },
  { es: "/servicios/mantenimiento-web", en: "/en/services/web-maintenance" },
  { es: "/servicios/soporte-tecnico", en: "/en/services/technical-support" },
  { es: "/servicios/erp" },
  { es: "/servicios/crm" },
  { es: "/servicios/alquileres" },
  { es: "/precios" },
  { es: "/trabajos", en: "/en/portfolio" },
  { es: "/blog", en: "/en/blog" },
  { es: "/sobre-nosotros", en: "/en/about-us" },
  { es: "/contacto", en: "/en/contact" },
  { es: "/herramientas/calculadora-ads", en: "/en/tools/ads-calculator" },
  { es: "/herramientas/calculadora-roi", en: "/en/tools/roi-calculator" },
  { es: "/politica-de-privacidad", en: "/en/privacy-policy", oculta: true },
  { es: "/politica-de-cookies", en: "/en/cookie-policy", oculta: true },
  { es: "/aviso-legal", en: "/en/legal", oculta: true },
]

/** Los trabajos y los artículos tienen la misma dirección en los dos idiomas, cada uno en su carpeta. */
const CARPETAS = [
  { es: "/trabajos/", en: "/en/portfolio/" },
  { es: "/blog/", en: "/en/blog/" },
]

export const url = (ruta: string) => (ruta === "/" ? SITIO : `${SITIO}${ruta}`)

function parDe(ruta: string): Ruta | undefined {
  const fija = RUTAS.find((r) => r.es === ruta || r.en === ruta)
  if (fija) return fija
  for (const c of CARPETAS) {
    const base = [c.es, c.en].find((b) => ruta.startsWith(b) && ruta.length > b.length)
    if (base) return { es: c.es + ruta.slice(base.length), en: c.en + ruta.slice(base.length) }
  }
}

/** Los `alternates` de una página: su dirección y, si existe en los dos idiomas, las dos. */
export function direccionesDe(ruta: string) {
  const par = parDe(ruta)
  if (!par) throw new Error(`Falta sumar ${ruta} a lib/rutas.ts`)
  return {
    canonical: url(ruta),
    ...(par.en ? { languages: { es: url(par.es), en: url(par.en), "x-default": url(par.es) } } : {}),
  }
}
