import type { Metadata } from "next"
import TrabajosPageEnClient from "./page-client"
import { direccionesDe } from "@/lib/rutas"
import { listarTrabajos } from "@/lib/trabajos"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Portfolio | Our Work & Success Stories",
  description: "Discover our portfolio of web development, online stores, and mobile apps. Real success stories from companies worldwide.",
  keywords: [
    "web development portfolio",
    "marketing success stories",
    "web design argentina",
    "ecommerce examples",
    "apps portfolio",
    "vektra works"
  ],
  alternates: direccionesDe("/en/portfolio"),
}

export default async function TrabajosPageEn() {
  return <TrabajosPageEnClient projects={await listarTrabajos("en")} />
}
