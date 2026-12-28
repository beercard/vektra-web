import { NextResponse } from "next/server"
import {
  anotarFallido,
  conexionDe,
  configuracionDelPanel,
  COOKIE_DEL_PANEL,
  crearSesion,
  credencialesCorrectas,
  esAdmin,
  frenado,
} from "@/lib/admin-session"

const OPCIONES = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/",
} as const

/** ¿Hay una sesión abierta? */
export async function GET() {
  return NextResponse.json({ ok: await esAdmin() }, { headers: { "Cache-Control": "no-store" } })
}

/** Ingresar. */
export async function POST(request: Request) {
  const configuracion = configuracionDelPanel()
  if (!configuracion) {
    return NextResponse.json({ ok: false, error: "El panel está cerrado: falta configurar su contraseña en el servidor." }, { status: 503 })
  }
  const conexion = conexionDe(request.headers)
  if (frenado(conexion)) {
    return NextResponse.json({ ok: false, error: "Demasiados intentos. Esperá 15 minutos y probá de nuevo." }, { status: 429 })
  }
  const datos = (await request.json().catch(() => null)) as { username?: unknown; password?: unknown } | null
  if (!credencialesCorrectas(configuracion, datos?.username, datos?.password)) {
    anotarFallido(conexion)
    return NextResponse.json({ ok: false, error: "El usuario o la contraseña no son correctos." }, { status: 401 })
  }
  const { valor, vence } = crearSesion(configuracion)
  const respuesta = NextResponse.json({ ok: true })
  respuesta.cookies.set(COOKIE_DEL_PANEL, valor, { ...OPCIONES, expires: vence })
  return respuesta
}

/** Salir. */
export async function DELETE() {
  const respuesta = NextResponse.json({ ok: true })
  respuesta.cookies.set(COOKIE_DEL_PANEL, "", { ...OPCIONES, maxAge: 0 })
  return respuesta
}
