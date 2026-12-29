"use client"

import { useEffect, useRef, useState, type DragEvent } from "react"
import { ImagePlus, RotateCw, Star, X } from "lucide-react"
import { fotoCon } from "@/lib/cargador-de-fotos"
import { subirFotos, type CambioDeFoto } from "@/lib/subir-fotos"

export type Foto = { id: string; vista: string; avance: number; archivo?: File; url?: string; error?: string }

let numero = 0
const nueva = (datos: Omit<Foto, "id">): Foto => ({ id: `foto-${++numero}`, ...datos })

/** Las fotos de un proyecto mientras se arma: se ven en el acto y suben solas. La primera es la portada. */
export function useFotos(iniciales: string[]) {
  const [fotos, setFotos] = useState<Foto[]>(() => iniciales.map((url) => nueva({ vista: fotoCon("f_auto,q_auto,c_fill,w_400,h_300", url), url, avance: 1 })))
  const locales = useRef(new Set<string>())
  useEffect(() => {
    const abiertas = locales.current
    return () => abiertas.forEach((vista) => URL.revokeObjectURL(vista))
  }, [])

  const cambiar = (id: string, cambio: CambioDeFoto) => setFotos((antes) => antes.map((f) => (f.id === id ? { ...f, ...cambio } : f)))
  const subir = (lista: Foto[]) => subirFotos(lista.flatMap(({ id, archivo }) => (archivo ? [{ id, archivo }] : [])), cambiar)

  return {
    fotos,
    subiendo: fotos.filter((f) => !f.url && !f.error).length,
    conError: fotos.filter((f) => f.error).length,
    agregar(archivos: File[]) {
      const lista = archivos.map((archivo) => {
        const vista = URL.createObjectURL(archivo)
        locales.current.add(vista)
        return nueva({ vista, archivo, avance: 0 })
      })
      setFotos((antes) => [...antes, ...lista])
      void subir(lista)
    },
    pegar(url: string) {
      setFotos((antes) => (antes.some((f) => f.url === url) ? antes : [...antes, nueva({ vista: url, url, avance: 1 })]))
    },
    reintentar(id: string) {
      const foto = fotos.find((f) => f.id === id)
      if (!foto) return
      cambiar(id, { error: undefined, avance: 0 })
      void subir([foto])
    },
    quitar: (id: string) => setFotos((antes) => antes.filter((f) => f.id !== id)),
    deTapa: (id: string) => setFotos((antes) => [...antes.filter((f) => f.id === id), ...antes.filter((f) => f.id !== id)]),
  }
}

const BOTON = "flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black focus-visible:outline-2 focus-visible:outline-[#00DEC7]"

export function FotosDelProyecto({ fotos, agregar, pegar, reintentar, quitar, deTapa }: ReturnType<typeof useFotos>) {
  const [encima, setEncima] = useState(false)
  const [direccion, setDireccion] = useState("")

  const sumar = (archivos: FileList | null) => {
    const lista = Array.from(archivos ?? [])
    if (lista.length) agregar(lista)
  }
  const alSoltar = (e: DragEvent) => {
    e.preventDefault()
    setEncima(false)
    sumar(e.dataTransfer.files)
  }

  return (
    <div className="space-y-4">
      <label
        onDragOver={(e) => {
          e.preventDefault()
          setEncima(true)
        }}
        onDragLeave={() => setEncima(false)}
        onDrop={alSoltar}
        className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed px-4 py-8 text-center text-sm transition-colors focus-within:border-[#00DEC7] ${
          encima ? "border-[#00DEC7] bg-[#00DEC7]/10" : "border-white/20 bg-slate-950/60 hover:border-white/40"
        }`}
      >
        <ImagePlus aria-hidden className="h-7 w-7 text-[#00DEC7]" />
        <span className="font-medium text-white">Arrastrá las fotos acá o elegilas</span>
        <span className="text-white/60">Podés elegir varias juntas, del tamaño que sean. La primera es la portada.</span>
        <input
          type="file"
          accept="image/*,.heic,.heif"
          multiple
          className="sr-only"
          onChange={(e) => {
            sumar(e.target.files)
            // La misma foto se puede volver a elegir después de quitarla.
            e.target.value = ""
          }}
        />
      </label>

      {fotos.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" aria-label="Fotos del proyecto">
          {fotos.map((foto, i) => (
            <li key={foto.id} className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-slate-950">
              {/* eslint-disable-next-line @next/next/no-img-element -- la vista previa es el archivo elegido, todavía en la computadora */}
              <img src={foto.vista} alt="" className={`h-full w-full object-cover ${foto.url ? "" : "opacity-50"}`} />
              {i === 0 && <span className="absolute bottom-2 left-2 rounded bg-[#00DEC7] px-2 py-0.5 text-xs font-semibold text-black">Portada</span>}
              <div className="absolute right-2 top-2 flex gap-1.5">
                {i > 0 && (
                  <button type="button" onClick={() => deTapa(foto.id)} aria-label={`Usar la foto ${i + 1} de portada`} title="Usar de portada" className={BOTON}>
                    <Star aria-hidden className="h-4 w-4" />
                  </button>
                )}
                <button type="button" onClick={() => quitar(foto.id)} aria-label={`Quitar la foto ${i + 1}`} title="Quitar" className={BOTON}>
                  <X aria-hidden className="h-4 w-4" />
                </button>
              </div>
              {!foto.url && !foto.error && (
                <div className="absolute inset-x-0 bottom-0 h-1.5 bg-white/20">
                  <div className="h-full bg-[#00DEC7] transition-[width]" style={{ width: `${Math.max(4, Math.round(foto.avance * 100))}%` }} />
                </div>
              )}
              {foto.error && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/80 p-3 pt-10 text-center text-xs text-red-200">
                  <span className="line-clamp-3">{foto.error}</span>
                  {foto.archivo && (
                    <button type="button" onClick={() => reintentar(foto.id)} className="inline-flex items-center gap-1 rounded bg-white/15 px-2 py-1 font-medium text-white hover:bg-white/25">
                      <RotateCw aria-hidden className="h-3.5 w-3.5" /> Reintentar
                    </button>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <details className="text-sm text-white/70">
        <summary className="cursor-pointer">Agregar una foto por su dirección</summary>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            type="url"
            value={direccion}
            onChange={(e) => setDireccion(e.target.value)}
            aria-label="Dirección de la foto"
            placeholder="https://…"
            className="h-10 min-w-0 flex-1 rounded-md border border-white/10 bg-slate-950 px-3 text-white placeholder:text-white/40"
          />
          <button
            type="button"
            onClick={() => {
              if (!/^https:\/\/\S+$/.test(direccion.trim())) return
              pegar(direccion.trim())
              setDireccion("")
            }}
            className="h-10 rounded-md border border-white/20 bg-white/5 px-4 font-medium text-white hover:bg-white/10"
          >
            Agregar
          </button>
        </div>
      </details>
    </div>
  )
}
