import type { Metadata } from "next"
import AppsPageClient from "./page-client"
import { readStorage } from "@/lib/storage"
import { trabajosDe } from "@/lib/trabajos"
import { direccionesDe } from "@/lib/rutas"
import { LecturasDelServicio } from "@/components/sections/lecturas-del-servicio"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Mobile App Development Worldwide | Android, iOS and PWA",
  description: "Native and hybrid mobile app development for Android and iOS. PWA, React Native and Flutter for companies worldwide. Global solutions for your business.",
  keywords: [
    "mobile app development",
    "android apps",
    "ios apps",
    "pwa",
    "react native",
    "flutter",
    "global app development",
    "mobile solutions",
  ],
  openGraph: {
    images: ["/og.png"],
    title: "Mobile App Development Worldwide | Vektra",
    description: "Professional mobile apps with React Native and Flutter for companies worldwide.",
  },
  alternates: direccionesDe("/en/services/apps"),
}

export default async function AppsPage() {
  const { testimonials: allTestimonials } = await readStorage()
  const projects = await trabajosDe(["apps"], "en")
  const testimonials = allTestimonials.filter(
    (t) => t.category === "apps" && t.language === "en"
  )

  return (

    <>

      <AppsPageClient projects={projects} testimonials={testimonials} />

      <LecturasDelServicio servicio="apps" idioma="en" />

    </>

  )
}