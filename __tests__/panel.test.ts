// @vitest-environment node
import { createHash } from "node:crypto"
import { mkdtemp, readFile, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest"

import { GET as leer, POST as guardar } from "@/app/api/admin/content/route"
import { POST as ingresar } from "@/app/api/admin/session/route"
import { POST as firmar } from "@/app/api/admin/uploads/firma/route"
import { POST as subir } from "@/app/api/admin/uploads/route"
import { POST as contacto } from "@/app/api/contact/route"
import { POST as visita } from "@/app/api/views/route"
import { configuracionDelPanel, crearSesion, sesionValida } from "@/lib/admin-session"

const galleta = vi.hoisted(() => ({ valor: undefined as string | undefined }))
vi.mock("next/headers", () => ({
  cookies: async () => ({ get: () => (galleta.valor ? { value: galleta.valor } : undefined) }),
}))
const correo = vi.hoisted(() => ({ opciones: null as unknown as { secure: boolean }, html: "", falla: false }))
vi.mock("nodemailer", () => ({
  default: {
    createTransport: (opciones: { secure: boolean }) => {
      correo.opciones = opciones
      return {
        sendMail: async (m: { html: string }) => {
          if (correo.falla) throw new Error("sin conexión")
          correo.html = m.html
        },
      }
    },
  },
}))

const CLAVE = "tres palabras y 1 numero"
let carpeta: string
const pedido = (cuerpo: unknown, cabeceras: Record<string, string> = {}) =>
  new Request("http://localhost/api", { method: "POST", body: JSON.stringify(cuerpo), headers: cabeceras })
const guardado = async () => JSON.parse(await readFile(path.join(carpeta, "data-storage.json"), "utf-8"))

beforeAll(async () => {
  carpeta = await mkdtemp(path.join(tmpdir(), "panel-"))
  vi.stubEnv("STORAGE_DIR", carpeta)
})
afterAll(() => rm(carpeta, { recursive: true, force: true }))
beforeEach(() => {
  galleta.valor = undefined
  vi.stubEnv("ADMIN_PASSWORD", CLAVE)
})

describe("el ingreso al panel", () => {
  it("con la contraseña deja una cookie que solo lee el servidor", async () => {
    const r = await ingresar(pedido({ username: "vektradm", password: CLAVE }))
    expect(r.status).toBe(200)
    expect(r.headers.get("set-cookie")).toMatch(/vektra_admin=\d+\..+HttpOnly.+SameSite=strict/i)
  })

  it("sin contraseña configurada, o con una corta, queda cerrado", async () => {
    for (const clave of ["", "corta-123"]) {
      vi.stubEnv("ADMIN_PASSWORD", clave)
      expect((await ingresar(pedido({ username: "vektradm", password: clave }))).status).toBe(503)
    }
  })

  it("no acepta otra contraseña ni otro usuario, y a los diez fallos hay que esperar", async () => {
    const cabeceras = { "x-forwarded-for": "198.51.100.1, 203.0.113.9" }
    for (let i = 0; i < 10; i++) {
      const datos = i % 2 ? { username: "otro", password: CLAVE } : { username: "vektradm", password: `mal-${i}` }
      expect((await ingresar(pedido(datos, cabeceras))).status).toBe(401)
    }
    // Cambiar la parte de la cabecera que escribe quien pide no le da más intentos.
    const inventada = { "x-forwarded-for": "192.0.2.77, 203.0.113.9" }
    expect((await ingresar(pedido({ username: "vektradm", password: CLAVE }, inventada))).status).toBe(429)
  })

  it("una sesión vencida, cambiada o firmada con la contraseña anterior no vale", () => {
    const c = configuracionDelPanel()!
    const { valor } = crearSesion(c, 1_000)
    expect(sesionValida(valor, c, 2_000)).toBe(true)
    expect(sesionValida(valor, c, 1_000 + 12 * 3_600_000)).toBe(false)
    expect(sesionValida(`${Date.now() + 9e9}.${valor.split(".")[1]}`, c)).toBe(false)
    vi.stubEnv("ADMIN_PASSWORD", "otra clave distinta 2")
    expect(sesionValida(valor, configuracionDelPanel(), 2_000)).toBe(false)
  })
})

describe("lo que se guarda", () => {
  it("sin sesión no se cambia el contenido ni se suben imágenes", async () => {
    const antes = await (await leer()).json()
    expect((await guardar(pedido({ testimonials: [] }))).status).toBe(401)
    galleta.valor = `${Date.now() + 9e9}.inventada`
    expect((await guardar(pedido({ projects: [] }))).status).toBe(401)
    expect((await subir(pedido({}))).status).toBe(401)
    expect((await firmar()).status).toBe(401)
    expect(await (await leer()).json()).toEqual(antes)
  })

  it("con sesión se guarda, y las visitas que entran a la vez no pisan el cambio ni se pierden", async () => {
    const { projects } = await (await leer()).json()
    const slug = projects[0].slug
    const visitas = projects[0].views ?? 0
    galleta.valor = crearSesion(configuracionDelPanel()!).valor
    const respuestas = await Promise.all([
      ...Array.from({ length: 10 }, () => visita(pedido({ slug, type: "project" }))),
      guardar(pedido({ blogCategories: ["Cambiada"] })),
      ...Array.from({ length: 10 }, () => visita(pedido({ slug, type: "project" }))),
    ])
    expect(respuestas.map((r) => r.status)).toEqual(Array(21).fill(200))
    const quedo = await guardado()
    expect(quedo.blogCategories).toEqual(["Cambiada"])
    expect(quedo.projects[0].views).toBe(visitas + 20)
  })

  it("guardar un proyecto no pisa las visitas que llegaron con el panel abierto, y lo que no se manda queda igual", async () => {
    galleta.valor = crearSesion(configuracionDelPanel()!).valor
    const abierto = await (await leer()).json()
    await visita(pedido({ slug: abierto.projects[0].slug, type: "project" }))
    const projects = abierto.projects.map((p: { id: number }, i: number) => (i === 0 ? { ...p, title: "Otro nombre", autoSearchVolume: true } : p))
    expect((await guardar(pedido({ projects }))).status).toBe(200)
    const quedo = await guardado()
    const visitas = (abierto.projects[0].views ?? 0) + 1
    expect(quedo.projects[0]).toMatchObject({ title: "Otro nombre", views: visitas, searchVolume: visitas })
    expect(quedo.blogCategories).toEqual(abierto.blogCategories)
    expect(quedo.testimonials).toHaveLength(abierto.testimonials.length)
  })

  it("el permiso para subir fotos va firmado y nunca lleva la clave secreta", async () => {
    galleta.valor = crearSesion(configuracionDelPanel()!).valor
    expect((await firmar()).status).toBe(500)
    vi.stubEnv("CLOUDINARY_CLOUD_NAME", "cuenta")
    vi.stubEnv("CLOUDINARY_API_KEY", "clave-publica")
    vi.stubEnv("CLOUDINARY_API_SECRET", "secreto-de-prueba")
    const texto = await (await firmar()).text()
    const { direccion, datos } = JSON.parse(texto)
    expect(direccion).toBe("https://api.cloudinary.com/v1_1/cuenta/image/upload")
    const firma = createHash("sha1").update(`folder=vektra-web&timestamp=${datos.timestamp}secreto-de-prueba`).digest("hex")
    expect(datos).toEqual({ folder: "vektra-web", timestamp: datos.timestamp, api_key: "clave-publica", signature: firma })
    expect(texto).not.toContain("secreto-de-prueba")
  })

  it("la visita a un trabajo que no existe no guarda nada", async () => {
    expect((await visita(pedido({ slug: "no-existe", type: "project" }))).status).toBe(404)
    expect((await visita(pedido({ slug: { $ne: 1 }, type: "project" }))).status).toBe(400)
  })
})

describe("el formulario de contacto", () => {
  const datos = { nombre: "Ana <b>", email: "ana@ejemplo.com", servicio: "Diseño Web", mensaje: '<a href="https://malo.example">entrá</a>' }
  beforeEach(() => {
    correo.falla = false
    vi.stubEnv("SMTP_HOST", "smtp.ejemplo.com")
    vi.stubEnv("SMTP_USER", "u")
    vi.stubEnv("SMTP_PASS", "c")
    vi.stubEnv("SMTP_PORT", "587")
    vi.stubEnv("SMTP_SECURE", "false")
  })
  // El tipo del pedido de Next no agrega nada que la ruta use.
  const mandar = (d: unknown) => contacto(pedido(d) as never)

  it("lo que escribió la persona llega como texto, y con SMTP_SECURE=false no cifra desde el arranque", async () => {
    expect((await mandar(datos)).status).toBe(200)
    expect(correo.html).toContain("&lt;a href=&quot;https://malo.example&quot;&gt;")
    expect(correo.html).not.toContain("https://malo.example\">")
    expect(correo.opciones.secure).toBe(false)
  })

  it("si el correo no sale, no dice que se envió", async () => {
    correo.falla = true
    expect((await mandar(datos)).status).toBe(502)
    vi.stubEnv("SMTP_HOST", "")
    expect((await mandar(datos)).status).toBe(502)
  })

  it("rechaza lo que falta, lo larguísimo y lo que no es texto", async () => {
    for (const mal of [{ mensaje: " " }, { mensaje: "x".repeat(5001) }, { nombre: { a: 1 } }]) {
      expect((await mandar({ ...datos, ...mal })).status).toBe(400)
    }
  })
})
