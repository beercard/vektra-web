import Image from "next/image"
import { Bot, Megaphone, MonitorSmartphone, Search, ShoppingCart, Smartphone, type LucideIcon } from "lucide-react"
import { tieneFoto } from "@/lib/fotos"

const ICONOS: Record<string, LucideIcon> = {
  "tienda-online": ShoppingCart,
  apps: Smartphone,
  "agentes-ia": Bot,
  "marketing-digital": Megaphone,
  seo: Search,
}

type Props = {
  trabajo: { title: string; category: string; image: string }
  sizes: string
  priority?: boolean
}

/**
 * La foto de un trabajo o, si todavía no se cargó, una portada con su nombre: el recuadro gris de «falta la imagen» parecía una página rota.
 * Va adentro de un contenedor `relative` con su proporción.
 */
export function ImagenTrabajo({ trabajo, sizes, priority }: Props) {
  if (tieneFoto(trabajo.image)) {
    return (
      <Image
        src={trabajo.image}
        alt={trabajo.title}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    )
  }
  const Icono = ICONOS[trabajo.category] ?? MonitorSmartphone
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center"
      style={{
        backgroundColor: "#0a0d0e",
        backgroundImage:
          "radial-gradient(60% 70% at 15% 10%, rgba(0,222,199,.30), transparent 70%), radial-gradient(55% 65% at 90% 95%, rgba(0,120,140,.30), transparent 70%)",
      }}
    >
      <Icono aria-hidden className="h-10 w-10 shrink-0 text-[#00DEC7]" strokeWidth={1.5} />
      <span className="line-clamp-3 text-balance text-lg font-semibold leading-tight text-white">{trabajo.title}</span>
    </div>
  )
}
