/** Si un trabajo o un artículo tiene una imagen de verdad, y no el recuadro gris con el que el panel completa la que falta. */
export const tieneFoto = (imagen?: string) => Boolean(imagen) && !imagen!.includes("placeholder")
