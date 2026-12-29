import { createHash } from "node:crypto"

const CARPETA = "vektra-web"

/** Lo que se lee cuando faltan las claves en el servidor. */
export const SIN_CLOUDINARY =
  "Cloudinary no está configurado. Agregá CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY y CLOUDINARY_API_SECRET."

/**
 * Permiso para subir fotos a la carpeta del sitio durante la próxima hora: la dirección y los datos firmados que van con cada archivo. El navegador
 * sube derecho a Cloudinary con esto; la clave secreta no sale del servidor. `null` si faltan las claves.
 */
export function permisoDeSubida(ahora = new Date()) {
  const nombre = process.env.CLOUDINARY_CLOUD_NAME
  const clave = process.env.CLOUDINARY_API_KEY
  const secreto = process.env.CLOUDINARY_API_SECRET
  if (!nombre || !clave || !secreto) return null
  const timestamp = Math.floor(ahora.getTime() / 1000).toString()
  const signature = createHash("sha1").update(`folder=${CARPETA}&timestamp=${timestamp}${secreto}`).digest("hex")
  return {
    direccion: `https://api.cloudinary.com/v1_1/${nombre}/image/upload`,
    datos: { folder: CARPETA, timestamp, api_key: clave, signature } as Record<string, string>,
  }
}

export type PermisoDeSubida = NonNullable<ReturnType<typeof permisoDeSubida>>
