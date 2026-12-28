import { NextResponse } from "next/server"
import { esAdmin } from "@/lib/admin-session"
import { readStorage, updateStorage, StorageData } from "@/lib/storage"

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
    projects: Array.isArray(payload.projects) ? payload.projects : current.projects,
    blogCategories: Array.isArray(payload.blogCategories) ? payload.blogCategories : current.blogCategories,
    projectCategories: Array.isArray(payload.projectCategories) ? payload.projectCategories : current.projectCategories,
    testimonials: Array.isArray(payload.testimonials) ? payload.testimonials : (current.testimonials ?? []),
  }))
  return NextResponse.json({ success: true })
}
