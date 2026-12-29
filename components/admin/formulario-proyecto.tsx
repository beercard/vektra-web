"use client"

import { useId, useState, type FormEvent, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { FotosDelProyecto, useFotos } from "@/components/admin/fotos-del-proyecto"
import { tieneFoto } from "@/lib/fotos"

export type Proyecto = {
  id: number
  title: string
  category: string
  categoryLabel: string
  date: string
  description: string
  image: string
  slug: string
  gallery?: string[]
  client?: string
  views?: number
  searchVolume?: number
  autoSearchVolume?: boolean
  website?: { label: string; url: string }
}

const CAMPO = "w-full rounded-md border border-white/10 bg-slate-950 px-3 text-sm text-white placeholder:text-white/40 focus:border-[#00DEC7] focus:outline-none disabled:opacity-50"

function Campo({ etiqueta, ayuda, ancho, children }: { etiqueta: string; ayuda?: string; ancho?: boolean; children: (id: string) => ReactNode }) {
  const id = useId()
  return (
    <div className={ancho ? "md:col-span-2" : ""}>
      <label htmlFor={id} className="mb-1.5 block text-sm text-white/80">
        {etiqueta} {ayuda && <span className="text-white/50">({ayuda})</span>}
      </label>
      {children(id)}
    </div>
  )
}

/** «30/07/2026» o «30.07.2026», como están guardadas, para el selector de fecha. */
const aIso = (fecha: string) => {
  const [d, m, a] = fecha.split(/[./-]/)
  return a?.length === 4 ? `${a}-${m.padStart(2, "0")}-${d.padStart(2, "0")}` : ""
}
const deIso = (iso: string) => iso.split("-").reverse().join("/")
const hoy = () => new Date().toLocaleDateString("sv-SE", { timeZone: "America/Argentina/Buenos_Aires" })

/**
 * Alta y edición de un proyecto. Las fotos suben apenas se eligen, mientras se completa el resto. No se borra nada hasta que el servidor confirma que
 * quedó guardado: si falla, está todo lo escrito y se prueba de nuevo.
 */
export function FormularioProyecto({
  proyecto,
  categorias,
  alGuardar,
  alCancelar,
}: {
  proyecto: Proyecto | null
  categorias: { id: string; nombre: string }[]
  alGuardar: (datos: Omit<Proyecto, "id" | "slug">) => Promise<string | null>
  alCancelar?: () => void
}) {
  const fotos = useFotos([...new Set([proyecto?.image, ...(proyecto?.gallery ?? [])])].filter((x): x is string => tieneFoto(x)))
  const [visitas, setVisitas] = useState(proyecto ? Boolean(proyecto.autoSearchVolume) : true)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState("")

  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const datos = new FormData(e.currentTarget)
    const dato = (nombre: string) => String(datos.get(nombre) ?? "").trim()
    const categoria = categorias.find((c) => c.id === dato("categoria"))
    if (!categoria) return setError("Elegí la categoría.")
    if (fotos.conError) return setError("Hay una foto que no subió: tocá «Reintentar» o quitala.")
    const urls = fotos.fotos.flatMap((f) => (f.url ? [f.url] : []))
    const sitio = dato("sitio")
    setError("")
    setGuardando(true)
    const fallo = await alGuardar({
      title: dato("titulo"),
      category: categoria.id,
      categoryLabel: categoria.nombre,
      date: deIso(dato("fecha")),
      description: dato("descripcion"),
      image: urls[0] ?? "/placeholder.jpg",
      gallery: urls.length ? urls : ["/placeholder.jpg"],
      client: dato("cliente") || undefined,
      autoSearchVolume: visitas,
      searchVolume: visitas ? proyecto?.searchVolume : dato("volumen") ? Number(dato("volumen")) : undefined,
      website: sitio ? { label: dato("nombreSitio") || sitio, url: sitio } : undefined,
    })
    // Si salió bien, este formulario ya no está en pantalla.
    if (fallo) {
      setError(fallo)
      setGuardando(false)
    }
  }

  const total = fotos.fotos.length
  return (
    <form onSubmit={enviar} className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Campo etiqueta="Título">{(id) => <input id={id} name="titulo" required defaultValue={proyecto?.title} className={`${CAMPO} h-11`} />}</Campo>
        <Campo etiqueta="Cliente" ayuda="opcional">
          {(id) => <input id={id} name="cliente" defaultValue={proyecto?.client} className={`${CAMPO} h-11`} />}
        </Campo>
        <Campo etiqueta="Categoría">
          {(id) => (
            <select id={id} name="categoria" required defaultValue={proyecto?.category ?? ""} className={`${CAMPO} h-11`}>
              <option value="">Elegí una</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
          )}
        </Campo>
        <Campo etiqueta="Fecha">
          {(id) => <input id={id} name="fecha" type="date" required defaultValue={proyecto ? aIso(proyecto.date) : hoy()} className={`${CAMPO} h-11 [color-scheme:dark]`} />}
        </Campo>
        <Campo etiqueta="Descripción" ayuda="dos o tres párrafos: qué necesitaba, qué hiciste y qué logró" ancho>
          {(id) => <textarea id={id} name="descripcion" required rows={6} defaultValue={proyecto?.description} className={`${CAMPO} py-2`} />}
        </Campo>
      </div>

      <fieldset>
        <legend className="mb-1.5 text-sm text-white/80">Fotos</legend>
        <FotosDelProyecto {...fotos} />
      </fieldset>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Campo etiqueta="Sitio web" ayuda="opcional">
          {(id) => <input id={id} name="sitio" type="url" placeholder="https://…" defaultValue={proyecto?.website?.url} className={`${CAMPO} h-11`} />}
        </Campo>
        <Campo etiqueta="Cómo se lee el enlace" ayuda="opcional">
          {(id) => <input id={id} name="nombreSitio" defaultValue={proyecto?.website?.label} className={`${CAMPO} h-11`} />}
        </Campo>
        <div className="space-y-3 md:col-span-2">
          <label className="flex items-center gap-2 text-sm text-white/80">
            <input type="checkbox" checked={visitas} onChange={(e) => setVisitas(e.target.checked)} className="h-4 w-4 accent-[#00DEC7]" />
            Calcular su popularidad con las visitas
          </label>
          {!visitas && (
            <Campo etiqueta="Popularidad" ayuda="de 0 a 100">
              {(id) => <input id={id} name="volumen" type="number" min={0} max={100} defaultValue={proyecto?.searchVolume} className={`${CAMPO} h-11 max-w-40`} />}
            </Campo>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={guardando || fotos.subiendo > 0} className="bg-[#00DEC7] text-black hover:bg-[#00DEC7]/90">
          {fotos.subiendo > 0 ? `Subiendo fotos: ${total - fotos.subiendo} de ${total}` : guardando ? "Guardando…" : proyecto ? "Guardar los cambios" : "Publicar proyecto"}
        </Button>
        {alCancelar && (
          <Button type="button" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10" onClick={alCancelar}>
            Cancelar
          </Button>
        )}
        {error && (
          <p role="alert" className="text-sm text-red-300">
            {error}
          </p>
        )}
      </div>
    </form>
  )
}
