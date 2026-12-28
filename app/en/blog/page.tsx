import type { Metadata } from "next"
import BlogPageEnClient from "./page-client"
import { direccionesDe } from "@/lib/rutas"
import { readStorage } from "@/lib/storage"
import { blogPosts } from "./data"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Blog | Web Development, Digital Marketing & AI Articles",
  description: "Explore our articles and guides on web development, e-commerce, digital marketing strategies, and the AI revolution in business.",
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

export default async function BlogPageEn() {
  const { blogPostsEn } = await readStorage()
  return <BlogPageEnClient posts={blogPostsEn?.length ? blogPostsEn : blogPosts} />
}
