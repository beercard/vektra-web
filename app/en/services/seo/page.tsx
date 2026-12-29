import type { Metadata } from "next"
import SEOPageClient from "./page-client"
import { readStorage } from "@/lib/storage"
import { direccionesDe } from "@/lib/rutas"
import { LecturasDelServicio } from "@/components/sections/lecturas-del-servicio"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "SEO Agency | Rank on Google and AI Search",
  description: "SEO agency: Google rankings, local SEO, link building and content, plus optimisation for AI search such as ChatGPT, Perplexity and Gemini.",
  keywords: ["seo", "web positioning", "seo agency", "seo for ai", "chatgpt seo", "global seo", "link building"],
  alternates: direccionesDe("/en/services/seo"),
}

export default async function SEOPage() {
  const { testimonials: allTestimonials } = await readStorage()
  const testimonials = allTestimonials.filter(
    (t) => t.category === "seo" && t.language === "en"
  )

  return (

    <>

      <SEOPageClient testimonials={testimonials} />

      <LecturasDelServicio servicio="seo" idioma="en" />

    </>

  )
}