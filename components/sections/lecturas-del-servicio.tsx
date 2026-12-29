import Link from "next/link"

import { ARTICULOS_DEL_SERVICIO, carpetaDelBlog, type ServicioConArticulos } from "@/lib/articulos/relacionados"
import { readStorage } from "@/lib/storage"

/** Los artículos que sirven a quien está mirando un servicio. Los que se borraron o se despublicaron desde el panel no aparecen. */
export async function LecturasDelServicio({ servicio, idioma }: { servicio: ServicioConArticulos; idioma: "es" | "en" }) {
  const { blogPosts, blogPostsEn } = await readStorage()
  const posts = idioma === "es" ? blogPosts : (blogPostsEn ?? [])
  const lecturas = ARTICULOS_DEL_SERVICIO[servicio].flatMap((slug) => posts.find((p) => p.slug === slug) ?? [])
  if (!lecturas.length) return null
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-black">{idioma === "es" ? "Para leer antes de decidir" : "Worth reading before you decide"}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {lecturas.map((post) => (
            <Link
              key={post.slug}
              href={`${carpetaDelBlog(idioma)}/${post.slug}`}
              className="group flex flex-col rounded-xl bg-gray-50 p-6 transition-shadow hover:shadow-lg"
            >
              <h3 className="text-lg font-bold text-black underline-offset-4 group-hover:underline">{post.title}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{post.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
