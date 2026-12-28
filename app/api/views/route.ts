import { NextResponse } from "next/server"
import { updateStorage } from "@/lib/storage"

/** Suma una visita a un trabajo. Es lo único que una página pública puede cambiar. */
export async function POST(request: Request) {
  try {
    const { slug, type } = await request.json()

    if (typeof slug !== "string" || !slug || type !== "project") {
      return NextResponse.json({ success: false, message: "Invalid payload" }, { status: 400 })
    }

    let views: number | null = null
    await updateStorage((data) => ({
      ...data,
      projects: data.projects.map((project) => {
        if (project.slug !== slug) return project
        views = (project.views || 0) + 1
        // Si autoSearchVolume está activo, actualizamos searchVolume con las visitas
        return { ...project, views, searchVolume: project.autoSearchVolume ? views : project.searchVolume }
      }),
    }))

    if (views === null) {
      return NextResponse.json({ success: false, message: "Project not found" }, { status: 404 })
    }
    return NextResponse.json({ success: true, views })
  } catch (error) {
    console.error("Error updating views:", error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
