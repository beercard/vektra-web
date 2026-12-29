export type BlogContentSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  /** La primera fila son los encabezados. */
  table?: string[][]
  /** Párrafos que van después de la lista o de la tabla. */
  after?: string[]
  image?: string
}

export type BlogPost = {
  id: number
  title: string
  description: string
  category: string
  date: string
  publishedAt?: string
  /** Última vez que se reescribió, «dd.mm.aaaa». */
  updatedAt?: string
  image: string
  hasImageTop: boolean
  slug: string
  categories: string[]
  content: BlogContentSection[]
  gallery?: string[]
  contentGenerated?: boolean
  seoTitle?: string
  seoDescription?: string
  keywords?: string[]
  contentRaw?: {
    intro?: string
    introImage?: string
    considerations?: string
    considerationsImage?: string
    strategy?: string
    strategyImage?: string
    bestPractices?: string
    bestPracticesImage?: string
    errors?: string
    errorsImage?: string
    conclusion?: string
    conclusionImage?: string
  }
}

export const categories = [
  "Todos",
  "Desarrollo web",
  "E-commerce",
  "Marketing digital",
  "SEO",
  "Agentes IA",
  "Apps",
]

export const blogPostsEn: BlogPost[] = []

/** Los artículos con los que arranca el sitio. El texto de cada uno está en `lib/articulos`; lo que se carga en el panel, en el almacén. */
export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Cómo crear una tienda online exitosa en Argentina",
    description: "Guía completa para emprendedores que quieren vender online. Desde elegir la plataforma hasta configurar los medios de pago más usados en Argentina.",
    category: "E-commerce",
    date: "15.01.2026",
    image: "/placeholder.svg?height=300&width=400",
    hasImageTop: true,
    slug: "como-crear-una-tienda-online-exitosa-en-argentina",
    categories: ["E-commerce", "Marketing digital"],
    content: [],
  },
  {
    id: 2,
    title: "Google Ads vs Facebook Ads: Cuál elegir para tu negocio",
    description: "Analizamos las ventajas y desventajas de cada plataforma publicitaria para ayudarte a decidir dónde invertir tu presupuesto de marketing.",
    category: "Marketing digital",
    date: "12.01.2026",
    image: "/placeholder.svg?height=300&width=400",
    hasImageTop: false,
    slug: "google-ads-vs-facebook-ads-cual-elegir-para-tu-negocio",
    categories: ["Marketing digital", "SEO"],
    content: [],
  },
  {
    id: 3,
    title: "Tendencias de diseño web 2026",
    description: "Las últimas tendencias en diseño web que dominarán este año. Desde minimalismo hasta animaciones interactivas.",
    category: "Desarrollo web",
    date: "10.01.2026",
    image: "/placeholder.svg?height=250&width=400",
    hasImageTop: true,
    slug: "tendencias-de-diseno-web-2026",
    categories: ["Desarrollo web", "SEO"],
    content: [],
  },
  {
    id: 4,
    title: "SEO local para negocios en Paraguay",
    description: "Estrategias de posicionamiento local para que tu negocio aparezca en las búsquedas de Google Maps y resultados locales.",
    category: "SEO",
    date: "08.01.2026",
    image: "/placeholder.svg?height=200&width=400",
    hasImageTop: false,
    slug: "seo-local-para-negocios-en-paraguay",
    categories: ["SEO", "Marketing digital"],
    content: [],
  },
  {
    id: 5,
    title: "Chatbots con IA: El futuro de la atención al cliente",
    description: "Cómo los agentes de inteligencia artificial están revolucionando la forma en que las empresas atienden a sus clientes 24/7.",
    category: "Agentes IA",
    date: "05.01.2026",
    image: "/placeholder.svg?height=280&width=400",
    hasImageTop: true,
    slug: "chatbots-con-ia-el-futuro-de-la-atencion-al-cliente",
    categories: ["Agentes IA", "Marketing digital"],
    content: [],
  },
  {
    id: 6,
    title: "Email marketing: estrategias y consejos",
    description: "El email marketing sigue siendo una de las herramientas más efectivas para conectar con tu audiencia y aumentar las ventas. Permite contactar directamente con los clientes.",
    category: "Marketing digital",
    date: "03.01.2026",
    image: "/placeholder.svg?height=220&width=400",
    hasImageTop: true,
    slug: "email-marketing-estrategias-y-consejos",
    categories: ["Marketing digital", "E-commerce"],
    content: [],
  },
  {
    id: 7,
    title: "10 claves para crear una web que venda y capte clientes",
    description: "Tener una página web hoy en día ya no es suficiente. Si realmente querés que tu web te ayude a vender o captar clientes, necesitás aplicar estas estrategias.",
    category: "Desarrollo web",
    date: "01.01.2026",
    image: "/placeholder.svg?height=260&width=400",
    hasImageTop: false,
    slug: "10-claves-para-crear-una-web-que-venda-y-capte-clientes",
    categories: ["Desarrollo web", "Marketing digital"],
    content: [],
  },
  {
    id: 8,
    title: "WooCommerce vs Tiendanube: Cuál es mejor para Argentina",
    description: "Comparativa detallada de las dos plataformas de e-commerce más populares en Argentina. Precios, funcionalidades y facilidad de uso.",
    category: "E-commerce",
    date: "28.12.2025",
    image: "/placeholder.svg?height=300&width=400",
    hasImageTop: false,
    slug: "woocommerce-vs-tiendanube-cual-es-mejor-para-argentina",
    categories: ["E-commerce", "Desarrollo web"],
    content: [],
  },
  {
    id: 9,
    title: "Cómo monetizar una página web",
    description: "Tener hoy en día una página web ya no es solo una cuestión de imagen para tu negocio, también puede ser una fuente real de ingresos.",
    category: "Marketing digital",
    date: "25.12.2025",
    image: "/placeholder.svg?height=240&width=400",
    hasImageTop: true,
    slug: "como-monetizar-una-pagina-web",
    categories: ["Marketing digital", "Desarrollo web"],
    content: [],
  },
  {
    id: 10,
    title: "React Native vs Flutter: Qué elegir para tu app",
    description: "Análisis completo de los dos frameworks más populares para desarrollo de aplicaciones móviles multiplataforma.",
    category: "Apps",
    date: "22.12.2025",
    image: "/placeholder.svg?height=300&width=400",
    hasImageTop: true,
    slug: "react-native-vs-flutter-que-elegir-para-tu-app",
    categories: ["Apps", "Desarrollo web"],
    content: [],
  },
  {
    id: 11,
    title: "Perfil de Empresa en Google: Por qué es importante",
    description: "En el mundo actual con tanta digitalización, la presencia online no es solo una opción para tu negocio, sino una necesidad.",
    category: "SEO",
    date: "20.12.2025",
    image: "/placeholder.svg?height=300&width=400",
    hasImageTop: false,
    slug: "perfil-de-empresa-en-google-por-que-es-importante",
    categories: ["SEO", "Marketing digital"],
    content: [],
  },
  {
    id: 12,
    title: "Automatización con IA para PyMEs",
    description: "Cómo las pequeñas y medianas empresas pueden aprovechar la inteligencia artificial para automatizar procesos y reducir costos.",
    category: "Agentes IA",
    date: "18.12.2025",
    image: "/placeholder.svg?height=270&width=400",
    hasImageTop: false,
    slug: "automatizacion-con-ia-para-pymes",
    categories: ["Agentes IA", "Marketing digital"],
    content: [],
  },
  {
    id: 13,
    title: "Diseñador web Freelance vs Agencias: Pros y contras",
    description: "Dar el paso de convertirse en freelance o autónomo y competir con agencias no es tarea fácil en este mundillo del diseño web. Requiere fuerza.",
    category: "Desarrollo web",
    date: "15.12.2025",
    image: "/placeholder.svg?height=300&width=400",
    hasImageTop: false,
    slug: "disenador-web-freelance-vs-agencias-pros-y-contras",
    categories: ["Desarrollo web", "Marketing digital"],
    content: [],
  },
  {
    id: 14,
    title: "MercadoPago: Guía completa para e-commerce",
    description: "Todo lo que necesitas saber para integrar MercadoPago en tu tienda online y ofrecer la mejor experiencia de pago a tus clientes.",
    category: "E-commerce",
    date: "12.12.2025",
    image: "/placeholder.svg?height=230&width=400",
    hasImageTop: true,
    slug: "mercadopago-guia-completa-para-ecommerce",
    categories: ["E-commerce", "Marketing digital"],
    content: [],
  },
  {
    id: 15,
    title: "TikTok Ads: La nueva frontera del marketing digital",
    description: "Cómo aprovechar TikTok para llegar a nuevas audiencias y generar ventas. Estrategias probadas para negocios de todo el mundo.",
    category: "Marketing digital",
    date: "10.12.2025",
    image: "/placeholder.svg?height=290&width=400",
    hasImageTop: true,
    slug: "tiktok-ads-la-nueva-frontera-del-marketing-digital",
    categories: ["Marketing digital", "SEO"],
    content: [],
  },
  {
    id: 16,
    title: "PWA vs App Nativa: Cuál necesita tu negocio",
    description: "Analizamos las Progressive Web Apps y las aplicaciones nativas para ayudarte a decidir cuál es la mejor opción para tu proyecto.",
    category: "Apps",
    date: "08.12.2025",
    image: "/placeholder.svg?height=300&width=400",
    hasImageTop: false,
    slug: "pwa-vs-app-nativa-cual-necesita-tu-negocio",
    categories: ["Apps", "Desarrollo web"],
    content: [],
  },
  {
    id: 17,
    title: "Keywords: La base de tu estrategia SEO",
    description: "Las keywords o palabras clave son la base de cualquier estrategia de marketing para que tu web aparezca en buscadores como Google y atraiga tráfico.",
    category: "SEO",
    date: "05.12.2025",
    image: "/placeholder.svg?height=250&width=400",
    hasImageTop: false,
    slug: "keywords-la-base-de-tu-estrategia-seo",
    categories: ["SEO", "Marketing digital"],
    content: [],
  },
  {
    id: 18,
    title: "WhatsApp Business API: Automatiza tu atención",
    description: "Guía práctica para implementar WhatsApp Business API y automatizar la atención con chatbots, integraciones y métricas reales.",
    category: "Agentes IA",
    date: "03.12.2025",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Whatsapp_chatting_outdoor_20180808.jpg",
    hasImageTop: true,
    slug: "whatsapp-business-api-automatiza-tu-atencion",
    categories: ["Agentes IA", "Marketing digital"],
    gallery: [
      "https://commons.wikimedia.org/wiki/Special:FilePath/Whatsapp_chatting_outdoor_20180808.jpg",
      "https://commons.wikimedia.org/wiki/Special:FilePath/Young_people_texting_on_smartphones_using_thumbs.JPG",
    ],
    content: [],
  },
]
