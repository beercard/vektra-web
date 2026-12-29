import { readFile, rename, writeFile, mkdir } from "fs/promises"
import path from "path"
import { blogPosts } from "@/app/blog/data"
import { blogPosts as blogPostsEn } from "@/app/en/blog/data"
import { allProjects } from "@/app/trabajos/data"
import { initialTestimonials, Testimonial } from "@/app/testimonials/data"
import { conArticuloEscrito } from "@/lib/articulos"

export type BlogPost = (typeof blogPosts)[number]
export type Project = (typeof allProjects)[number]
export { type Testimonial }

export type StorageData = {
  blogPosts: BlogPost[]
  blogPostsEn?: BlogPost[]
  projects: Project[]
  blogCategories: string[]
  projectCategories: string[]
  testimonials: Testimonial[]
}

const getStoragePath = () => {
  const dir = process.env.STORAGE_DIR || process.cwd()
  return path.join(dir, "data-storage.json")
}
const fallbackStoragePath = () => path.join(process.cwd(), "data-storage.json")

const buildSeedData = (): StorageData => ({
  blogPosts,
  blogPostsEn: blogPostsEn || [],
  projects: allProjects,
  blogCategories: Array.from(new Set(blogPosts.map((item) => item.category))),
  projectCategories: Array.from(new Set(allProjects.map((item) => item.categoryLabel))),
  testimonials: initialTestimonials,
})

const parseDate = (value?: string) => {
  if (!value) return null
  const [day, month, year] = value.split(".")
  if (!day || !month || !year) return null
  return new Date(Number(year), Number(month) - 1, Number(day))
}

const formatDate = (date: Date) => {
  const day = String(date.getDate()).padStart(2, "0")
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const year = date.getFullYear()
  return `${day}.${month}.${year}`
}

const addDays = (date: Date, days: number) => new Date(date.getTime() + days * 24 * 60 * 60 * 1000)

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())

const hasCustomContent = (post: BlogPost) => {
  const raw = post.contentRaw
  if (!raw) return false
  return Object.values(raw).some((value) => typeof value === "string" && value.trim().length > 0)
}

/** Un artículo del panel sin texto muestra su descripción. Antes se rellenaba con la misma plantilla para todos: quince páginas iguales que el buscador deja afuera. */
const soloDescripcion = (post: BlogPost) => [{ heading: "Introducción", paragraphs: [post.description] }]

const normalizeBlogPosts = (posts: BlogPost[]) => {
  const baseDate = startOfDay(new Date())
  const unscheduled = posts.filter((post) => !post.publishedAt)
  const ordered = [...unscheduled].sort((a, b) => {
    const dateA = parseDate(a.date)?.getTime() ?? 0
    const dateB = parseDate(b.date)?.getTime() ?? 0
    return dateA - dateB
  })
  const scheduleMap = new Map<number, string>()
  ordered.forEach((post, index) => {
    scheduleMap.set(post.id, formatDate(addDays(baseDate, index * 4)))
  })

  return posts.map((post) => {
    const shouldGenerate = !post.contentGenerated && !hasCustomContent(post)
    const scheduledDate = post.publishedAt || scheduleMap.get(post.id)
    return {
      ...post,
      publishedAt: scheduledDate,
      content: shouldGenerate ? soloDescripcion(post) : post.content,
      contentGenerated: shouldGenerate ? true : post.contentGenerated,
    }
  })
}

const normalizeStorage = async (data: StorageData) => {
  const normalizedPosts = normalizeBlogPosts(data.blogPosts)
  const next: StorageData = {
    ...data,
    blogPosts: normalizedPosts,
  }
  if (JSON.stringify(next) !== JSON.stringify(data)) {
    await safeWrite(getStoragePath(), JSON.stringify(next, null, 2))
  }
  return {
    ...next,
    blogPosts: next.blogPosts.map((post) => conArticuloEscrito(post, "es")),
    blogPostsEn: next.blogPostsEn?.map((post) => conArticuloEscrito(post, "en")),
  }
}

// Se escribe aparte y se cambia de una vez: quien lee mientras tanto ve el archivo anterior entero, nunca uno por la mitad.
let copias = 0
const writeWhole = async (filePath: string, content: string) => {
  const temporal = `${filePath}.${process.pid}-${++copias}.tmp`
  await writeFile(temporal, content, "utf-8")
  await rename(temporal, filePath)
}

const safeWrite = async (filePath: string, content: string) => {
  try {
    await mkdir(path.dirname(filePath), { recursive: true })
    await writeWhole(filePath, content)
  } catch {
    // If persistent dir fails, fall back to project directory
    const fallback = fallbackStoragePath()
    if (filePath !== fallback) {
      await writeWhole(fallback, content)
    }
  }
}

export const readStorage = async (): Promise<StorageData> => {
  const storagePath = getStoragePath()
  try {
    const raw = await readFile(storagePath, "utf-8")
    const data = JSON.parse(raw) as StorageData
    return await normalizeStorage(data)
  } catch {
    // If persistent path fails, also try fallback
    const fallback = fallbackStoragePath()
    if (storagePath !== fallback) {
      try {
        const raw = await readFile(fallback, "utf-8")
        const data = JSON.parse(raw) as StorageData
        return await normalizeStorage(data)
      } catch { /* continue to seed */ }
    }
    const seed = buildSeedData()
    await safeWrite(storagePath, JSON.stringify(seed, null, 2))
    return await normalizeStorage(seed)
  }
}

export const writeStorage = async (data: StorageData) => {
  const storagePath = getStoragePath()
  await safeWrite(storagePath, JSON.stringify(data, null, 2))
}

let turno: Promise<unknown> = Promise.resolve()

/** Lee, cambia y guarda sin que otro cambio se meta en el medio: una visita contada no pisa lo que se acaba de guardar en el panel. */
export const updateStorage = (change: (data: StorageData) => StorageData): Promise<void> => {
  const mine = turno.then(async () => writeStorage(change(await readStorage())))
  turno = mine.catch(() => undefined)
  return mine
}
