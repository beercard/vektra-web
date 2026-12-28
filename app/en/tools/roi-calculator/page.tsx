import { Metadata } from "next"
import ROICalculatorClient from "./page-client"
import { direccionesDe } from "@/lib/rutas"

// Metadata for SEO
export const metadata: Metadata = {
  title: "Marketing ROI Calculator | Profitability Formula 2026",
  description: "Calculate the Return on Investment (ROI) of your marketing and advertising campaigns. Free tool to measure your business profitability worldwide.",
  keywords: "marketing roi calculator, roi formula, return on investment, calculate ad profitability, marketing kpis, roas calculator, roi vs roas",
  alternates: direccionesDe("/en/tools/roi-calculator"),
}

export default function ROICalculatorPage() {
  return <ROICalculatorClient />
}
