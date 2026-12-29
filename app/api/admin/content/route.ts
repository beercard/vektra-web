import { NextResponse } from "next/server"
import { esAdmin } from "@/lib/admin-session"
import { readStorage, updateStorage, type Project, type StorageData } from "@/lib/storage"

/** Las visitas que llegaron mientras el panel estaba abierto no se pisan con las que tenía al abrirlo. */
const conSusVisitas = (nuevos: Project[], guardados: Project[]) => {
  const visitas = new Map(guardados.map((p) => [p.id, p.views ?? 0]))
  return nuevos.map((p) => {
    const views = Math.max(p.views ?? 0, visitas.get(p.id) ?? 0)
    return views ? { ...p, views, searchVolume: p.autoSearchVolume ? views : p.searchVolume } : p
  })
}

export async function GET() {
  const data = await readStorage()
  return NextResponse.json(data)
}

export async function POST(request: Request) {
  if (!(await esAdmin())) {
    return NextResponse.json({ success: false, error: "Tu sesión venció. Ingresá de nuevo." }, { status: 401 })
  }
  const payload = (await request.json()) as Partial<StorageData>
  await updateStorage((current) => ({
    blogPosts: Array.isArray(payload.blogPosts) ? payload.blogPosts : current.blogPosts,
    blogPostsEn: Array.isArray(payload.blogPostsEn) ? payload.blogPostsEn : (current.blogPostsEn ?? []),
    projects: Array.isArray(payload.projects) ? conSusVisitas(payload.projects, current.projects) : current.projects,
    blogCategories: Array.isArray(payload.blogCategories) ? payload.blogCategories : current.blogCategories,
    projectCategories: Array.isArray(payload.projectCategories) ? payload.projectCategories : current.projectCategories,
    testimonials: Array.isArray(payload.testimonials) ? payload.testimonials : (current.testimonials ?? []),
  }))
  return NextResponse.json({ success: true })
}
