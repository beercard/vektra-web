import type { MetadataRoute } from "next"
import { RUTAS, url } from "@/lib/rutas"
import { readStorage, type BlogPost } from "@/lib/storage"

// Se arma con cada pedido: un trabajo o un artículo cargado en el panel aparece solo.
export const dynamic = "force-dynamic"

/** «dd.mm.aaaa», como se carga en el panel. */
const fecha = (texto?: string) => {
  const [dia, mes, anio] = (texto ?? "").split(".").map(Number)
  return dia && mes && anio ? new Date(Date.UTC(anio, mes - 1, dia)) : undefined
}

/** Los artículos publicados, con el día en que salieron o en que se reescribieron. */
const articulos = (posts: BlogPost[], carpeta: string): MetadataRoute.Sitemap =>
  posts
    .filter((post) => (fecha(post.publishedAt || post.date)?.getTime() ?? 0) <= Date.now())
    .map((post) => ({ url: url(`${carpeta}/${post.slug}`), lastModified: fecha(post.updatedAt || post.publishedAt || post.date) }))

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects, blogPosts, blogPostsEn } = await readStorage()
  return [
    ...RUTAS.filter((r) => !r.oculta).flatMap((r) => [r.es, r.en].flatMap((ruta) => (ruta ? [{ url: url(ruta) }] : []))),
    ...projects.flatMap((p) => [{ url: url(`/trabajos/${p.slug}`) }, { url: url(`/en/portfolio/${p.slug}`) }]),
    ...articulos(blogPosts, "/blog"),
    ...articulos(blogPostsEn ?? [], "/en/blog"),
  ]
}
