import type { Metadata } from "next"
import OnlineStoreClient from "./page-client"
import { readStorage } from "@/lib/storage"
import { trabajosDe } from "@/lib/trabajos"
import { direccionesDe } from "@/lib/rutas"
import { LecturasDelServicio } from "@/components/sections/lecturas-del-servicio"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Online Store Development | Sell Worldwide",
  description: "Create your professional online store and sell worldwide. E-commerce development with payment gateways, shipping management, and mobile design.",
  keywords: ["online store", "ecommerce", "sell online", "shopify", "woocommerce", "web development"],
  alternates: direccionesDe("/en/services/online-store"),
}

export default async function OnlineStorePage() {
  const { testimonials: allTestimonials } = await readStorage()
  const projects = await trabajosDe(["tienda-online"], "en")
  const testimonials = allTestimonials.filter(
    (t) => t.category === "tienda-online" && t.language === "en"
  )

  return (

    <>

      <OnlineStoreClient projects={projects} testimonials={testimonials} />

      <LecturasDelServicio servicio="tienda-online" idioma="en" />

    </>

  )
}