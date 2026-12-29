import type { BlogPost } from "@/lib/storage"

type Idioma = "es" | "en"

/** Las páginas de servicio (con el nombre de su carpeta en español) y los artículos que sirven a quien está mirando cada una. */
export const ARTICULOS_DEL_SERVICIO = {
  "diseno-web": [
    "10-claves-para-crear-una-web-que-venda-y-capte-clientes",
    "disenador-web-freelance-vs-agencias-pros-y-contras",
    "tendencias-de-diseno-web-2026",
  ],
  "tienda-online": [
    "como-crear-una-tienda-online-exitosa-en-argentina",
    "woocommerce-vs-tiendanube-cual-es-mejor-para-argentina",
    "mercadopago-guia-completa-para-ecommerce",
  ],
  "marketing-digital": [
    "google-ads-vs-facebook-ads-cual-elegir-para-tu-negocio",
    "tiktok-ads-la-nueva-frontera-del-marketing-digital",
    "email-marketing-estrategias-y-consejos",
  ],
  seo: [
    "keywords-la-base-de-tu-estrategia-seo",
    "perfil-de-empresa-en-google-por-que-es-importante",
    "seo-local-para-negocios-en-paraguay",
  ],
  apps: [
    "react-native-vs-flutter-que-elegir-para-tu-app",
    "pwa-vs-app-nativa-cual-necesita-tu-negocio",
    "como-monetizar-una-pagina-web",
  ],
  "agentes-ia": [
    "chatbots-con-ia-el-futuro-de-la-atencion-al-cliente",
    "whatsapp-business-api-automatiza-tu-atencion",
    "automatizacion-con-ia-para-pymes",
  ],
  automatizacion: [
    "automatizacion-con-ia-para-pymes",
    "whatsapp-business-api-automatiza-tu-atencion",
    "mercadopago-guia-completa-para-ecommerce",
  ],
  "diseno-ui-ux": [
    "tendencias-de-diseno-web-2026",
    "pwa-vs-app-nativa-cual-necesita-tu-negocio",
    "10-claves-para-crear-una-web-que-venda-y-capte-clientes",
  ],
  "mantenimiento-web": [
    "como-monetizar-una-pagina-web",
    "perfil-de-empresa-en-google-por-que-es-importante",
    "keywords-la-base-de-tu-estrategia-seo",
  ],
  "soporte-tecnico": [
    "disenador-web-freelance-vs-agencias-pros-y-contras",
    "email-marketing-estrategias-y-consejos",
    "chatbots-con-ia-el-futuro-de-la-atencion-al-cliente",
  ],
} as const

export type ServicioConArticulos = keyof typeof ARTICULOS_DEL_SERVICIO

export const carpetaDelBlog = (idioma: Idioma) => (idioma === "es" ? "/blog" : "/en/blog")

const temas = (post: BlogPost) => (post.categories?.length ? post.categories : [post.category])

/**
 * Los que siguen en la lista, dando la vuelta: casi todos del mismo tema y el último, el siguiente de cualquiera. Con los primeros de la
 * lista siempre, a doce de los dieciocho artículos les llegaba un solo enlace en todo el sitio.
 */
export function articulosRelacionados(posts: BlogPost[], post: BlogPost, cuantos = 3): BlogPost[] {
  const i = posts.findIndex((p) => p.slug === post.slug)
  const siguientes = [...posts.slice(i + 1), ...posts.slice(0, Math.max(i, 0))].filter((p) => p.slug !== post.slug)
  const delTema = siguientes.filter((p) => temas(p)[0] === temas(post)[0]).slice(0, cuantos - 1)
  return [...delTema, ...siguientes.filter((p) => !delTema.includes(p))].slice(0, cuantos)
}
