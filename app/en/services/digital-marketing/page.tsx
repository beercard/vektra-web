import type { Metadata } from "next"
import DigitalMarketingClient from "./page-client"
import { readStorage } from "@/lib/storage"
import { trabajosDe } from "@/lib/trabajos"
import { direccionesDe } from "@/lib/rutas"
import { LecturasDelServicio } from "@/components/sections/lecturas-del-servicio"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Digital Marketing Agency | Google Ads and Meta Ads",
  description: "Global digital marketing agency. Specialists in Google Ads, Meta Ads (Facebook/Instagram), TikTok Ads, and SEO. We boost your business worldwide.",
  keywords: ["digital marketing", "google ads", "meta ads", "tiktok ads", "seo", "marketing agency", "global marketing"],
  alternates: direccionesDe("/en/services/digital-marketing"),
}

export default async function DigitalMarketingPage() {
  const { testimonials: allTestimonials } = await readStorage()
  const projects = await trabajosDe(["marketing-digital"], "en")
  const testimonials = allTestimonials.filter(
    (t) => t.category === "marketing-digital" && t.language === "en"
  )

  return (

    <>

      <DigitalMarketingClient projects={projects} testimonials={testimonials} />

      <LecturasDelServicio servicio="marketing-digital" idioma="en" />

    </>

  )
}