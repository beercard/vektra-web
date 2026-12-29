import type { Metadata } from "next"
import DisenoWebClient from "./page-client"
import { readStorage } from "@/lib/storage"
import { trabajosDe } from "@/lib/trabajos"
import { direccionesDe } from "@/lib/rutas"
import { LecturasDelServicio } from "@/components/sections/lecturas-del-servicio"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Web Design and Development Worldwide | Custom Websites",
  description: "Professional web design and development services for businesses worldwide. Custom websites, e-commerce, and digital solutions focused on results.",
  keywords: ["web design", "web development", "custom websites", "ecommerce", "seo", "worldwide web design"],
  alternates: direccionesDe("/en/services/web-design"),
}

export default async function DisenoWebPage() {
  const { testimonials: allTestimonials } = await readStorage()
  const projects = await trabajosDe(["diseno-web"], "en")
  const testimonials = allTestimonials.filter(
    (t) => t.category === "diseno-web" && t.language === "en"
  )

  return (

    <>

      <DisenoWebClient projects={projects} testimonials={testimonials} />

      <LecturasDelServicio servicio="diseno-web" idioma="en" />

    </>

  )
}