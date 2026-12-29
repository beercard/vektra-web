import { fotoCon } from "@/lib/cargador-de-fotos"

/** Si un trabajo o un artículo tiene una imagen de verdad, y no el recuadro gris con el que el panel completa la que falta. */
export const tieneFoto = (imagen?: string) => Boolean(imagen) && !imagen!.includes("placeholder")

/** La imagen que muestran WhatsApp, Facebook o LinkedIn al compartir: con más de 600 KB no la muestran, y las portadas subidas pesaban varios MB. */
export const fotoParaCompartir = (imagen?: string) =>
  imagen?.startsWith("http") ? fotoCon("f_jpg,q_auto,c_fill,g_auto,w_1200,h_630", imagen) : "/og.png"
