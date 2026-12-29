// @vitest-environment node
import { existsSync } from "node:fs"
import { mkdtemp, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import { afterEach, describe, expect, it, vi } from "vitest"

import { blogPosts, type BlogContentSection, type BlogPost } from "@/app/blog/data"
import { blogPosts as blogPostsEn } from "@/app/en/blog/data"
import { ARTICULOS, conArticuloEscrito } from "@/lib/articulos"
import { ARTICULOS_DEL_SERVICIO, articulosRelacionados } from "@/lib/articulos/relacionados"
import { RUTAS } from "@/lib/rutas"
import { readStorage } from "@/lib/storage"

const textos = (secciones: BlogContentSection[]) => secciones.flatMap((s) => [...(s.paragraphs ?? []), ...(s.bullets ?? []), ...(s.table ?? []).map((f) => f.join(" ")), ...(s.after ?? [])])
const palabras = (secciones: BlogContentSection[]) => textos(secciones).join(" ").split(/\s+/).length
const idiomas = [
  { idioma: "es" as const, posts: blogPosts },
  { idioma: "en" as const, posts: blogPostsEn as BlogPost[] },
]

describe.each(idiomas)("los artículos del blog ($idioma)", ({ idioma, posts }) => {
  const articulos = Object.entries(ARTICULOS[idioma])

  it("cada uno tiene su texto y su imagen", () => {
    expect(articulos.map(([slug]) => slug).sort()).toEqual(posts.map((p) => p.slug).sort())
    for (const { slug } of posts) expect(existsSync(`public/images/blog/${slug}.webp`), slug).toBe(true)
  })

  it.each(articulos)("%s dice algo propio, entra en el buscador y no enlaza a la nada", (_, a) => {
    expect(palabras(a.secciones)).toBeGreaterThan(420)
    expect((a.seoTitulo ?? a.titulo).length, "título para el buscador").toBeLessThanOrEqual(62)
    expect((a.seoDescripcion ?? a.descripcion).length, "descripción para el buscador").toBeLessThanOrEqual(160)
    expect(new Set(a.secciones.map((s) => s.heading)).size).toBe(a.secciones.length)
    for (const s of a.secciones) for (const fila of s.table ?? []) expect(fila.length, s.heading).toBe(s.table![0].length)

    const internas = textos(a.secciones).flatMap((t) => [...t.matchAll(/\]\((\/[^)#?]*)/g)].map((m) => m[1]))
    const conocidas = new Set([...RUTAS.flatMap((r) => [r.es, r.en]), ...posts.map((p) => `${idioma === "es" ? "" : "/en"}/blog/${p.slug}`)])
    for (const ruta of internas) expect(conocidas, ruta).toContain(ruta)
    if (idioma === "en") expect(internas.filter((r) => !r.startsWith("/en"))).toEqual([])
  })

  // Eran dieciocho copias de la misma plantilla con el título cambiado: el buscador deja una y descarta el resto.
  it("ninguna frase se repite entre artículos", () => {
    const donde = new Map<string, string[]>()
    for (const [slug, a] of articulos) for (const t of new Set(textos(a.secciones))) donde.set(t, [...(donde.get(t) ?? []), slug])
    expect([...donde].filter(([, en]) => en.length > 1)).toEqual([])
  })
})

describe("lo que se cambia en el panel manda", () => {
  const slug = "keywords-la-base-de-tu-estrategia-seo"
  const post = blogPosts.find((p) => p.slug === slug)!

  it("sin tocar, sale el artículo escrito", () => {
    const a = conArticuloEscrito(post, "es")
    expect(a.title).toBe(ARTICULOS.es[slug].titulo)
    expect(a.image).toBe(`/images/blog/${slug}.webp`)
    expect(a.updatedAt).toBe(ARTICULOS.es[slug].actualizado)
  })

  it("con otro título, conserva el texto y muestra el título nuevo", () => {
    const a = conArticuloEscrito({ ...post, title: "Otro título", contentRaw: { intro: "" } }, "es")
    expect(a.title).toBe("Otro título")
    expect(a.content).toBe(ARTICULOS.es[slug].secciones)
  })

  it("con texto propio, sale ese texto", () => {
    const propio = { ...post, content: [{ heading: "Introducción", paragraphs: ["Mío"] }], contentRaw: { intro: "Mío" } }
    expect(conArticuloEscrito(propio, "es")).toBe(propio)
  })
})

describe("el almacén", () => {
  afterEach(() => vi.unstubAllEnvs())

  it("un artículo del panel sin texto muestra su descripción, no una plantilla", async () => {
    const dir = await mkdtemp(path.join(tmpdir(), "articulos-"))
    vi.stubEnv("STORAGE_DIR", dir)
    const nuevo: BlogPost = { ...blogPosts[0], id: 99, slug: "uno-nuevo", title: "Uno nuevo", description: "De qué trata.", content: [] }
    await writeFile(
      path.join(dir, "data-storage.json"),
      JSON.stringify({ blogPosts: [nuevo, blogPosts[1]], blogPostsEn: [], projects: [], blogCategories: [], projectCategories: [], testimonials: [] }),
    )
    const { blogPosts: leidos } = await readStorage()
    expect(leidos[0].content).toEqual([{ heading: "Introducción", paragraphs: ["De qué trata."] }])
    expect(leidos[1].content).toBe(ARTICULOS.es[blogPosts[1].slug].secciones)
  })
})

describe("enlaces entre artículos", () => {
  it("a cada artículo le llegan enlaces de otros dos o más, y desde alguna página de servicio", () => {
    const llegan = new Map(blogPosts.map((p) => [p.slug, 0]))
    for (const post of blogPosts) {
      const relacionados = articulosRelacionados(blogPosts, post)
      expect(relacionados).toHaveLength(3)
      expect(relacionados.map((r) => r.slug)).not.toContain(post.slug)
      for (const r of relacionados) llegan.set(r.slug, (llegan.get(r.slug) ?? 0) + 1)
    }
    expect([...llegan].filter(([, n]) => n < 2)).toEqual([])
    const enServicios = new Set<string>(Object.values(ARTICULOS_DEL_SERVICIO).flat())
    expect(blogPosts.filter((p) => !enServicios.has(p.slug)).map((p) => p.slug)).toEqual([])
    expect([...enServicios].filter((s) => !blogPosts.some((p) => p.slug === s))).toEqual([])
  })
})
