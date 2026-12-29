import { NextResponse } from "next/server"
import { esAdmin } from "@/lib/admin-session"
import { permisoDeSubida, SIN_CLOUDINARY } from "@/lib/cloudinary"

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10 MB

/** El camino de respaldo: si el navegador no llega a Cloudinary (una red que lo bloquea), las fotos pasan por acá. */
export async function POST(request: Request) {
  if (!(await esAdmin())) {
    return NextResponse.json({ urls: [], error: "Tu sesión venció. Ingresá de nuevo." }, { status: 401 })
  }
  try {
    const permiso = permisoDeSubida()
    if (!permiso) return NextResponse.json({ urls: [], error: SIN_CLOUDINARY }, { status: 500 })

    const formData = await request.formData()
    const files = [...formData.getAll("files"), formData.get("file")].filter((item): item is File => item instanceof File)
    if (!files.length) {
      return NextResponse.json({ urls: [], error: "No se enviaron archivos" }, { status: 400 })
    }

    const resultados = await Promise.all(
      files.map(async (file): Promise<{ url: string } | { error: string }> => {
        if (!file.type.startsWith("image/")) return { error: `"${file.name}" no es una imagen válida` }
        if (file.size > MAX_FILE_SIZE) {
          return { error: `"${file.name}" excede el límite de 10 MB (${(file.size / 1024 / 1024).toFixed(1)} MB)` }
        }
        const uploadForm = new FormData()
        for (const [campo, valor] of Object.entries(permiso.datos)) uploadForm.append(campo, valor)
        // El archivo tal cual: en texto (base64) viajaba un tercio más grande.
        uploadForm.append("file", file, file.name)
        const response = await fetch(permiso.direccion, { method: "POST", body: uploadForm })
        const result = await response.json().catch(() => null)
        if (!response.ok || !result?.secure_url) {
          return { error: `Error al subir "${file.name}": ${result?.error?.message ?? response.statusText}` }
        }
        return { url: result.secure_url as string }
      }),
    )
    const urls = resultados.flatMap((r) => ("url" in r ? [r.url] : []))
    const errors = resultados.flatMap((r) => ("error" in r ? [r.error] : []))
    return NextResponse.json({ urls, ...(errors.length ? { errors } : {}) })
  } catch (err) {
    const message = err instanceof Error ? err.message : "Error desconocido al subir archivos"
    return NextResponse.json({ urls: [], error: message }, { status: 500 })
  }
}
