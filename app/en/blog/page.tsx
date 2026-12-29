import type { Metadata } from "next"
import BlogPageEnClient from "./page-client"
import { direccionesDe } from "@/lib/rutas"
import { readStorage } from "@/lib/storage"
import { blogPosts } from "./data"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Blog | Web Development, Digital Marketing & AI Articles",
  description: "Practical guides on online stores, websites, SEO, ads, WhatsApp and AI, with examples and numbers for small businesses.",
  keywords: [
    "web development blog",
    "digital marketing blog",
    "artificial intelligence news",
    "ecommerce guides",
    "seo tips",
    "digital trends",
    "vektra blog"
  ],
  alternates: direccionesDe("/en/blog"),
}

const text = (value?: string | string[]) => (Array.isArray(value) ? value[0] : value) || undefined

export default async function BlogPageEn({ searchParams }: { searchParams: Promise<{ q?: string | string[]; category?: string | string[] }> }) {
  const [{ blogPostsEn }, { q, category }] = await Promise.all([readStorage(), searchParams])
  const posts = blogPostsEn?.length ? blogPostsEn : blogPosts
  return <BlogPageEnClient key={`${text(q)}|${text(category)}`} posts={posts} busqueda={text(q)} categoria={text(category)} />
}
