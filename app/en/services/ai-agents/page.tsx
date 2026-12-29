import type { Metadata } from "next"
import AgentesIAPageClient from "./page-client";
import { readStorage } from "@/lib/storage"
import { trabajosDe } from "@/lib/trabajos"
import { direccionesDe } from "@/lib/rutas"
import { LecturasDelServicio } from "@/components/sections/lecturas-del-servicio"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "AI Agents Worldwide | Chatbots for WhatsApp and Web",
  description: "Development of artificial intelligence agents, chatbots for WhatsApp, and virtual assistants with ChatGPT for companies worldwide.",
  keywords: [
    "ai agents",
    "ai bots",
    "whatsapp chatbots",
    "virtual assistants",
    "process automation",
    "ai agents global",
    "chatbots worldwide",
  ],
  openGraph: {
    images: ["/og.png"],
    title: "AI Agents Worldwide | Vektra",
    description: "Automate your customer service and increase sales with AI agents and Chatbots for WhatsApp.",
  },
  alternates: direccionesDe("/en/services/ai-agents"),
}

export default async function AgentesIAPage() {
  const { testimonials: allTestimonials } = await readStorage()
  const projects = await trabajosDe(["agentes-ia"], "en")
  const testimonials = allTestimonials.filter(
    (t) => t.category === "agentes-ia" && t.language === "en"
  )

  return (
    <>
      <AgentesIAPageClient projects={projects} testimonials={testimonials} />
      <LecturasDelServicio servicio="agentes-ia" idioma="en" />
    </>
  )
}
