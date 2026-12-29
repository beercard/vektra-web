import type { ImageLoaderProps } from "next/image"

const DE_CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?!(?:[^/]*,)?f_auto)(.+)$/

/** La misma foto con otro tamaño, recorte o formato. Un GIF o un SVG queda como está: pasarlo a foto le saca la animación o el trazo. */
export const fotoCon = (cambios: string, src: string) => {
  const foto = /\.(?:gif|svg)$/i.test(src) ? null : DE_CLOUDINARY.exec(src)
  return foto ? `${foto[1]}${cambios}/${foto[2]}` : src
}

/**
 * Las fotos que se suben desde el panel están en Cloudinary, que las achica al ancho que pide la pantalla y elige el formato que entiende cada
 * navegador: una portada de 2,7 MB baja a 35 KB. Las demás son archivos del sitio, que ya tienen su tamaño.
 */
export default function cargadorDeFotos({ src, width, quality }: ImageLoaderProps) {
  return fotoCon(`f_auto,q_${quality ?? "auto"},c_limit,w_${width}`, src)
}
