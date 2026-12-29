import { readdirSync, readFileSync, statSync } from "node:fs"
import path from "node:path"

import { describe, expect, it } from "vitest"

/**
 * Las páginas del sitio del ERP a las que enlaza este. Si allá se retira o cambia de dirección una, se corrige acá: un enlace roto en el
 * pie se repite en las 204 páginas.
 */
const PAGINAS_DEL_ERP = [
  "/",
  "/registro",
  "/precios",
  "/apps-y-portales",
  "/facturacion-electronica",
  "/facturador-para-monotributistas",
  "/funciones/cobros",
  "/funciones/compras",
  "/funciones/impuestos",
  "/funciones/stock",
  "/funciones/tesoreria",
  "/funciones/tiendas",
  "/funciones/ventas-y-facturacion",
  "/funciones/whatsapp-e-ia",
  "/guias/como-conectar-arca",
  "/herramientas/calculadora-de-margen",
  "/integraciones/mercado-libre",
  "/libro-iva-digital",
  "/integraciones/mercado-pago",
  "/integraciones/tienda-nube",
  "/integraciones/woocommerce",
  "/factura-de-exportacion-electronica",
  "/mejor-erp-para-pymes-argentina",
  "/migra-desde-otro-sistema",
  "/soluciones/comercio-minorista",
  "/soluciones/estudios-contables",
  "/soluciones/mayoristas-y-distribucion",
  "/soluciones/servicio-tecnico",
  "/blog/como-elegir-un-sistema-de-facturacion-electronica",
  "/blog/cuanto-cuesta-un-erp-en-argentina",
  "/blog/dejar-excel-y-pasar-a-un-sistema-de-gestion",
]

const archivos = (carpeta: string): string[] =>
  readdirSync(carpeta).flatMap((nombre) => {
    const ruta = path.join(carpeta, nombre)
    if (statSync(ruta).isDirectory()) return archivos(ruta)
    return /\.tsx?$/.test(nombre) ? [ruta] : []
  })

const codigo = ["app", "components", "lib"].flatMap(archivos).map((ruta) => ({ ruta, texto: readFileSync(ruta, "utf8") }))

describe("enlaces al sitio del ERP", () => {
  it("todos van a una página que existe", () => {
    const enlaces = codigo.flatMap(({ ruta, texto }) => [
      ...[...texto.matchAll(/enElErp\("([^"]+)"\)/g)].map((m) => ({ ruta, destino: m[1] })),
      ...[...texto.matchAll(/https:\/\/erp\.vektra\.digital(\/[a-z0-9/-]*)/g)].map((m) => ({ ruta, destino: m[1] })),
    ])
    expect(enlaces.length).toBeGreaterThan(20)
    expect(enlaces.filter((e) => !PAGINAS_DEL_ERP.includes(e.destino))).toEqual([])
  })

  it("los datos de precios no declaran un producto que se envía (Google pedía foto, envío y devolución)", () => {
    expect(codigo.filter(({ texto }) => /"@type":\s*"Product"/.test(texto)).map((c) => c.ruta)).toEqual([])
  })
})
