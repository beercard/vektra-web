import { NextResponse } from "next/server"
import { esAdmin } from "@/lib/admin-session"
import { permisoDeSubida, SIN_CLOUDINARY } from "@/lib/cloudinary"

/** El permiso con el que el panel sube las fotos derecho a Cloudinary. */
export async function POST() {
  if (!(await esAdmin())) return NextResponse.json({ error: "Tu sesión venció. Ingresá de nuevo." }, { status: 401 })
  const permiso = permisoDeSubida()
  if (!permiso) return NextResponse.json({ error: SIN_CLOUDINARY }, { status: 500 })
  return NextResponse.json(permiso, { headers: { "Cache-Control": "no-store" } })
}
