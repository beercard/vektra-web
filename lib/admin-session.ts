import { createHash, createHmac, scryptSync, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"

/**
 * El ingreso al panel (`/admin`). La contraseña vive en el servidor (`ADMIN_PASSWORD`) y la sesión es una cookie firmada que solo lee el
 * servidor. Sin contraseña configurada, o con una corta, el panel queda cerrado.
 */

export const COOKIE_DEL_PANEL = "vektra_admin"
export const LARGO_MINIMO = 12
const HORAS_DE_SESION = 12

export type ConfiguracionDelPanel = { usuario: string; clave: string; llave: Buffer }

/** La llave que firma sale de la contraseña: al cambiarla, las sesiones abiertas dejan de valer. */
let calculada: { clave: string; llave: Buffer } | null = null

export function configuracionDelPanel(): ConfiguracionDelPanel | null {
  const clave = process.env.ADMIN_PASSWORD ?? ""
  if (clave.length < LARGO_MINIMO) return null
  if (calculada?.clave !== clave) calculada = { clave, llave: scryptSync(clave, "vektra-panel", 32) }
  return { usuario: process.env.ADMIN_USER || "vektradm", clave, llave: calculada.llave }
}

/** Compara sin que el tiempo de respuesta diga cuánto se acertó. */
function iguales(a: string, b: string): boolean {
  const huella = (t: string) => createHash("sha256").update(t).digest()
  return timingSafeEqual(huella(a), huella(b))
}

export function credencialesCorrectas(c: ConfiguracionDelPanel, usuario: unknown, clave: unknown): boolean {
  const usuarioBien = iguales(typeof usuario === "string" ? usuario.trim() : "", c.usuario)
  const claveBien = iguales(typeof clave === "string" ? clave : "", c.clave)
  return usuarioBien && claveBien
}

const firmar = (vence: number, llave: Buffer) => createHmac("sha256", llave).update(`panel:${vence}`).digest("base64url")

export function crearSesion(c: ConfiguracionDelPanel, ahora = Date.now()) {
  const vence = ahora + HORAS_DE_SESION * 3_600_000
  return { valor: `${vence}.${firmar(vence, c.llave)}`, vence: new Date(vence) }
}

export function sesionValida(valor: string | undefined, c: ConfiguracionDelPanel | null, ahora = Date.now()): boolean {
  if (!c || !valor) return false
  const [hasta, firma] = valor.split(".")
  const vence = Number(hasta)
  if (!firma || !Number.isSafeInteger(vence) || vence <= ahora) return false
  return iguales(firma, firmar(vence, c.llave))
}

/** ¿El pedido viene de alguien que ingresó al panel? */
export async function esAdmin(): Promise<boolean> {
  return sesionValida((await cookies()).get(COOKIE_DEL_PANEL)?.value, configuracionDelPanel())
}

// Diez contraseñas equivocadas por conexión cada 15 minutos. En memoria: el sitio corre en un solo proceso.
const VENTANA = 15 * 60_000
const MAXIMO = 10
const fallidos = new Map<string, number[]>()

/** El último valor lo agrega el servidor que recibe la conexión; los anteriores los puede escribir cualquiera. */
export const conexionDe = (cabeceras: Headers) => cabeceras.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "directa"

export function frenado(conexion: string, ahora = Date.now()): boolean {
  return (fallidos.get(conexion) ?? []).filter((t) => ahora - t < VENTANA).length >= MAXIMO
}

export function anotarFallido(conexion: string, ahora = Date.now()) {
  if (fallidos.size > 5000) fallidos.clear()
  fallidos.set(conexion, [...(fallidos.get(conexion) ?? []).filter((t) => ahora - t < VENTANA), ahora])
}
