/**
 * Datos comerciales de los productos propios de Vektra (ERP, CRM y Alquileres) que usan /precios y
 * /servicios/{erp,crm,alquileres}.
 *
 * Fuente de verdad: el repositorio del ERP (`src/lib/planes.ts` y `src/components/sitio/productos.ts`). Si cambia un
 * precio, un límite o lo que incluye un plan allá, se actualiza acá: este sitio no inventa cifras. El CRM y Alquileres
 * todavía no tienen precio publicado, por eso no figuran montos ni ofertas para ellos.
 */

export const URL_ERP = "https://erp.vektra.digital"
export const URL_ERP_REGISTRO = "https://erp.vektra.digital/registro"
/**
 * Una página del sitio del ERP. Los enlaces van a la página que habla del tema y no todos a la portada: es como un buscador descubre las
 * páginas del ERP desde este sitio, que ya tiene indexado. `__tests__/enlaces-erp.test.ts` controla que cada una exista en su sitemap.
 */
export const enElErp = (ruta: `/${string}`) => `${URL_ERP}${ruta}`
export const URL_CRM = "https://crm.vektra.digital"
/** Vektra Alquileres (antes Vektra Hotel): la lista de espera sigue en el subdominio hotel por ahora. */
export const URL_ALQUILERES = "https://alquileres.vektra.digital"

/** Días de prueba gratis del ERP (las funciones del plan Pyme, el asistente con IA y la aplicación del rubro). */
export const DIAS_DE_PRUEBA = 7
/** En el pago anual se cobran 10 meses. */
export const MESES_COBRADOS_EN_ANUAL = 10
/** Descuento al contratar dos productos de Vektra. Los precios de los combos todavía no están publicados. */
export const DESCUENTO_COMBO = 20
/** Cada usuario por encima de los que trae el plan, por mes y sin IVA. */
export const PRECIO_USUARIO_ADICIONAL = 9_900

export interface PlanErp {
  id: "gratis" | "inicial" | "pyme" | "tecnico" | "pro" | "empresa"
  nombre: string
  lema: string
  /** Pesos por mes, sin IVA. */
  precioMensual: number
  usuarios: number
  /** null = sin límite. */
  comprobantesMes: number | null
  puntosVenta: number
  /** Lo que suma respecto del plan anterior (el primero lista todo). */
  incluye: string[]
  beneficios: string[]
  admiteAdicionales: boolean
  destacado?: boolean
}

export const PLANES_ERP: PlanErp[] = [
  {
    id: "gratis",
    nombre: "Gratis",
    lema: "Para facturar desde el primer día, sin pagar.",
    precioMensual: 0,
    usuarios: 1,
    comprobantesMes: 5,
    puntosVenta: 1,
    incluye: ["Facturación electrónica con CAE de ARCA", "Notas de crédito y débito", "Cobranzas y cuentas corrientes"],
    beneficios: ["Ayuda en línea", "Sin vencimiento"],
    admiteAdicionales: false,
  },
  {
    id: "inicial",
    nombre: "Inicial",
    lema: "Comercio o profesional que vende, factura y controla stock.",
    precioMensual: 54_900,
    usuarios: 2,
    comprobantesMes: 1_000,
    puntosVenta: 2,
    incluye: [
      "Todo lo del plan Gratis",
      "Presupuestos, pedidos y remitos",
      "Stock por depósito, ajustes y transferencias",
      "Mercado Libre, Tienda Nube y WooCommerce conectados con tu stock",
    ],
    beneficios: ["Soporte por email en el día", "Importación de clientes y artículos desde Excel"],
    admiteAdicionales: true,
  },
  {
    id: "pyme",
    nombre: "Pyme",
    lema: "La gestión completa: ventas, compras, pagos, bancos e impuestos.",
    precioMensual: 149_900,
    usuarios: 5,
    comprobantesMes: 2_500,
    puntosVenta: 5,
    incluye: [
      "Todo lo del plan Inicial",
      "Compras, Mis Comprobantes y órdenes de pago con retenciones",
      "Lectura de facturas de proveedores con IA",
      "Tesorería: cajas, bancos, cheques y ECHEQ",
      "Impuestos, Libro IVA Digital y contabilidad",
      "Cobros online, WhatsApp y roles a medida",
    ],
    beneficios: ["Soporte por email y WhatsApp", "Una hora de capacitación al empezar", "Migración de saldos iniciales"],
    admiteAdicionales: true,
    destacado: true,
  },
  {
    id: "tecnico",
    nombre: "Técnico",
    lema: "Para empresas de servicio técnico y de alquiler de equipos.",
    precioMensual: 169_900,
    usuarios: 6,
    comprobantesMes: 2_500,
    puntosVenta: 5,
    incluye: [
      "Todo lo del plan Pyme",
      "Órdenes, visitas, contratos, contadores y equipos con su historia",
      "La app del técnico, que sigue andando sin señal",
      "Portal para que tus clientes pidan servicio",
    ],
    beneficios: ["Soporte por email y WhatsApp", "300 páginas leídas con IA por mes"],
    admiteAdicionales: true,
  },
  {
    id: "pro",
    nombre: "Pro",
    lema: "Para empresas en expansión con mayor volumen comercial y sucursales.",
    precioMensual: 209_900,
    usuarios: 10,
    comprobantesMes: 5_000,
    puntosVenta: 10,
    incluye: ["Todo lo del plan Pyme", "API REST y webhooks", "800 páginas de escaneo con IA por mes"],
    beneficios: ["Soporte prioritario por WhatsApp y videollamada", "Capacitación avanzada para el equipo"],
    admiteAdicionales: true,
  },
  {
    id: "empresa",
    nombre: "Empresa",
    lema: "Más usuarios, API e integraciones, y el asistente de IA.",
    precioMensual: 299_900,
    usuarios: 25,
    comprobantesMes: null,
    puntosVenta: 20,
    incluye: ["Todo lo del plan Pro", "Asistente de IA incluido", "1.500 páginas de escaneo con IA por mes"],
    beneficios: [
      "Soporte prioritario con responsable asignado",
      "Capacitación por rol",
      "Migración asistida desde el sistema anterior",
    ],
    admiteAdicionales: true,
  },
]

export interface AdicionalErp {
  nombre: string
  detalle: string
  /** null = precio a confirmar. */
  precioMensual: number | null
  desde: string
  nota?: string
}

/** El asistente con IA como adicional, por mes y sin IVA. */
export const PRECIO_ASISTENTE = 24_900

export const ADICIONALES_ERP: AdicionalErp[] = [
  {
    nombre: "Servicio técnico",
    detalle:
      "Órdenes de servicio, calendario de técnicos, app del técnico (también sin señal), preventivos, mapa, portal de clientes y contratos de alquiler o abono por equipo.",
    precioMensual: 39_900,
    desde: "Inicial",
    nota: "Incluido en el plan Técnico",
  },
  {
    nombre: "WhatsApp",
    detalle: "WhatsApp Business conectado al ERP: envío de comprobantes, links de pago y atención desde el mismo sistema.",
    precioMensual: 29_900,
    desde: "Inicial",
    nota: "Incluido desde el plan Pyme",
  },
  {
    nombre: "Asistente IA",
    detalle: "Preguntale al sistema por ventas, deudas, stock y caja, o cómo se hace algo. Se activa con la aceptación de un administrador.",
    precioMensual: PRECIO_ASISTENTE,
    desde: "Inicial",
    nota: "Incluido en el plan Empresa",
  },
  {
    nombre: "API y webhooks",
    detalle: "API REST y avisos automáticos para conectar tu web, tu tienda u otro sistema.",
    precioMensual: 21_900,
    desde: "Pyme",
    nota: "Incluida desde el plan Pro",
  },
]

/** $ 44.900 — separador de miles con punto, sin depender del ICU del entorno (evita diferencias de hidratación). */
export function formatearPesos(n: number) {
  return `$${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`
}

export const precioAnual = (precioMensual: number) => precioMensual * MESES_COBRADOS_EN_ANUAL

/** Precio del plan pago más barato: lo usan los textos de «desde $…» para que nunca queden viejos. */
export const PRECIO_DESDE = formatearPesos(Math.min(...PLANES_ERP.filter((p) => p.precioMensual > 0).map((p) => p.precioMensual)))
