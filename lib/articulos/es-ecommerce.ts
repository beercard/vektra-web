import { s, type Articulo } from "./tipos"

const actualizado = "29.12.2026"

/** Tiendas online y cobros, en español. */
export const ecommerce: Record<string, Articulo> = {
  "como-monetizar-una-pagina-web": {
    titulo: "Cómo monetizar una página web: seis formas y cuánto rinden",
    descripcion: "Publicidad, afiliados, productos propios, servicios, suscripciones y patrocinios: qué pide cada una y con cuántas visitas empieza a tener sentido.",
    seoTitulo: "Cómo monetizar una página web: 6 formas comparadas",
    actualizado,
    secciones: [
      s(
        "La pregunta de fondo",
        "No es «cómo pongo anuncios», es «qué puede querer la gente que entra acá». Un blog de recetas y un sitio de repuestos de tractores pueden tener las mismas visitas y ganar cosas muy distintas.",
      ),
      s(
        "Las seis formas, comparadas",
        {
          tabla: [
            ["Forma", "Cuándo tiene sentido", "Lo que cuesta"],
            ["Publicidad (AdSense y similares)", "Muchas visitas, tema general", "Poco trabajo, poco ingreso por visita"],
            ["Afiliados", "Contenido que ayuda a elegir un producto", "Escribir comparativas honestas y mantenerlas"],
            ["Productos propios", "Sabés hacer algo que se puede vender muchas veces", "Crearlo una vez y atender consultas"],
            ["Servicios", "Pocas visitas, pero de gente que necesita lo tuyo", "Tu tiempo"],
            ["Suscripción", "Contenido o herramienta que se usa todas las semanas", "Publicar siempre, sin fallar"],
            ["Patrocinios", "Un tema muy específico y un público fiel", "Buscar y sostener la relación con las marcas"],
          ],
        },
      ),
      s(
        "Publicidad: hacé la cuenta antes",
        "Los anuncios se pagan por mil páginas vistas y el valor cambia mucho según el tema y el país. Para hacerte una idea, si te pagaran un dólar cada mil páginas, para juntar cien dólares por mes necesitás cien mil páginas vistas.",
        "Google pide que el contenido sea tuyo, que seas mayor de edad y que el sitio cumpla sus políticas. Demasiados anuncios hacen más lento el sitio y espantan a la gente: menos y mejor ubicados rinde más.",
      ),
      s(
        "Afiliados: ganás si ayudás a elegir",
        "Recomendás un producto con un enlace y cobrás una comisión si la persona compra. En la Argentina, Mercado Libre tiene desde 2026 su [programa de afiliados y creadores](https://www.mercadolibre.com.ar/l/afiliados). Funciona cuando probaste lo que recomendás y decís también lo malo.",
        "Avisá siempre que el enlace es de afiliado. Además de ser lo correcto, a los lectores no les molesta: les molesta descubrirlo después.",
      ),
      s(
        "Servicios: la mejor con pocas visitas",
        "Con quinientas visitas por mes no vivís de la publicidad. Pero si son de personas que buscan un contador para monotributistas y vos sos contador, con tres clientes por mes ya cambió la historia. Es la forma más rápida y la que menos se nombra.",
        "Necesita dos cosas: una página que explique el servicio con su precio orientativo y un contacto que alguien conteste el mismo día.",
      ),
      s(
        "Productos propios",
        [
          "Un curso o una guía que resuelva un problema puntual.",
          "Plantillas: contratos, planillas, diseños.",
          "Una herramienta chica por la que alguien pagaría todos los meses.",
          "Mercadería, si ya tenés una comunidad que la quiera.",
        ],
      ),
      s(
        "Por dónde empezar según tus visitas",
        {
          tabla: [
            ["Visitas por mes", "Empezá por"],
            ["Menos de 1.000", "Servicios o un producto propio"],
            ["Entre 1.000 y 20.000", "Afiliados y servicios"],
            ["Más de 20.000", "Sumá publicidad y buscá un patrocinador"],
            ["Público muy fiel, aunque sea chico", "Suscripción"],
          ],
        },
      ),
      s(
        "Impuestos: lo que cobrás se factura",
        "También si te paga una empresa de afuera. En la Argentina eso puede ser una factura de exportación, y hay beneficios que dependen de hacerla bien. Preguntale a tu contador antes del primer cobro; si querés leer cómo es, está explicado en [factura de exportación electrónica](https://erp.vektra.digital/factura-de-exportacion-electronica).",
      ),
      s(
        "Los errores que más caros salen",
        [
          "Llenar de anuncios un sitio con pocas visitas.",
          "Depender de una sola fuente de ingreso o de un solo buscador.",
          "Copiar contenido: además de ser ilegal, no posiciona.",
          "Recomendar algo solo porque paga más.",
        ],
      ),
    ],
  },

  "mercadopago-guia-completa-para-ecommerce": {
    titulo: "Mercado Pago para tu tienda online: guía completa",
    descripcion: "Qué forma de cobrar elegir, de qué depende lo que te descuentan, cómo manejar pagos pendientes y contracargos, y cómo saber cuánto te quedó.",
    seoTitulo: "Mercado Pago para e-commerce: guía completa",
    actualizado,
    secciones: [
      s(
        "Las formas de cobrar por internet",
        "Todas usan la misma cuenta. Cambia cuánto trabajo lleva ponerlas y cuánto control tenés sobre la pantalla de pago.",
        {
          tabla: [
            ["Forma", "Para quién", "Qué hace falta"],
            ["Link de pago", "Vender por WhatsApp o Instagram, sin web", "Nada: se crea desde la app"],
            ["Checkout Pro", "Tiendas que quieren empezar rápido", "Conectar la tienda; el pago se hace en la página de Mercado Pago"],
            ["Checkout Bricks", "Pagar sin salir de tu sitio, con piezas ya hechas", "Un programador, pocos días"],
            ["Checkout API", "Una pantalla de pago totalmente propia", "Un programador y más pruebas"],
          ],
        },
      ),
      s(
        "Cuál elegir",
        "Si tu tienda está en Tiendanube, WooCommerce o Shopify, la conexión ya existe: usala y no gastes en desarrollo. Con WooCommerce es un complemento oficial y gratuito.",
        "La pantalla propia solo se justifica cuando vendés mucho y medís que la gente abandona al salir de tu sitio. Antes de eso, la confianza que da ver el logo de Mercado Pago juega a favor.",
      ),
      s(
        "De qué depende lo que te descuentan",
        "De dos cosas: con qué paga el cliente y cuándo querés tener la plata. Cuanto antes la liberás, más cara es la comisión. Si no estás apurado, elegir un plazo más largo es la rebaja más fácil que vas a conseguir.",
        "A la comisión se le suma el IVA y, según tu provincia y tu situación fiscal, retenciones de impuestos. Los porcentajes cambian: miralos siempre en [la página de costos de Mercado Pago](https://www.mercadopago.com.ar/ayuda/26748) y no en un artículo.",
      ),
      s(
        "Un ejemplo con números",
        "Vendés a $ 50.000 y supongamos que la comisión, con su IVA, suma 7 %. Te descuentan $ 3.500 y recibís $ 46.500, y todavía faltan el envío y los impuestos que te retengan. Si tu ganancia era de $ 10.000, un tercio se fue en cobrar.",
        "No es motivo para no usarlo: es motivo para ponerlo en el precio. Probá con tus valores en la [calculadora de margen](https://erp.vektra.digital/herramientas/calculadora-de-margen).",
      ),
      s(
        "Cuotas",
        "Hay dos formas. Con interés, las paga el cliente y a vos no te cambia nada. Sin interés, el costo lo pagás vos y puede ser alto. Ofrecelas en los productos con margen suficiente y no en toda la tienda, y revisá el costo cada vez que cambie: en la Argentina cambia seguido.",
      ),
      s(
        "Los estados de un pago",
        [
          "Aprobado: recién ahí se entrega.",
          "Pendiente: el cliente eligió pagar en efectivo o la tarjeta está en revisión. Reservá el producto por un plazo corto y avisale.",
          "Rechazado: ofrecé otro medio en la misma pantalla. Muchas ventas se salvan ahí.",
          "Devuelto o en contracargo: la plata sale de tu cuenta.",
        ],
        "El error más caro es dar por pagado un pedido porque el cliente volvió a la página de «gracias». Lo que vale es el aviso que manda Mercado Pago a tu sistema, o el estado que ves en tu cuenta.",
      ),
      s(
        "Devoluciones y contracargos",
        "Podés devolver un pago, entero o en parte, hasta 180 días después de aprobado y mientras tengas saldo en la cuenta.",
        "Un contracargo es otra cosa: el cliente desconoce la compra en su banco y el banco te saca la plata mientras se resuelve. Para defenderte necesitás pruebas, así que guardá siempre la constancia de entrega con nombre, documento y firma, y las conversaciones.",
      ),
      s(
        "Saber cuánto te quedó",
        "Si vendiste $ 1.000.000 en el mes, en la cuenta no hay $ 1.000.000. Para que cierre, cada venta tiene que quedar con tres números: lo que pagó el cliente, lo que te descontaron y lo que se acreditó.",
        "A mano, con diez ventas por día, se vuelve imposible. En [nuestro ERP](https://erp.vektra.digital/integraciones/mercado-pago) cada cobro entra con su comisión, se junta con la factura y ves el costo real de cada medio.",
      ),
      s(
        "Lista antes de publicar",
        [
          "Compraste algo en tu propia tienda, con una tarjeta real, y lo devolviste.",
          "Probaste un pago rechazado y uno pendiente.",
          "El pedido cambia de estado solo cuando se aprueba el pago.",
          "El correo de confirmación llega y dice qué compró.",
          "Sabés quién contesta si alguien reclama un cobro.",
        ],
        "Si querés que dejemos todo andando, es parte del [servicio de tienda online](/servicios/tienda-online).",
      ),
    ],
  },

  "woocommerce-vs-tiendanube-cual-es-mejor-para-argentina": {
    titulo: "WooCommerce vs Tiendanube: cuál conviene en la Argentina",
    descripcion: "Una se alquila y la otra es tuya. Comparamos costos, comisiones, mantenimiento y qué pasa el día que querés cambiarte.",
    seoTitulo: "WooCommerce o Tiendanube: cuál conviene en Argentina",
    actualizado,
    secciones: [
      s(
        "La diferencia en una línea",
        "Tiendanube es un servicio que se paga por mes: ellos se ocupan del servidor, las actualizaciones y la seguridad. WooCommerce es un programa gratuito que instalás en tu propio WordPress: es tuyo, y también son tuyos los problemas.",
      ),
      s(
        "Lado a lado",
        {
          tabla: [
            ["", "Tiendanube", "WooCommerce"],
            ["Ponerla en marcha", "Días, sin programar", "Semanas, con alguien que sepa"],
            ["Costo fijo", "Plan mensual. Hay uno gratis, que solo cobra con Pago Nube", "Hosting, dominio y complementos pagos"],
            ["Comisión de la plataforma", "Ninguna si cobrás con Pago Nube. Con otro medio, 2 %, 1 % o 0,7 % por venta según el plan", "Ninguna"],
            ["Cambiar el diseño", "Dentro de lo que permite la plantilla", "Sin límite"],
            ["Mantenimiento", "Incluido", "Por tu cuenta: actualizaciones, copias y seguridad"],
            ["Contenido y blog", "Básico", "Muy completo: es WordPress"],
            ["Si te vas", "Te llevás productos y clientes, no el diseño", "Te llevás todo"],
          ],
        },
      ),
      s(
        "Elegí Tiendanube si…",
        [
          "Es tu primera tienda y querés vender este mes.",
          "No tenés a nadie que atienda lo técnico.",
          "Vendés productos comunes: con talle, color y stock.",
          "Preferís un costo fijo y previsible.",
        ],
      ),
      s(
        "Elegí WooCommerce si…",
        [
          "Necesitás algo que las plataformas no traen: precios por cliente, presupuestos, productos a medida.",
          "El contenido es parte de cómo te encuentran.",
          "Ya tenés un sitio en WordPress con visitas.",
          "Contás con alguien que la mantenga todos los meses. Sin eso, no.",
        ],
      ),
      s(
        "El costo que no se ve",
        "En Tiendanube: las aplicaciones. Cada una parece barata y con cinco ya pagaste otro plan. Hacé la lista de lo que vas a necesitar y sumalo antes de decidir.",
        "En WooCommerce: el tiempo. Una tienda sin actualizar durante un año es una puerta abierta, y arreglarla después de un ataque cuesta más que haberla cuidado. Calculá un [mantenimiento mensual](/servicios/mantenimiento-web) desde el principio.",
      ),
      s(
        "Cobros y envíos",
        "Las dos se conectan con Mercado Pago y con los correos más usados. En Tiendanube prestá atención a esto: si cobrás con Mercado Pago en lugar de Pago Nube, pagás la comisión de Mercado Pago y además la de la plataforma. Los planes vigentes están en [su página](https://www.tiendanube.com/planes-y-precios?c=AR).",
        "Con WooCommerce no hay esa segunda comisión, y Mercado Pago tiene un complemento oficial y gratuito. Los detalles de qué te descuentan están en la [guía de Mercado Pago](/blog/mercadopago-guia-completa-para-ecommerce).",
      ),
      s(
        "Factura y stock, en las dos",
        "Ninguna de las dos lleva tu contabilidad ni sabe qué vendiste en el mostrador. Si tenés local y tienda, el problema aparece rápido: vendés online algo que ya se fue por la puerta.",
        "La solución es que el stock viva en un solo lugar y las tiendas lo lean. Así funciona la conexión de nuestro ERP con [Tiendanube](https://erp.vektra.digital/integraciones/tienda-nube) y con [WooCommerce](https://erp.vektra.digital/integraciones/woocommerce): el pedido entra, se factura y descuenta el stock de todos lados.",
      ),
      s(
        "Cambiar de una a otra",
        "Se puede, y no hace falta empezar de cero. Productos y clientes se exportan en una planilla. Lo que se pierde si nadie lo cuida es el lugar en Google: cada dirección vieja tiene que llevar a la nueva. Guardá la lista de direcciones antes de cerrar la tienda anterior.",
      ),
      s(
        "Lo que elegiríamos",
        "Para la mayoría de los comercios que arrancan, Tiendanube. Para quien ya vende, tiene contenido o necesita algo a medida, WooCommerce bien mantenida. Hacemos las dos, así que no ganamos más por recomendarte una: contanos qué vendés y lo vemos en [contacto](/contacto).",
      ),
    ],
  },

  "como-crear-una-tienda-online-exitosa-en-argentina": {
    titulo: "Cómo crear una tienda online en la Argentina, paso a paso",
    descripcion: "De la cuenta de cuánto te queda por venta a lo que la ley te pide mostrar. Un recorrido completo, con los errores que más plata cuestan.",
    seoTitulo: "Cómo crear una tienda online en Argentina, paso a paso",
    actualizado,
    secciones: [
      s(
        "Paso 1: la cuenta, antes que la tienda",
        "Tomá tu producto más vendido y restale todo: costo, embalaje, comisión del cobro, envío si lo pagás vos, impuestos y lo que te cueste conseguir al cliente. Si lo que queda no paga tu tiempo, la tienda online va a multiplicar un problema y no una ganancia.",
        "Esa cuenta también te dice desde qué importe podés regalar el envío.",
      ),
      s(
        "Paso 2: elegir la plataforma",
        "Si es tu primera tienda, una plataforma alquilada te deja vender este mes. Si ya vendés y necesitás algo a medida, conviene una propia. Lo comparamos con costos en [WooCommerce o Tiendanube](/blog/woocommerce-vs-tiendanube-cual-es-mejor-para-argentina).",
        "El dominio registralo vos en [NIC Argentina](https://nic.ar/), con tu CUIT y tu clave fiscal. Es lo único de la tienda que no se puede volver a hacer.",
      ),
      s(
        "Paso 3: los productos",
        [
          "Empezá con veinte bien cargados y no con trescientos a medias.",
          "Cuatro fotos por producto: entero, detalle, en uso y con algo que muestre el tamaño.",
          "En la descripción, lo que preguntarían en el local: medidas, material, garantía, qué trae la caja.",
          "Un código por producto, el mismo que usás en el depósito.",
        ],
      ),
      s(
        "Paso 4: cobros",
        "Mercado Pago más transferencia con descuento cubre casi todo. Ofrecé cuotas donde el margen lo permita y poné el costo de cobrar dentro del precio. Está explicado en la [guía de Mercado Pago](/blog/mercadopago-guia-completa-para-ecommerce).",
      ),
      s(
        "Paso 5: envíos",
        "Es donde más ventas se pierden. Mostrá el costo antes del último paso, ofrecé retiro sin cargo si tenés local y decí un plazo que puedas cumplir. Un pedido que llega en cinco días cuando prometiste siete deja a un cliente contento; uno que llega en cinco cuando prometiste tres, no.",
      ),
      s(
        "Paso 6: lo que la ley te pide mostrar",
        "Si le vendés a consumidores, tu tienda tiene que mostrar:",
        [
          "El botón de arrepentimiento, visible apenas se entra y sin pedir que se registren. Quien compró tiene diez días corridos desde que recibe el producto, y la devolución la pagás vos. Dentro de las 24 horas le tenés que dar un código del trámite.",
          "El precio final con todos los impuestos. Desde abril de 2025 la norma pide sumar, en letra más chica, el «precio sin impuestos nacionales».",
          "El logo de Data Fiscal de ARCA, con su enlace, en la página principal.",
          "En cada oferta, hasta cuándo vale, cuántas unidades hay y quién vende.",
          "Quién sos: razón social, CUIT, domicilio y un contacto que funcione.",
          "Cómo cuidás los datos de tus clientes y cómo pueden pedir que los borres.",
        ],
        "Las normas principales son la [Disposición 954/2025](https://www.boletinoficial.gob.ar/detalleAviso/primera/330827/20250904), la [Resolución 4/2025](https://www.boletinoficial.gob.ar/detalleAviso/primera/319787/20250117) y la [Ley 24.240](https://www.argentina.gob.ar/normativa/nacional/638/actualizacion). Cambian seguido: antes de abrir, confirmalas con tu contador o tu abogado.",
      ),
      s(
        "Paso 7: facturar",
        "Cada venta lleva su factura electrónica, también las que se cobran por Mercado Pago. Hacerlas a mano una por una funciona hasta que vendés diez por día. Conviene resolverlo desde el principio con un sistema que tome el pedido, facture y descuente el stock: así funciona la conexión de [nuestro ERP con las tiendas](https://erp.vektra.digital/funciones/tiendas).",
      ),
      s(
        "Paso 8: los primeros clientes",
        [
          "Tus clientes de siempre: avisales por WhatsApp o correo antes de gastar en anuncios.",
          "La ficha de Google con el enlace a la tienda.",
          "Una sola plataforma de anuncios al principio, con un tope de gasto por venta.",
          "Un motivo para la segunda compra adentro del paquete.",
        ],
      ),
      s(
        "Qué mirar los primeros noventa días",
        {
          tabla: [
            ["Si pasa esto…", "Mirá primero"],
            ["Entran pocos", "De dónde vienen: ficha de Google, redes, anuncios"],
            ["Entran y no agregan al carrito", "Fotos, precio y descripción"],
            ["Agregan y no compran", "Costo de envío y medios de pago"],
            ["Compran una vez", "Entrega, embalaje y lo que les escribís después"],
          ],
        },
      ),
      s(
        "Los errores que más plata cuestan",
        [
          "Vender algo que ya no tenés, porque el stock del local va por otro lado.",
          "No contestar el WhatsApp del sábado.",
          "Gastar en anuncios antes de haber comprado vos en tu propia tienda, desde un celular.",
          "Poner el dominio a nombre de quien te hizo la página.",
        ],
        "Si querés que la armemos juntos, mirá cómo trabajamos las [tiendas online](/servicios/tienda-online).",
      ),
    ],
  },
}
