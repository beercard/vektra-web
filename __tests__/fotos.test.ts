import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import cargadorDeFotos from "@/lib/cargador-de-fotos"
import { fotoParaCompartir } from "@/lib/fotos"
import { achicar, subirFotos, type CambioDeFoto } from "@/lib/subir-fotos"

const ORIGINAL = "https://res.cloudinary.com/cuenta/image/upload/v1787859952/vektra-web/portada.png"

describe("las fotos en el sitio", () => {
  it("se piden del ancho que hace falta y en el formato del navegador; las del sitio, como están", () => {
    expect(cargadorDeFotos({ src: ORIGINAL, width: 480 })).toBe(
      "https://res.cloudinary.com/cuenta/image/upload/f_auto,q_auto,c_limit,w_480/v1787859952/vektra-web/portada.png",
    )
    expect(cargadorDeFotos({ src: "/images/hero1.webp", width: 480 })).toBe("/images/hero1.webp")
    expect(cargadorDeFotos({ src: "https://randomuser.me/api/portraits/men/1.jpg", width: 96 })).toBe("https://randomuser.me/api/portraits/men/1.jpg")
    // Una que ya trae su tamaño, un GIF y un SVG no se tocan.
    for (const src of [ORIGINAL.replace("upload/", "upload/f_auto,w_300/"), ORIGINAL.replace(".png", ".gif"), ORIGINAL.replace(".png", ".svg")])
      expect(cargadorDeFotos({ src, width: 480 })).toBe(src)
  })

  it("al compartir va una de 1200 × 630 y no el original de varios MB", () => {
    expect(fotoParaCompartir(ORIGINAL)).toContain("/image/upload/f_jpg,q_auto,c_fill,g_auto,w_1200,h_630/v1787859952/")
    expect(fotoParaCompartir("/placeholder.jpg")).toBe("/og.png")
  })
})

/** Un pedido al navegador que contesta cuando se le dice, para poder terminar las fotos en otro orden. */
const abiertos: { direccion: string; cuerpo: FormData; responder: (estado: number, datos: unknown) => void; cortar: () => void }[] = []
class PedidoFalso {
  upload: { onprogress?: (e: { lengthComputable: boolean; loaded: number; total: number }) => void } = {}
  onload?: () => void
  onerror?: () => void
  status = 0
  response: unknown = null
  direccion = ""
  open(_: string, direccion: string) {
    this.direccion = direccion
  }
  send(cuerpo: FormData) {
    this.upload.onprogress?.({ lengthComputable: true, loaded: 1, total: 2 })
    abiertos.push({
      direccion: this.direccion,
      cuerpo,
      responder: (estado, datos) => {
        this.status = estado
        this.response = datos
        this.onload?.()
      },
      cortar: () => this.onerror?.(),
    })
  }
}

const PERMISO = { direccion: "https://api.cloudinary.com/v1_1/cuenta/image/upload", datos: { folder: "vektra-web", timestamp: "1", api_key: "k", signature: "f" } }
const respuesta = (datos: unknown, estado = 200) => new Response(JSON.stringify(datos), { status: estado })
const archivo = (nombre: string) => new File(["foto"], nombre, { type: "image/jpeg" })
const nombreDe = (i: number) => (abiertos[i].cuerpo.get("file") as File).name

describe("subir fotos desde el panel", () => {
  const cambios = new Map<string, CambioDeFoto[]>()
  const anotar = (id: string, c: CambioDeFoto) => void cambios.set(id, [...(cambios.get(id) ?? []), c])
  const ultimo = (id: string) => cambios.get(id)?.at(-1)
  let pedidos: ReturnType<typeof vi.fn>

  beforeEach(() => {
    abiertos.length = 0
    cambios.clear()
    vi.stubGlobal("XMLHttpRequest", PedidoFalso)
    pedidos = vi.fn(async () => respuesta(PERMISO))
    vi.stubGlobal("fetch", pedidos)
  })
  afterEach(() => vi.unstubAllGlobals())

  it("van de a cuatro, derecho a Cloudinary y con un solo permiso; una que falla no frena a las demás", async () => {
    const fin = subirFotos(Array.from({ length: 6 }, (_, i) => ({ id: `f${i}`, archivo: archivo(`${i}.jpg`) })), anotar)
    await vi.waitFor(() => expect(abiertos).toHaveLength(4))
    expect(pedidos.mock.calls).toEqual([["/api/admin/uploads/firma", { method: "POST" }]])
    expect(abiertos[0].direccion).toBe(PERMISO.direccion)
    expect(abiertos[0].cuerpo.get("signature")).toBe("f")
    expect(ultimo("f0")).toEqual({ avance: 0.5 })

    // Terminan en otro orden: cada una sabe cuál es.
    abiertos[2].responder(200, { secure_url: "https://x/2" })
    abiertos[0].responder(400, { error: { message: "Invalid image file" } })
    await vi.waitFor(() => expect(abiertos).toHaveLength(6))
    for (const i of [1, 3, 4, 5]) abiertos[i].responder(200, { secure_url: `https://x/${nombreDe(i)}` })
    await fin
    expect(ultimo("f2")).toEqual({ avance: 1, url: "https://x/2" })
    expect(ultimo("f0")).toEqual({ error: "Invalid image file" })
    expect(["f1", "f3", "f4", "f5"].map((id) => ultimo(id)?.url)).toEqual(["https://x/1.jpg", "https://x/3.jpg", "https://x/4.jpg", "https://x/5.jpg"])
  })

  it("si la red no deja llegar a Cloudinary, pasa por el servidor", async () => {
    pedidos.mockImplementation(async (ruta: string) => respuesta(ruta.endsWith("/firma") ? PERMISO : { urls: ["https://x/servidor"] }))
    const fin = subirFotos([{ id: "a", archivo: archivo("a.jpg") }], anotar)
    await vi.waitFor(() => expect(abiertos).toHaveLength(1))
    abiertos[0].cortar()
    await fin
    expect(pedidos.mock.calls.map(([ruta]) => ruta)).toEqual(["/api/admin/uploads/firma", "/api/admin/uploads"])
    expect(ultimo("a")).toEqual({ avance: 1, url: "https://x/servidor" })
  })

  it("con la sesión vencida lo dice en cada foto y no manda nada", async () => {
    pedidos.mockImplementation(async () => respuesta({ error: "Tu sesión venció. Ingresá de nuevo." }, 401))
    await subirFotos([{ id: "a", archivo: archivo("a.jpg") }, { id: "b", archivo: archivo("b.jpg") }], anotar)
    expect(abiertos).toHaveLength(0)
    expect([ultimo("a"), ultimo("b")]).toEqual([{ error: "Tu sesión venció. Ingresá de nuevo." }, { error: "Tu sesión venció. Ingresá de nuevo." }])
  })

  it("lo que el navegador no puede achicar va como está", async () => {
    const original = archivo("a.jpg")
    expect(await achicar(original)).toBe(original)
  })
})
