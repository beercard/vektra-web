// @vitest-environment node
import { existsSync, globSync, readFileSync } from "node:fs"
import { mkdtemp } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import { describe, expect, it, vi } from "vitest"

import sitemap from "@/app/sitemap"
import { direccionesDe, RUTAS, SITIO } from "@/lib/rutas"

/** Las páginas del sitio, sin el panel, las que redirigen ni las que tienen un dato en la dirección. */
const paginas = globSync("app/**/page.tsx")
  .filter((f) => !/\[|app\/(admin|tiktok)\//.test(f) && !readFileSync(f, "utf-8").includes("Redirect("))
  .map((f) => ({ archivo: f, ruta: path.dirname(f).replace(/^app/, "") || "/" }))

describe("cada página dice su propia dirección", () => {
  it.each(paginas)("$ruta", ({ archivo, ruta }) => {
    expect(readFileSync(archivo, "utf-8")).toContain(`alternates: direccionesDe("${ruta}")`)
    expect(direccionesDe(ruta).canonical).toBe(ruta === "/" ? SITIO : SITIO + ruta)
  })

  it("ningún layout la pone por las demás", () => {
    for (const f of globSync("app/**/layout.tsx")) expect(readFileSync(f, "utf-8"), f).not.toContain("alternates")
  })

  it("y las de la lista existen", () => {
    for (const { es, en } of RUTAS) for (const r of [es, en]) if (r) expect(existsSync(`app${r === "/" ? "" : r}/page.tsx`), r).toBe(true)
  })

  it("los trabajos y los artículos se corresponden en los dos idiomas", () => {
    expect(direccionesDe("/en/portfolio/komsa-ecommerce")).toEqual({
      canonical: `${SITIO}/en/portfolio/komsa-ecommerce`,
      languages: {
        es: `${SITIO}/trabajos/komsa-ecommerce`,
        en: `${SITIO}/en/portfolio/komsa-ecommerce`,
        "x-default": `${SITIO}/trabajos/komsa-ecommerce`,
      },
    })
  })
})

describe("el sitemap", () => {
  it("trae páginas, trabajos y artículos publicados, sin repetir y sin las que no van a los buscadores", async () => {
    vi.stubEnv("STORAGE_DIR", await mkdtemp(path.join(tmpdir(), "sitemap-")))
    const direcciones = (await sitemap()).map((e) => e.url)
    expect(new Set(direcciones).size).toBe(direcciones.length)
    for (const r of ["", "/servicios/erp", "/en/services/apps", "/trabajos/komsa-ecommerce", "/en/portfolio/komsa-ecommerce", "/blog/tendencias-de-diseno-web-2026"])
      expect(direcciones).toContain(SITIO + r)
    expect(direcciones.filter((d) => /politica|aviso-legal|legal|privacy|cookie/.test(d))).toEqual([])
  })
})
