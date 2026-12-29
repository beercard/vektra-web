import type { BlogContentSection } from "@/app/blog/data"

/** Un artículo del blog escrito a mano. Vive en el código: se corrige acá y sale con el próximo despliegue, esté donde esté el almacén. */
export type Articulo = {
  titulo: string
  /** Lo que se ve en el listado. */
  descripcion: string
  /** Para el buscador, si el título o la descripción de la página no alcanzan. Hasta 60 y 155 letras. */
  seoTitulo?: string
  seoDescripcion?: string
  /** «dd.mm.aaaa», como las demás fechas del blog. */
  actualizado: string
  secciones: BlogContentSection[]
}

type Parte = string | string[] | { tabla: string[][] }

/** Una sección: los textos son párrafos, las listas son viñetas y `tabla` lleva los encabezados en la primera fila. Un texto después de la lista queda después. */
export const s = (heading: string, ...partes: Parte[]): BlogContentSection => {
  const corte = partes.findIndex((p) => typeof p !== "string")
  const esTexto = (p: Parte): p is string => typeof p === "string"
  const paragraphs = (corte < 0 ? partes : partes.slice(0, corte)).filter(esTexto)
  const after = corte < 0 ? [] : partes.slice(corte).filter(esTexto)
  const bullets = partes.filter((p): p is string[] => Array.isArray(p)).flat()
  const table = partes.find((p): p is { tabla: string[][] } => typeof p === "object" && !Array.isArray(p))?.tabla
  return {
    heading,
    ...(paragraphs.length ? { paragraphs } : {}),
    ...(bullets.length ? { bullets } : {}),
    ...(table ? { table } : {}),
    ...(after.length ? { after } : {}),
  }
}
