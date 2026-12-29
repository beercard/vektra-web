import { s, type Articulo } from "./tipos"

const actualizado = "29.12.2026"

/** Agentes de IA y automatización, en español. */
export const ia: Record<string, Articulo> = {
  "chatbots-con-ia-el-futuro-de-la-atencion-al-cliente": {
    titulo: "Chatbots con IA: qué pueden hacer hoy por tu atención al cliente",
    descripcion: "Qué resuelve bien un bot con inteligencia artificial, qué conviene dejarle a una persona y qué tenés que preparar antes de encenderlo.",
    seoTitulo: "Chatbots con IA para atención al cliente: guía práctica",
    actualizado,
    secciones: [
      s(
        "Qué cambió respecto del bot de opciones",
        "El bot de «marcá 1 para ventas» obliga al cliente a hablar como el sistema. Uno con inteligencia artificial entiende la pregunta como venga: «che, ¿siguen abiertos? necesito cambiar una remera que me quedó chica» trae un horario, un motivo y un producto, y puede contestar las tres cosas.",
        "La diferencia no es que suene simpático. Es que la persona no tiene que adivinar en qué opción cae su problema.",
      ),
      s(
        "Qué hace bien",
        [
          "Contestar lo que se repite: horarios, zonas de envío, formas de pago, garantías, requisitos.",
          "Buscar en tu catálogo a partir de una descripción vaga.",
          "Juntar los datos de un pedido o de un reclamo antes de pasarlo a una persona.",
          "Dar o cambiar turnos, si está conectado con la agenda.",
          "Responder a las dos de la mañana de un domingo.",
        ],
      ),
      s(
        "Qué conviene dejarle a una persona",
        [
          "Un reclamo de alguien enojado.",
          "Cualquier cosa que mueva plata: descuentos, devoluciones, refinanciar una deuda.",
          "Decisiones técnicas con riesgo: un diagnóstico, una medida, una instalación eléctrica.",
          "Todo lo que el bot no encontró escrito. Tiene que decir que no lo sabe, no inventar.",
        ],
      ),
      s(
        "De dónde saca las respuestas",
        "Un buen bot no contesta con lo que «sabe» el modelo: contesta con lo que vos le diste. Tu lista de precios, tus políticas de cambio, tus preguntas frecuentes, tu stock. Si esa información está vieja, el bot va a repetir información vieja con mucha seguridad.",
        "Por eso la mitad del trabajo no es técnica: es ordenar lo que hoy está en la cabeza de quien atiende.",
      ),
      s(
        "Qué preparar antes de encenderlo",
        [
          "Las treinta preguntas que más se repiten, con la respuesta que vos darías.",
          "Precios y stock conectados al sistema, no copiados en un documento.",
          "Las reglas claras: qué puede prometer y qué no.",
          "Tres situaciones en las que tiene que pasar la conversación, y a quién.",
          "Cómo se presenta: que diga que es un asistente automático desde el primer mensaje.",
        ],
      ),
      s(
        "El paso a una persona, bien hecho",
        "Tiene que ser fácil de pedir y no hacer repetir nada. Quien toma la conversación necesita ver el historial completo y un resumen de lo que ya se dijo. Si está fuera de horario, el bot avisa cuándo van a responder en lugar de dejar la charla en el aire.",
      ),
      s(
        "Privacidad: lo mínimo",
        "No le pidas al cliente datos que no hacen falta, y nunca una clave o el número completo de una tarjeta. En la Argentina, la Ley 25.326 da derecho a saber qué datos guardás, a corregirlos y a pedir que los borres: dejalo explicado en tu política de privacidad.",
      ),
      s(
        "Cómo saber si sirve",
        "Leé veinte conversaciones por semana, completas. Es aburrido y es lo que más enseña. Además, llevá la cuenta de cuatro números:",
        [
          "Cuántas resolvió sin una persona.",
          "Cuántas derivó, y por qué motivo.",
          "Cuánto tardó la primera respuesta.",
          "Cuántas terminaron en venta, turno o pedido.",
        ],
      ),
      s(
        "Cuánto cuesta y por dónde empezar",
        "Hay tres costos separados: armarlo, el uso mensual de la inteligencia artificial (que crece con la cantidad de mensajes) y el canal. En WhatsApp, además, algunos mensajes los cobra Meta: lo explicamos en la [guía de la API de WhatsApp](/blog/whatsapp-business-api-automatiza-tu-atencion).",
        "Empezá por un canal y un tema: por ejemplo, solo WhatsApp y solo consultas de envíos. Cuando eso ande solo, sumá otro. Es la forma en que armamos nuestros [agentes de IA](/servicios/agentes-ia).",
      ),
    ],
  },

  "automatizacion-con-ia-para-pymes": {
    titulo: "Automatización con IA para pymes: por dónde empezar",
    descripcion: "Seis tareas de todos los días que ya se pueden automatizar, cuáles se resuelven con una regla simple y cuáles no conviene dejar solas.",
    seoTitulo: "Automatización con IA para pymes: 6 ejemplos concretos",
    actualizado,
    secciones: [
      s(
        "Primero, encontrar la tarea",
        "La mejor candidata no es la más vistosa. Es la que se hace todos los días, casi siempre igual, y que nadie quiere hacer. Pedile a cada persona del equipo que anote durante una semana qué hizo más de cinco veces. Esa lista vale más que cualquier demostración.",
      ),
      s(
        "Seis ejemplos que ya funcionan",
        [
          "Cargar facturas de proveedores desde una foto o un PDF: la IA lee los datos y una persona los confirma.",
          "Conciliar el banco: el sistema propone qué movimiento corresponde a cada cobro o pago.",
          "Armar un presupuesto a partir de un correo o de un mensaje del cliente, para revisarlo antes de enviarlo.",
          "Contestar consultas repetidas por WhatsApp y dejar el resto preparado para quien atiende.",
          "Recordar vencimientos y deudas, con el importe y el enlace de pago.",
          "Clasificar lo que entra: qué correo es un pedido, cuál un reclamo y cuál publicidad.",
        ],
      ),
      s(
        "No todo necesita inteligencia artificial",
        "Si podés explicar la tarea con «cuando pase esto, hacé esto otro», alcanza con una regla. Es más barata, más rápida y no se equivoca. La IA suma cuando hay que interpretar algo que llega de mil formas distintas.",
        {
          tabla: [
            ["Tarea", "Alcanza con una regla", "Conviene IA"],
            ["Avisar que una factura venció", "Sí", ""],
            ["Pasar un pedido de la tienda al stock", "Sí", ""],
            ["Leer una factura de compra en papel", "", "Sí"],
            ["Entender qué producto pide un mensaje", "", "Sí"],
            ["Calcular una comisión", "Sí", ""],
            ["Resumir una conversación larga", "", "Sí"],
          ],
        },
      ),
      s(
        "Qué no dejar sin que lo mire una persona",
        [
          "Emitir una factura o una nota de crédito.",
          "Pagar o transferir.",
          "Contestar un reclamo.",
          "Cambiar precios de toda la lista.",
          "Decidir sobre personas: contratar, sancionar, evaluar.",
        ],
      ),
      s(
        "Una prueba de dos semanas",
        "No hace falta un proyecto de seis meses para saber si conviene:",
        [
          "Día 1: elegí una sola tarea y medí cuánto tarda hoy, con reloj.",
          "Días 2 a 5: armá la versión más simple que funcione.",
          "Segunda semana: que corra en paralelo con lo de siempre y anotá cada error.",
          "Último día: compará tiempo ahorrado contra errores y contra lo que cuesta por mes.",
        ],
      ),
      s(
        "La cuenta que hay que hacer",
        "Si una tarea lleva 40 minutos por día, son unas 14 horas por mes. Multiplicalo por lo que te cuesta la hora de quien la hace y tenés el techo de lo que vale la pena gastar. Sumale siempre el mantenimiento: los proveedores cambian el formato de sus facturas y los sistemas se actualizan.",
      ),
      s(
        "Lo que suele salir mal",
        [
          "Automatizar un proceso desordenado: ahora el desorden va más rápido.",
          "Conectar todo con todo sin que nadie sepa cómo quedó armado.",
          "Datos repetidos en tres planillas, y la automatización leyendo la equivocada.",
          "No avisarle al equipo, que sigue haciendo la tarea a mano por las dudas.",
        ],
      ),
      s(
        "Con qué empezar según tu negocio",
        "Si vendés y facturás, casi siempre rinde más empezar por lo administrativo que por el marketing. En [nuestro ERP](https://erp.vektra.digital/funciones/whatsapp-e-ia) la carga de facturas de compra, la conciliación del banco y el asistente por chat ya están hechos: según el plan, vienen incluidos o se suman.",
        "Si lo tuyo es un proceso propio, contanos cuál es: hacemos [automatizaciones a medida](/servicios/automatizacion) y te decimos con honestidad cuándo no se justifica.",
      ),
    ],
  },

  "whatsapp-business-api-automatiza-tu-atencion": {
    titulo: "API de WhatsApp Business: qué es, cuánto cuesta y cuándo conviene",
    descripcion: "La diferencia entre la app gratuita y la API, qué mensajes cobra Meta, qué necesitás para empezar y qué automatizar primero.",
    seoTitulo: "API de WhatsApp Business: qué es y cuánto cuesta",
    actualizado,
    secciones: [
      s(
        "App o API: no son lo mismo",
        "La app WhatsApp Business es la que bajás al celular: gratis, para una persona o un equipo chico. La API no tiene pantalla propia. Es una conexión para que tu sistema (un ERP, una tienda, una bandeja compartida, un bot) mande y reciba mensajes con tu número.",
        {
          tabla: [
            ["", "App WhatsApp Business", "API"],
            ["Costo", "Gratis", "Meta cobra algunos mensajes, más el sistema que uses"],
            ["Quién atiende", "Una persona y pocos dispositivos vinculados", "Todo el equipo a la vez, con cada charla asignada"],
            ["Automatizar", "Saludo, ausencia y respuestas rápidas", "Avisos de pedidos, recordatorios, bots, cobros"],
            ["Conectarla con tu sistema", "No", "Sí, es para eso"],
            ["Escribir primero", "A mano, uno por uno", "Con plantillas aprobadas por Meta"],
          ],
        },
      ),
      s(
        "Cuándo conviene pasar a la API",
        [
          "Atienden dos o más personas y se pisan las respuestas.",
          "Los mensajes quedan sin contestar y nadie se entera.",
          "Mandás el mismo aviso muchas veces por día: «tu pedido salió», «mañana tenés turno».",
          "Querés que quede registro de cada conversación en la ficha del cliente.",
        ],
        "Si atendés solo y recibís veinte mensajes por día, la app alcanza. No gastes de más.",
      ),
      s(
        "La regla de las 24 horas",
        "Es lo que más confunde y lo más importante. Cuando un cliente te escribe, se abre una ventana de 24 horas en la que le podés contestar lo que quieras. Pasado ese tiempo, solo podés volver a escribirle con una plantilla: un texto que Meta aprobó antes.",
        "Por eso conviene tener listas cuatro o cinco plantillas desde el primer día: pedido en camino, turno de mañana, presupuesto enviado, pago pendiente.",
      ),
      s(
        "Qué cobra Meta",
        "Desde julio de 2025 Meta cobra por mensaje entregado. El precio depende del país y del tipo: marketing, utilidad, autenticación o servicio.",
        "En octubre de 2026 sumó un cambio que muchos artículos todavía no cuentan: las respuestas dentro de las 24 horas, que eran gratis, ahora también se cobran. Quedan sin cargo los primeros 1.000 mensajes de servicio por número y por mes, y los de quien llega desde un anuncio que abre WhatsApp, hasta por siete días.",
        "En la Argentina, a esa fecha, una respuesta o un aviso de utilidad cuesta $ 37,68 y una promoción $ 89,56. Con 2.000 respuestas en el mes pagás las mil que pasan el tope: unos $ 37.700. Por eso conviene contestar todo en un solo mensaje y no en cinco cortitos.",
        "La lista vigente está en la [página de precios de Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing). A eso sumale lo que cueste el sistema que uses.",
      ),
      s(
        "Qué necesitás para empezar",
        [
          "Una cuenta de empresa en Meta, verificada con los datos fiscales.",
          "Un número: uno nuevo o el que ya usás. Hoy se puede conectar el número de la app y seguir usándola en el celular.",
          "Un sistema que hable con la API, propio o de un proveedor.",
          "Las plantillas escritas y aprobadas.",
          "El permiso de tus clientes para que les escribas, anotado en algún lado.",
        ],
      ),
      s(
        "Qué automatizar primero",
        [
          "El aviso de «recibimos tu consulta» con el horario en que van a responder.",
          "El estado del pedido, que es lo que más se pregunta.",
          "El recordatorio del turno o de la visita, con opción de cambiarlo.",
          "El presupuesto en PDF, con un recordatorio a los tres días.",
          "Las preguntas repetidas, con un asistente que derive cuando no sabe.",
        ],
      ),
      s(
        "Bots con inteligencia artificial: la regla nueva",
        "Desde el 15 de enero de 2026 Meta no deja usar la API para ofrecer un asistente de propósito general, de los que contestan sobre cualquier tema. Sí permite que un negocio use inteligencia artificial para atender a sus propios clientes.",
        "En la práctica, tu bot tiene que hablar de lo tuyo: productos, pedidos, turnos. Lo que se va de tema, lo deriva o lo dice.",
      ),
      s(
        "Cómo no perder el número",
        "Meta mira cuánta gente te bloquea o te denuncia. Si es mucha, te limita y te puede suspender. No compres listas, no mandes promociones a quien solo te preguntó un precio una vez, y poné siempre una forma de dejar de recibir mensajes.",
        "Desconfiá de los programas que prometen «envíos masivos sin API»: van contra las condiciones de WhatsApp y el número que se pierde es el tuyo.",
      ),
      s(
        "Cómo lo resolvemos nosotros",
        "En [nuestro ERP](https://erp.vektra.digital/funciones/whatsapp-e-ia) las conversaciones llegan a una bandeja compartida, al lado de la ficha del cliente, y el asistente puede contestar con los datos del sistema. Si ya tenés otro sistema, te lo conectamos: es parte de [agentes de IA](/servicios/agentes-ia).",
      ),
    ],
  },
}
