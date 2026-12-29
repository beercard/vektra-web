import type { PermisoDeSubida } from "@/lib/cloudinary"

/** El lado mayor con el que se guarda una foto: alcanza para verla a pantalla completa en una pantalla grande. */
const LADO = 2000
const CALIDAD = 0.85
/** Cuántas suben a la vez. */
const A_LA_VEZ = 4
/** Lo que admite Cloudinary por imagen. */
const TOPE = 10 * 1024 * 1024

/** Lo que cambia de una foto mientras sube: por dónde va (0 a 1), su dirección al terminar o por qué no se pudo. */
export type CambioDeFoto = { avance?: number; url?: string; error?: string }

const pasarA = (lienzo: HTMLCanvasElement, tipo: string) =>
  new Promise<Blob | null>((listo) => lienzo.toBlob((b) => listo(b?.type === tipo ? b : null), tipo, CALIDAD))

/** ¿Tiene partes transparentes? Se mira en una copia chica: alcanza para reconocer un logo recortado. */
function transparente(foto: ImageBitmap) {
  const muestra = document.createElement("canvas")
  muestra.width = muestra.height = 48
  const pincel = muestra.getContext("2d")
  if (!pincel) return true
  pincel.drawImage(foto, 0, 0, 48, 48)
  const puntos = pincel.getImageData(0, 0, 48, 48).data
  for (let i = 3; i < puntos.length; i += 4) if (puntos[i] < 250) return true
  return false
}

/**
 * La foto lista para subir: a 2.000 px de lado como mucho y en WebP. Una de celular pasa de 5 MB a unos 300 KB, y eso es lo que más demoraba. Safari
 * no arma WebP: ahí va en JPG, o como estaba si tiene transparencia. Lo que el navegador no sabe abrir (HEIC en Chrome) y lo animado va sin tocar.
 */
export async function achicar(archivo: File): Promise<Blob> {
  if (typeof createImageBitmap !== "function" || /gif|svg/.test(archivo.type)) return archivo
  try {
    const foto = await createImageBitmap(archivo)
    const escala = Math.min(1, LADO / Math.max(foto.width, foto.height))
    const lienzo = document.createElement("canvas")
    lienzo.width = Math.round(foto.width * escala)
    lienzo.height = Math.round(foto.height * escala)
    const pincel = lienzo.getContext("2d")
    if (!pincel) return archivo
    pincel.imageSmoothingQuality = "high"
    pincel.drawImage(foto, 0, 0, lienzo.width, lienzo.height)
    const chica = (await pasarA(lienzo, "image/webp")) ?? (transparente(foto) ? null : await pasarA(lienzo, "image/jpeg"))
    foto.close()
    return chica && chica.size < archivo.size ? chica : archivo
  } catch {
    return archivo
  }
}

async function pedirPermiso(): Promise<PermisoDeSubida> {
  const respuesta = await fetch("/api/admin/uploads/firma", { method: "POST" })
  const datos = await respuesta.json().catch(() => null)
  if (!respuesta.ok) throw new Error(datos?.error ?? "El servidor no respondió. Probá de nuevo.")
  return datos
}

class SinConexion extends Error {}

/** Derecho del navegador a Cloudinary, avisando cuánto va. */
const subirDerecho = (permiso: PermisoDeSubida, foto: Blob, nombre: string, alAvanzar: (parte: number) => void) =>
  new Promise<string>((listo, fallo) => {
    const pedido = new XMLHttpRequest()
    pedido.open("POST", permiso.direccion)
    pedido.responseType = "json"
    pedido.timeout = 180_000
    pedido.upload.onprogress = (e) => e.lengthComputable && alAvanzar(e.loaded / e.total)
    pedido.onload = () => {
      const url = pedido.response?.secure_url
      if (pedido.status < 300 && url) listo(url)
      else fallo(new Error(pedido.response?.error?.message ?? "Cloudinary no la aceptó."))
    }
    pedido.onerror = pedido.ontimeout = () => fallo(new SinConexion())
    const cuerpo = new FormData()
    for (const [campo, valor] of Object.entries(permiso.datos)) cuerpo.append(campo, valor)
    cuerpo.append("file", foto, nombre)
    pedido.send(cuerpo)
  })

/** Por nuestro servidor: más lento, pero anda en una red que no deja llegar a Cloudinary. */
async function subirPorElServidor(foto: Blob, nombre: string) {
  const cuerpo = new FormData()
  cuerpo.append("files", new File([foto], nombre, { type: foto.type }))
  const respuesta = await fetch("/api/admin/uploads", { method: "POST", body: cuerpo }).catch(() => null)
  if (!respuesta) throw new Error("Se cortó la conexión. Probá de nuevo.")
  const datos = await respuesta.json().catch(() => null)
  const url = datos?.urls?.[0]
  if (!url) throw new Error(datos?.errors?.[0] ?? datos?.error ?? "No se pudo subir. Probá de nuevo.")
  return url as string
}

/**
 * Sube varias fotos a la vez, achicadas. Cada una avisa sola cómo va: que una falle no frena a las demás. No devuelve las direcciones a propósito:
 * terminan en cualquier orden, y quien las pidió sabe cuál es cada una por su `id`.
 */
export async function subirFotos(
  fotos: { id: string; archivo: File }[],
  alCambiar: (id: string, cambio: CambioDeFoto) => void,
) {
  const faltan = [...fotos]
  let permiso: Promise<PermisoDeSubida> | null = null
  const una = async () => {
    for (let foto = faltan.shift(); foto; foto = faltan.shift()) {
      const { id, archivo } = foto
      try {
        const chica = await achicar(archivo)
        if (chica.size > TOPE) throw new Error("Pesa más de 10 MB y este navegador no la puede achicar.")
        permiso ??= pedirPermiso()
        const listo = await permiso
        const url = await subirDerecho(listo, chica, archivo.name, (avance) => alCambiar(id, { avance })).catch((e) => {
          if (e instanceof SinConexion) return subirPorElServidor(chica, archivo.name)
          throw e
        })
        alCambiar(id, { avance: 1, url })
      } catch (e) {
        alCambiar(id, { error: e instanceof Error && e.message ? e.message : "No se pudo subir. Probá de nuevo." })
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(A_LA_VEZ, fotos.length) }, una))
}
