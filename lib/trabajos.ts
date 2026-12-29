import { allProjects as enIngles } from "@/app/en/portfolio/data"
import { tieneFoto } from "@/lib/fotos"
import { readStorage, type Project } from "@/lib/storage"

type Idioma = "es" | "en"

/** Los que se cargaron en el panel, que no tiene el texto en inglés. */
const TRADUCIDOS: Record<string, Pick<Project, "title" | "description" | "categoryLabel">> = {
  "la-toma-multiespacio": {
    title: "La Toma Multiespacio Website",
    categoryLabel: "Web Design",
    description:
      "Design and development of the website for La Toma Multiespacio, a riverside restaurant and bar in Corrientes, Argentina. Fast, fully responsive and with its own admin panel, so the client updates the content without depending on anyone.",
  },
  "sise-argentina": {
    title: "SISE Argentina Corporate Website",
    categoryLabel: "Web Design",
    description:
      "Eleven-page corporate website built pixel by pixel from Figma, with one page per business unit: home, retail, industry, buildings, construction, agriculture and city, plus company history, social responsibility, contact and legal pages.",
  },
  "sistema-de-administracion-de-alumnos-mario-aimetta": {
    title: "Mario Aimetta Football School Management System",
    categoryLabel: "Apps",
    description: "Student, group and venue management system for the Mario Aimetta football school.",
  },
}

/** Los trabajos cargados en el panel. En inglés, con los textos traducidos de los que los tienen. */
export async function listarTrabajos(idioma: Idioma): Promise<Project[]> {
  const { projects } = await readStorage()
  if (idioma === "es") return projects
  const traducidos = new Map(enIngles.map((p) => [p.slug, p]))
  return projects.map((p) => {
    const t = traducidos.get(p.slug) ?? TRADUCIDOS[p.slug]
    return t ? { ...p, title: t.title, description: t.description, categoryLabel: t.categoryLabel } : p
  })
}

/** Hasta `cuantos` trabajos de esas categorías (o de todas), primero los que tienen foto. */
export async function trabajosDe(categorias: string[] | "todas", idioma: Idioma, cuantos = 8): Promise<Project[]> {
  const lista = (await listarTrabajos(idioma)).filter((p) => categorias === "todas" || categorias.includes(p.category))
  return [...lista.filter((p) => tieneFoto(p.image)), ...lista.filter((p) => !tieneFoto(p.image))].slice(0, cuantos)
}

/** Un trabajo por su dirección, con hasta cuatro de la misma categoría. */
export async function buscarTrabajo(slug: string, idioma: Idioma) {
  const lista = await listarTrabajos(idioma)
  const buscado = decodificado(slug)
  const project = lista.find((p) => p.slug === buscado)
  if (!project) return null
  // Los que le siguen en la lista, dando la vuelta: con los primeros cuatro siempre, a los demás no llegaba ningún enlace.
  const i = lista.indexOf(project)
  const siguientes = [...lista.slice(i + 1), ...lista.slice(0, i)].filter((p) => p.category === project.category)
  return { project, relatedProjects: siguientes.slice(0, 4) }
}

function decodificado(slug: string) {
  try {
    return decodeURIComponent(slug).toLowerCase()
  } catch {
    return slug.toLowerCase() // un «%» suelto en la dirección
  }
}

/** La descripción para el buscador, que muestra unas 155 letras: cortada en una palabra entera. */
export const resumen = (texto: string) => (texto.length <= 160 ? texto : `${texto.slice(0, 156).replace(/\s+\S*$/, "")}…`)
