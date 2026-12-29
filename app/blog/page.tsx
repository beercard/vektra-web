import type { Metadata } from "next"
import BlogPageClient from "./page-client"
import { readStorage } from "@/lib/storage"
import { direccionesDe } from "@/lib/rutas"

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: "Blog | Guías de tiendas online, SEO, anuncios e IA",
  description: "Guías prácticas sobre tiendas online, sitios web, SEO, anuncios, WhatsApp e IA, con ejemplos y cuentas para negocios de la Argentina y Paraguay.",
  keywords: [
    "blog desarrollo web",
    "blog marketing digital",
    "noticias inteligencia artificial",
    "guias ecommerce",
    "seo",
    "tendencias digitales",
    "vektra blog",
    "articulos diseño web",
    "tutoriales marketing digital",
    "guias chatgpt negocios",
    "tendencias ecommerce 2026",
    "consejos seo posicionamiento",
    "blog agencia digital",
    "noticias tecnologia web",
    "tips tienda online",
  ],
  openGraph: {
    images: ["/og.png"],
    title: "Blog | Vektra - Agencia Digital",
    description: "Artículos, guías y tutoriales sobre desarrollo web, marketing digital, SEO e inteligencia artificial.",
    type: "website",
    locale: "es_AR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Vektra Digital",
    description: "Guías prácticas sobre tiendas online, sitios web, SEO, anuncios, WhatsApp e IA.",
  },
  alternates: direccionesDe("/blog"),
}

const blogPageSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "name": "Blog de Vektra Digital",
  "description": "Artículos y guías sobre desarrollo web, marketing digital, e-commerce e inteligencia artificial para empresas de todo el mundo.",
  "url": "https://vektra.digital/blog",
  "publisher": {
    "@type": "Organization",
    "name": "Vektra Digital",
    "url": "https://vektra.digital",
    "logo": {
      "@type": "ImageObject",
      "url": "https://vektra.digital/logo.png"
    }
  },
  "inLanguage": "es-AR"
}

const texto = (valor?: string | string[]) => (Array.isArray(valor) ? valor[0] : valor) || undefined

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ q?: string | string[]; category?: string | string[] }> }) {
  const [{ blogPosts }, { q, category }] = await Promise.all([readStorage(), searchParams])
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPageSchema) }}
      />
      <BlogPageClient key={`${texto(q)}|${texto(category)}`} posts={blogPosts} busqueda={texto(q)} categoria={texto(category)} />
    </>
  )
}