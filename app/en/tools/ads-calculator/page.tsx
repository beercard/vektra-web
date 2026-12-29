
import { Metadata } from "next"
import CalculadoraAdsClient from "./page-client"
import { direccionesDe } from "@/lib/rutas"

// Metadata for SEO
export const metadata: Metadata = {
  title: "Meta Ads Calculator Argentina 2026, taxes included",
  description: "Work out what advertising on Facebook and Instagram really costs from Argentina: VAT, provincial taxes and payment method.",
  keywords: "meta ads calculator argentina, facebook ads cost argentina, digital advertising taxes argentina, digital services vat, digital advertising iibb, instagram ads calculator, digital advertising argentina 2026",
  alternates: direccionesDe("/en/tools/ads-calculator"),
}

export default function AdsCalculatorPage() {
  return <CalculadoraAdsClient />
}
