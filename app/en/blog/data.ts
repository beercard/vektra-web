
export type BlogContentSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  /** La primera fila son los encabezados. */
  table?: string[][]
  /** Párrafos que van después de la lista o de la tabla. */
  after?: string[]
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
    considerations?: string
    strategy?: string
    bestPractices?: string
    errors?: string
    conclusion?: string
  }
}

export const categories = [
  "All",
  "Web Development",
  "E-commerce",
  "Digital Marketing",
  "SEO",
  "AI Agents",
  "Apps",
]

/** Los artículos con los que arranca el sitio. El texto de cada uno está en `lib/articulos`; lo que se carga en el panel, en el almacén. */
export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "How to create a successful online store in Argentina",
    description: "Complete guide for entrepreneurs who want to sell online. From choosing the platform to configuring the most used payment methods in Argentina.",
    category: "E-commerce",
    date: "15.01.2026",
    image: "/placeholder.svg?height=300&width=400",
    hasImageTop: true,
    slug: "como-crear-una-tienda-online-exitosa-en-argentina",
    categories: ["E-commerce", "Digital Marketing"],
    content: [],
  },
  {
    id: 2,
    title: "Google Ads vs Facebook Ads: Which to choose for your business",
    description: "We analyze the advantages and disadvantages of each advertising platform to help you decide where to invest your marketing budget.",
    category: "Digital Marketing",
    date: "12.01.2026",
    image: "/placeholder.svg?height=300&width=400",
    hasImageTop: false,
    slug: "google-ads-vs-facebook-ads-cual-elegir-para-tu-negocio",
    categories: ["Digital Marketing", "SEO"],
    content: [],
  },
  {
    id: 3,
    title: "Web Design Trends 2026",
    description: "The latest web design trends that will dominate this year. From minimalism to interactive animations.",
    category: "Web Development",
    date: "10.01.2026",
    image: "/placeholder.svg?height=250&width=400",
    hasImageTop: true,
    slug: "tendencias-de-diseno-web-2026",
    categories: ["Web Development", "SEO"],
    content: [],
  },
  {
    id: 4,
    title: "Local SEO for businesses in Paraguay",
    description: "Local positioning strategies so your business appears in Google Maps searches and local results.",
    category: "SEO",
    date: "08.01.2026",
    image: "/placeholder.svg?height=200&width=400",
    hasImageTop: false,
    slug: "seo-local-para-negocios-en-paraguay",
    categories: ["SEO", "Digital Marketing"],
    content: [],
  },
  {
    id: 5,
    title: "AI Chatbots: The future of customer service",
    description: "How artificial intelligence agents are revolutionizing the way companies serve their customers 24/7.",
    category: "AI Agents",
    date: "05.01.2026",
    image: "/placeholder.svg?height=280&width=400",
    hasImageTop: true,
    slug: "chatbots-con-ia-el-futuro-de-la-atencion-al-cliente",
    categories: ["AI Agents", "Digital Marketing"],
    content: [],
  },
  {
    id: 6,
    title: "Email marketing: strategies and tips",
    description: "Email marketing remains one of the most effective tools to connect with your audience and increase sales. Allows direct contact with customers.",
    category: "Digital Marketing",
    date: "03.01.2026",
    image: "/placeholder.svg?height=220&width=400",
    hasImageTop: true,
    slug: "email-marketing-estrategias-y-consejos",
    categories: ["Digital Marketing", "E-commerce"],
    content: [],
  },
  {
    id: 7,
    title: "10 keys to creating a website that sells and attracts clients",
    description: "Having a website today is no longer enough. If you really want your website to help you sell or attract clients, you need to apply these strategies.",
    category: "Web Development",
    date: "01.01.2026",
    image: "/placeholder.svg?height=260&width=400",
    hasImageTop: false,
    slug: "10-claves-para-crear-una-web-que-venda-y-capte-clientes",
    categories: ["Web Development", "Digital Marketing"],
    content: [],
  },
  {
    id: 8,
    title: "WooCommerce vs Tiendanube: Which is better for Argentina",
    description: "Detailed comparison of the two most popular e-commerce platforms in Argentina. Prices, features, and ease of use.",
    category: "E-commerce",
    date: "28.12.2025",
    image: "/placeholder.svg?height=300&width=400",
    hasImageTop: false,
    slug: "woocommerce-vs-tiendanube-cual-es-mejor-para-argentina",
    categories: ["E-commerce", "Web Development"],
    content: [],
  },
  {
    id: 9,
    title: "How to monetize a website",
    description: "Having a website today is not just a matter of image for your business, it can also be a real source of income.",
    category: "Digital Marketing",
    date: "25.12.2025",
    image: "/placeholder.svg?height=240&width=400",
    hasImageTop: true,
    slug: "como-monetizar-una-pagina-web",
    categories: ["Digital Marketing", "Web Development"],
    content: [],
  },
  {
    id: 10,
    title: "React Native vs Flutter: What to choose for your app",
    description: "Complete analysis of the two most popular frameworks for cross-platform mobile application development.",
    category: "Apps",
    date: "22.12.2025",
    image: "/placeholder.svg?height=300&width=400",
    hasImageTop: true,
    slug: "react-native-vs-flutter-que-elegir-para-tu-app",
    categories: ["Apps", "Web Development"],
    content: [],
  },
  {
    id: 11,
    title: "Google Business Profile: Why it is important",
    description: "In today's world with so much digitization, online presence is not just an option for your business, but a necessity.",
    category: "SEO",
    date: "20.12.2025",
    image: "/placeholder.svg?height=300&width=400",
    hasImageTop: false,
    slug: "perfil-de-empresa-en-google-por-que-es-importante",
    categories: ["SEO", "Digital Marketing"],
    content: [],
  },
  {
    id: 12,
    title: "AI Automation for SMBs",
    description: "How small and medium-sized businesses can leverage artificial intelligence to automate processes and reduce costs.",
    category: "AI Agents",
    date: "18.12.2025",
    image: "/placeholder.svg?height=270&width=400",
    hasImageTop: false,
    slug: "automatizacion-con-ia-para-pymes",
    categories: ["AI Agents", "Digital Marketing"],
    content: [],
  },
  {
    id: 13,
    title: "Freelance Web Designer vs Agencies: Pros and Cons",
    description: "Taking the step to become a freelancer or self-employed and competing with agencies is not an easy task in this web design world. Requires strength.",
    category: "Web Development",
    date: "15.12.2025",
    image: "/placeholder.svg?height=300&width=400",
    hasImageTop: false,
    slug: "disenador-web-freelance-vs-agencias-pros-y-contras",
    categories: ["Web Development", "Digital Marketing"],
    content: [],
  },
  {
    id: 14,
    title: "MercadoPago: Complete guide for e-commerce",
    description: "Everything you need to know to integrate MercadoPago into your online store and offer the best payment experience to your customers.",
    category: "E-commerce",
    date: "12.12.2025",
    image: "/placeholder.svg?height=230&width=400",
    hasImageTop: true,
    slug: "mercadopago-guia-completa-para-ecommerce",
    categories: ["E-commerce", "Digital Marketing"],
    content: [],
  },
  {
    id: 15,
    title: "TikTok Ads: The new frontier of digital marketing",
    description: "How to leverage TikTok to reach new audiences and generate sales. Proven strategies for businesses worldwide.",
    category: "Digital Marketing",
    date: "10.12.2025",
    image: "/placeholder.svg?height=290&width=400",
    hasImageTop: true,
    slug: "tiktok-ads-la-nueva-frontera-del-marketing-digital",
    categories: ["Digital Marketing", "SEO"],
    content: [],
  },
  {
    id: 16,
    title: "PWA vs Native App: Which one does your business need",
    description: "We analyze Progressive Web Apps and native applications to help you decide which is the best option for your project.",
    category: "Apps",
    date: "08.12.2025",
    image: "/placeholder.svg?height=300&width=400",
    hasImageTop: false,
    slug: "pwa-vs-app-nativa-cual-necesita-tu-negocio",
    categories: ["Apps", "Web Development"],
    content: [],
  },
  {
    id: 17,
    title: "Keywords: The foundation of your SEO strategy",
    description: "Keywords are the basis of any marketing strategy so that your website appears in search engines like Google and attracts traffic.",
    category: "SEO",
    date: "05.12.2025",
    image: "/placeholder.svg?height=250&width=400",
    hasImageTop: false,
    slug: "keywords-la-base-de-tu-estrategia-seo",
    categories: ["SEO", "Digital Marketing"],
    content: [],
  },
  {
    id: 18,
    title: "WhatsApp Business API: Automate your support",
    description: "Practical guide to implement WhatsApp Business API and automate attention with chatbots, integrations, and real metrics.",
    category: "AI Agents",
    date: "03.12.2025",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Whatsapp_chatting_outdoor_20180808.jpg",
    hasImageTop: true,
    slug: "whatsapp-business-api-automatiza-tu-atencion",
    categories: ["AI Agents", "Digital Marketing"],
    gallery: [
      "https://commons.wikimedia.org/wiki/Special:FilePath/Whatsapp_chatting_outdoor_20180808.jpg",
      "https://commons.wikimedia.org/wiki/Special:FilePath/Young_people_texting_on_smartphones_using_thumbs.JPG",
    ],
    content: [],
  },
]
