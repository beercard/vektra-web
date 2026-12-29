import type { BlogPost } from "@/app/blog/data"
import type { Articulo } from "./tipos"
import { apps } from "./es-apps"
import { ecommerce } from "./es-ecommerce"
import { ia } from "./es-ia"
import { marketing } from "./es-marketing"
import { webYSeo } from "./es-web-y-seo"
import { enApps } from "./en-apps"
import { enEcommerce } from "./en-ecommerce"
import { enIa } from "./en-ia"
import { enMarketing } from "./en-marketing"
import { enWebYSeo } from "./en-web-y-seo"

/** Los artículos escritos, por idioma y dirección. Los dos idiomas usan la misma dirección. */
export const ARTICULOS: Record<"es" | "en", Record<string, Articulo>> = {
  es: { ...webYSeo, ...ecommerce, ...marketing, ...ia, ...apps },
  en: { ...enWebYSeo, ...enEcommerce, ...enMarketing, ...enIa, ...enApps },
}

/** Lo que se escribió en los campos de texto del panel. */
const conTextoDelPanel = (post: BlogPost) => Object.values(post.contentRaw ?? {}).some((v) => typeof v === "string" && v.trim())

const SIN_IMAGEN = /^\/placeholder/

/**
 * El artículo con su texto escrito en el código, si lo hay. Lo que se cambia en el panel manda: el texto, si se cargó alguno; el título, la
 * descripción, la imagen y los datos para el buscador, si el artículo se guardó desde ahí.
 */
export function conArticuloEscrito(post: BlogPost, idioma: "es" | "en"): BlogPost {
  const escrito = ARTICULOS[idioma][post.slug]
  if (!escrito || conTextoDelPanel(post)) return post
  const editado = Boolean(post.contentRaw)
  return {
    ...post,
    title: editado ? post.title : escrito.titulo,
    description: editado ? post.description : escrito.descripcion,
    seoTitle: post.seoTitle ?? (editado ? undefined : escrito.seoTitulo),
    seoDescription: post.seoDescription ?? (editado ? undefined : escrito.seoDescripcion),
    image: SIN_IMAGEN.test(post.image) || !editado ? `/images/blog/${post.slug}.webp` : post.image,
    gallery: editado ? post.gallery : undefined,
    updatedAt: escrito.actualizado,
    content: escrito.secciones,
  }
}
