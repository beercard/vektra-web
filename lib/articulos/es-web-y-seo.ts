import { s, type Articulo } from "./tipos"

const actualizado = "29.12.2026"

/** Desarrollo web y SEO, en español. */
export const webYSeo: Record<string, Articulo> = {
  "10-claves-para-crear-una-web-que-venda-y-capte-clientes": {
    titulo: "10 claves para crear una web que venda y capte clientes",
    descripcion: "Diez decisiones concretas que separan una web que trae consultas de una que solo queda linda. Con ejemplos y una lista para revisar la tuya.",
    seoTitulo: "Cómo hacer una web que venda: 10 claves con ejemplos",
    actualizado,
    secciones: [
      s(
        "1. Que se entienda en cinco segundos",
        "Lo primero que se lee tiene que decir qué ofrecés, para quién y en qué zona. «Soluciones integrales para tu empresa» no dice nada. «Instalamos y reparamos aires acondicionados en Corrientes capital» sí.",
        "La prueba es simple: mostrale la portada a alguien que no te conoce, sacásela a los cinco segundos y pedile que te cuente a qué te dedicás. Si duda, el problema está en el texto y no en el diseño.",
      ),
      s(
        "2. Una acción principal por página",
        "Pedir presupuesto, comprar o reservar un turno: elegí una. Cuando un botón compite con otros cinco, la persona no elige ninguno.",
        "Repetí esa misma acción arriba, en el medio y al final. Quien ya se decidió no tiene que volver a buscarla.",
      ),
      s(
        "3. El precio, o al menos desde cuánto",
        "«Consultar precio» espanta a dos grupos: los que no llegan a pagarlo y los que sí, pero no quieren pasar por un vendedor para enterarse. Si cada trabajo es distinto, publicá un «desde» o dos ejemplos reales con lo que incluyó cada uno.",
      ),
      s(
        "4. Pruebas que se puedan comprobar",
        "Una foto de tu equipo trabajando vale más que diez de banco de imágenes. Un cliente con nombre y apellido vale más que una frase anónima entre comillas.",
        "Si tenés reseñas en Google, enlazalas: que la persona pueda ir a leerlas por su cuenta es lo que las hace creíbles.",
      ),
      s(
        "5. Pensada para el teléfono, no adaptada",
        "Abrí tu web en tu propio celular, con datos y no con wifi. Mirá si el botón principal se alcanza con el pulgar, si el teléfono se puede tocar para llamar y si los formularios abren el teclado que corresponde.",
      ),
      s(
        "6. Que cargue rápido",
        "Google recomienda que lo principal de la página se vea en 2,5 segundos o menos. Lo que más la frena suele ser siempre lo mismo: fotos enormes, carruseles, videos que arrancan solos y complementos que nadie usa.",
        "Podés medir la tuya gratis en [PageSpeed Insights](https://pagespeed.web.dev/). Mirá la nota de celular, que es la exigente.",
      ),
      s(
        "7. Un contacto que alguien contesta",
        "Tres datos alcanzan para empezar una conversación: nombre, cómo responderte y qué necesitás. Cada campo de más baja la cantidad de consultas.",
        "Decí en cuánto respondés y cumplilo. Una web que promete respuesta en el día y tarda tres te hace perder más clientes que no prometer nada.",
      ),
      s(
        "8. Una página por servicio",
        "Si hacés instalación, reparación y mantenimiento, cada uno merece su página, con sus fotos, su precio orientativo y sus preguntas. Así aparecés cuando alguien busca justo eso, y la persona llega a lo que necesita sin revolver un listado.",
      ),
      s(
        "9. Las preguntas de siempre, contestadas",
        "Anotá durante una semana lo que te preguntan por WhatsApp: si cobrás la visita, si hacés factura A, cuánto demora, qué garantía das. Esas respuestas son el mejor contenido que puede tener tu web, y te ahorran escribirlas de nuevo cada vez.",
      ),
      s(
        "10. Medir consultas y no visitas",
        "Mil visitas sin una consulta valen menos que cincuenta con cinco. Configurá la medición para contar envíos de formulario, toques en el teléfono y toques en WhatsApp, y mirá de qué página salió cada uno.",
      ),
      s(
        "Lista para revisar la tuya hoy",
        "Si contestás que no a tres o más, empezá por ahí antes de pensar en un rediseño. Si preferís que lo hagamos nosotros, este es el [servicio de diseño web](/servicios/diseno-web), con [precios publicados](/precios).",
        [
          "¿La primera frase dice qué hacés y dónde?",
          "¿Hay un solo botón principal y aparece más de una vez?",
          "¿Se ve un precio o un «desde»?",
          "¿Las fotos son tuyas?",
          "¿En el celular carga en menos de tres segundos?",
          "¿El formulario pide tres datos o menos?",
          "¿Cada servicio tiene su página?",
          "¿Sabés cuántas consultas trajo el mes pasado?",
        ],
      ),
    ],
  },

  "keywords-la-base-de-tu-estrategia-seo": {
    titulo: "Keywords: la base de tu estrategia SEO",
    descripcion: "Cómo encontrar las palabras que usan tus clientes, cuáles conviene atacar primero y dónde ponerlas. Con un ejemplo completo de un negocio chico.",
    seoTitulo: "Keywords: cómo elegir palabras clave para tu negocio",
    actualizado,
    secciones: [
      s(
        "Qué es una palabra clave, y qué no",
        "Una palabra clave es lo que alguien escribe en el buscador cuando necesita algo. No es lo que vos llamás a tu producto: es lo que lo llama tu cliente. Un fabricante vende «equipos split inverter»; la gente busca «aire acondicionado que gaste poca luz».",
        "Por eso el primer paso no es una herramienta. Es escuchar cómo piden las cosas quienes ya te compran.",
      ),
      s(
        "La intención importa más que la cantidad",
        "Dos búsquedas parecidas pueden venir de personas en momentos muy distintos. Tomemos un service de aires acondicionados:",
        {
          tabla: [
            ["Lo que escribe", "Qué quiere", "Qué página le sirve"],
            ["por qué el aire acondicionado no enfría", "Entender el problema", "Un artículo que explique las causas y cuándo llamar a un técnico"],
            ["service aire acondicionado Corrientes", "Contratar ahora", "La página del servicio, con zona, precio de la visita y botón de contacto"],
            ["split inverter 3000 frigorías precio", "Comparar para comprar", "El producto o una comparativa"],
            ["el nombre de tu negocio", "Encontrarte", "Tu portada y tu ficha de Google"],
          ],
        },
      ),
      s(
        "De dónde sacar palabras reales",
        "Con estas cinco fuentes alcanza para empezar, y las cinco son gratis:",
        [
          "Tus propios mensajes: los últimos cien chats y correos, copiados tal como los escribieron.",
          "Search Console: las búsquedas por las que tu sitio ya aparece, aunque nadie haga clic todavía.",
          "El autocompletado de Google: escribí el principio de la búsqueda y mirá qué sugiere.",
          "Las preguntas relacionadas que muestra el propio resultado.",
          "El Planificador de palabras clave de Google Ads, para tener una idea del volumen por provincia.",
        ],
      ),
      s(
        "Cómo elegir por cuáles empezar",
        "Ordená la lista por cercanía a la venta, no por volumen. Una búsqueda con treinta consultas por mes en tu ciudad, hecha por gente que quiere contratar, rinde más que una de cinco mil en todo el país hecha por curiosos.",
        "Después mirá quién aparece hoy. Si los diez primeros son diarios nacionales y marcas enormes, esa puede esperar. Si hay foros viejos, páginas sin actualizar o negocios como el tuyo, ahí tenés lugar.",
      ),
      s(
        "Una página por intención",
        "No hagas una página para «service de aire acondicionado», otra para «reparación de aire acondicionado» y otra para «técnico de aire acondicionado». Es la misma persona buscando lo mismo. Tres páginas casi iguales compiten entre sí y Google suele dejar dos afuera.",
        "Hacé una sola, completa, que use las tres formas donde caigan bien.",
      ),
      s(
        "Dónde poner la palabra",
        "En el título de la página, en el encabezado principal, en el primer párrafo, en la dirección y en la descripción de las fotos cuando corresponda. Una vez en cada lugar alcanza.",
        "Repetirla diez veces no ayuda: hace que el texto suene mal y los buscadores lo detectan desde hace años.",
      ),
      s(
        "Cómo saber si está funcionando",
        "Search Console muestra, para cada búsqueda, cuántas veces apareciste, en qué puesto y cuántos clics recibiste. Mirá tres cosas una vez por mes:",
        [
          "Búsquedas nuevas por las que empezaste a aparecer.",
          "Las que están entre el puesto 5 y el 15: con mejorar esa página un poco pueden subir.",
          "Páginas con muchas apariciones y pocos clics: ahí falla el título o la descripción.",
        ],
      ),
      s(
        "Cuánto tarda",
        "Meses, no días. Un sitio nuevo necesita tiempo para que lo recorran y lo comparen con los demás. Si alguien te promete el primer puesto en treinta días, preguntale en qué búsqueda y quién la hace.",
        "Si querés que lo trabajemos juntos, empezamos siempre por esta lista: así es nuestro [servicio de SEO](/servicios/seo).",
      ),
    ],
  },

  "disenador-web-freelance-vs-agencias-pros-y-contras": {
    titulo: "Diseñador web freelance o agencia: cómo elegir",
    descripcion: "Qué gana y qué resigna cada opción, cuándo conviene una u otra y qué tenés que dejar por escrito para no perder tu dominio ni tu sitio.",
    seoTitulo: "Freelance o agencia para tu web: diferencias y qué firmar",
    actualizado,
    secciones: [
      s(
        "La respuesta corta",
        "Si el trabajo está bien definido y es chico, un buen freelance suele ser más directo y más económico. Si necesitás varias cosas a la vez (diseño, desarrollo, textos, campañas) o que alguien responda dentro de dos años, una agencia te da más continuidad.",
        "Nosotros somos una agencia, así que leé esto sabiendo de qué lado estamos. También sabemos cuándo no hacemos falta.",
      ),
      s(
        "Comparación rápida",
        {
          tabla: [
            ["", "Freelance", "Agencia"],
            ["Costo", "Suele ser menor: no paga estructura", "Mayor: incluye coordinación y varias personas"],
            ["Trato", "Hablás siempre con quien hace el trabajo", "Puede haber alguien en el medio"],
            ["Alcance", "Fuerte en una o dos especialidades", "Cubre diseño, desarrollo, SEO y campañas"],
            ["Si se enferma o se va", "El proyecto se frena", "Sigue otra persona del equipo"],
            ["Tiempos", "Depende de su agenda", "Depende de cuántos proyectos tenga encima"],
          ],
        },
      ),
      s(
        "Cuándo conviene un freelance",
        [
          "Una página de presentación con contenido que ya tenés listo.",
          "Un arreglo puntual o un cambio de diseño en algo que ya funciona.",
          "Un proyecto en el que vos podés coordinar y probar.",
          "Un presupuesto ajustado y un plazo con aire.",
        ],
      ),
      s(
        "Cuándo conviene una agencia",
        [
          "Una tienda online que se conecta con facturación, stock y envíos.",
          "Un sitio que después va a tener campañas y contenido todos los meses.",
          "Una aplicación, donde entran diseño, desarrollo y pruebas.",
          "Un negocio que no se puede permitir quedarse sin nadie que lo atienda.",
        ],
      ),
      s(
        "Lo que tiene que quedar a tu nombre",
        "Este es el punto donde más gente se queda sin su sitio, y no depende de a quién contrates. El dominio .com.ar se registra en [NIC Argentina](https://nic.ar/) con CUIT y clave fiscal, y tiene un titular: tiene que ser tu empresa, no quien te hace la web. Si hoy está a nombre de otro, esa persona puede [transferírtelo](https://www.argentina.gob.ar/servicio/transferir-un-dominio-de-internet).",
        [
          "El dominio, registrado con tu CUIT.",
          "La cuenta del hosting, a tu nombre y con tu medio de pago.",
          "Los accesos de administrador del sitio, de Analytics, de Search Console y de las cuentas publicitarias.",
          "Los archivos: código, diseños editables, fotos y textos.",
        ],
      ),
      s(
        "Qué dejar por escrito",
        [
          "Qué páginas y funciones incluye, y qué no.",
          "Cuántas rondas de cambios entran en el precio.",
          "Fechas, y qué pasa si alguno de los dos se atrasa.",
          "Forma de pago por etapas, atada a entregas.",
          "Cuánto cuesta el mantenimiento y qué cubre: actualizaciones, copias de seguridad, arreglos.",
          "Qué te entregan si dejan de trabajar juntos.",
        ],
      ),
      s(
        "Señales para desconfiar, en los dos casos",
        [
          "Garantiza el primer puesto en Google.",
          "Quiere registrar el dominio a su nombre «para simplificar».",
          "No muestra trabajos que puedas abrir y usar.",
          "Pide todo por adelantado.",
          "Promete cambios ilimitados: nadie puede cumplirlo.",
        ],
      ),
      s(
        "Tres preguntas antes de decidir",
        "¿Quién lo va a atender cuando algo falle un sábado? ¿Qué pasa si dentro de un año quiero cambiar de proveedor? ¿Me mostrás algo parecido que hayas hecho y me pasás el contacto de ese cliente?",
        "Las respuestas dicen más que cualquier presupuesto. Si querés hacérnoslas a nosotros, [escribinos](/contacto); y si solo querés ver qué hicimos, está todo en [trabajos](/trabajos).",
      ),
    ],
  },

  "tendencias-de-diseno-web-2026": {
    titulo: "Tendencias de diseño web 2026: qué quedó y qué conviene en 2027",
    descripcion: "Lo que dejó el año en diseño web, separado en tres: lo que conviene aplicar ya, lo que depende de tu negocio y lo que pasó de moda.",
    seoTitulo: "Tendencias de diseño web 2026 y qué conviene en 2027",
    actualizado,
    secciones: [
      s(
        "Un aviso antes de empezar",
        "Casi ninguna tendencia te va a traer clientes. Un sitio ordenado, rápido y claro de hace tres años rinde más que uno lleno de efectos nuevos. Por eso ordenamos esta lista por lo que cambia para tu negocio y no por lo que se ve en los premios de diseño.",
      ),
      s(
        "Lo que conviene aplicar ya",
        [
          "Responder rápido al toque. Google mide cuánto tarda la página en reaccionar cuando la persona toca algo (lo llama INP) y pide 200 milisegundos o menos. Un menú que se queda pensando se siente roto.",
          "Contraste y letra grande. Texto gris claro sobre blanco queda elegante en la presentación e ilegible en un celular al sol.",
          "Fotos propias. Con tanta imagen generada dando vueltas, una foto real de tu local o tu equipo se nota y genera confianza.",
          "Una respuesta arriba de todo. La gente, los buscadores y los asistentes de IA agradecen lo mismo: que la página conteste en el primer párrafo.",
          "Formularios cortos, con el teclado que corresponde y el error explicado al lado del campo.",
        ],
      ),
      s(
        "Lo que depende de tu negocio",
        {
          tabla: [
            ["Tendencia", "Tiene sentido si…", "Mejor no si…"],
            ["Modo oscuro", "Es un sistema o una app que se usa horas", "Es una web de presentación que se mira un minuto"],
            ["Transiciones entre páginas", "Vendés algo donde la experiencia es la marca", "Tu cliente entra apurado a buscar un teléfono"],
            ["Video de fondo", "El producto se entiende en movimiento", "Es solo decoración: pesa y distrae"],
            ["Grillas de tarjetas de distinto tamaño", "Tenés poco texto y buenas imágenes", "Todo es importante: nada se destaca"],
            ["Asistente con IA en la web", "Hay muchas preguntas repetidas y alguien lo mantiene", "No tenés las respuestas escritas"],
          ],
        },
      ),
      s(
        "Lo que ya pasó",
        [
          "El carrusel de la portada: casi nadie pasa de la primera imagen.",
          "La ventana que tapa todo a los tres segundos para pedir el correo.",
          "Los textos que aparecen recién cuando bajás: si algo falla, queda un hueco en blanco.",
          "Los contadores animados de «+500 clientes felices».",
          "El botón de chat que tapa el botón de comprar.",
        ],
      ),
      s(
        "Los buscadores con IA también son diseño",
        "Google muestra cada vez más respuestas armadas con inteligencia artificial, con enlaces a las páginas de donde salen. No hace falta un archivo secreto ni un código especial para aparecer ahí ([lo dice el propio Google](https://developers.google.com/search/docs/appearance/ai-features?hl=es-419)): hace falta que tu página se pueda leer, que diga algo concreto y que sea la fuente original de ese dato.",
        "En la práctica: precios escritos como texto y no dentro de una imagen, títulos que sean preguntas reales y una respuesta debajo de cada uno.",
      ),
      s(
        "Si solo vas a hacer tres cosas",
        [
          "Medí tu sitio en el celular y arreglá lo que esté en rojo.",
          "Reescribí el primer párrafo de cada página para que diga qué hacés, para quién y dónde.",
          "Cambiá las fotos de banco de imágenes por fotos tuyas.",
        ],
      ),
      s(
        "Cuándo hace falta rediseñar",
        "Cuando el sitio no se puede actualizar sin llamar a alguien, cuando en el celular hay que agrandar para leer, o cuando lo que vendés cambió y la web cuenta otra cosa. Si es solo que te aburrió el color, dejalo: a tus clientes no.",
        "Si te toca alguno de los tres primeros, mirá cómo trabajamos el [diseño web](/servicios/diseno-web) y el [diseño de interfaces](/servicios/diseno-ui-ux).",
      ),
    ],
  },

  "perfil-de-empresa-en-google-por-que-es-importante": {
    titulo: "Perfil de Empresa en Google: cómo aprovecharlo",
    descripcion: "La ficha gratuita que aparece en Maps y en el buscador. Qué completar primero, cómo pedir reseñas sin meterte en problemas y qué mirar cada mes.",
    seoTitulo: "Perfil de Empresa en Google: guía para tu negocio",
    actualizado,
    secciones: [
      s(
        "Qué es y por qué importa",
        "Es la ficha que aparece cuando alguien busca tu negocio o «ferretería cerca»: nombre, horario, fotos, reseñas y botón para llamar. Es gratis, y para un comercio de barrio trae más clientes que la propia web.",
        "Muchas personas deciden ahí mismo, sin entrar a ningún sitio. Si la ficha dice que cerraste, para ellas cerraste.",
      ),
      s(
        "Crearla y verificarla",
        "Entrá a [google.com/business](https://www.google.com/business/) con una cuenta de la empresa, no con la personal de un empleado. Google elige cómo comprobar que el negocio es tuyo: puede ser un video, una llamada, un mensaje, un correo o una carta. Si te toca el video, mostrá la calle, el frente y algo que demuestre que trabajás ahí.",
        "Antes de crear una nueva, buscá tu dirección en Maps: puede que ya exista una ficha y solo haya que reclamarla. Dos fichas del mismo local se perjudican entre sí.",
      ),
      s(
        "Qué completar, en este orden",
        [
          "Nombre: el que dice tu cartel. Agregar «mejor precio» o tu ciudad va contra las reglas y te la pueden suspender.",
          "Categoría principal: la más específica que exista. Es el dato que más pesa para aparecer.",
          "Horario, con los feriados cargados.",
          "Zona de atención, si vas a domicilio.",
          "Teléfono y enlace a la página que corresponde, no siempre a la portada.",
          "Servicios o productos con precio.",
          "Diez fotos reales: frente, interior, equipo y trabajos.",
        ],
      ),
      s(
        "Reseñas: cómo pedirlas bien",
        "Pedilas en el momento en que el cliente está conforme, con el enlace directo que te da el propio perfil. Un mensaje corto alcanza: «Gracias por venir. Si te sirvió, nos ayuda mucho tu opinión acá».",
        [
          "No ofrezcas descuentos ni regalos a cambio: Google lo prohíbe y puede borrar las reseñas.",
          "No las escribas vos ni tu familia.",
          "No le pidas solo a quienes sabés que van a poner cinco estrellas.",
          "Contestalas todas, también las malas, en dos o tres renglones y sin discutir.",
        ],
      ),
      s(
        "Cómo contestar una reseña mala",
        "La respuesta no es para quien se quejó: es para los que la van a leer después. Reconocé lo que pasó, decí qué hiciste al respecto y ofrecé seguir por privado. Nunca publiques datos del cliente ni lo que compró.",
      ),
      s(
        "Lo que ya no existe",
        "Hasta 2024 el perfil traía un chat y un sitio web gratuito. Google retiró las dos cosas. Si en algún cartel o folleto quedó una dirección terminada en «business.site», ya no funciona: reemplazala por tu web.",
        "A fines de 2025 anunció además que las preguntas y respuestas de la ficha se reemplazan por respuestas armadas con IA. Las arma con lo que encuentra, así que conviene que tu ficha y tu web digan todo.",
      ),
      s(
        "Qué mirar cada mes",
        [
          "Con qué búsquedas te encontraron.",
          "Cuántos llamaron, pidieron cómo llegar o entraron a la web.",
          "Qué fotos nuevas subieron los clientes.",
          "Si alguien sugirió un cambio de horario o de dirección que no corresponde.",
        ],
      ),
      s(
        "La ficha y la web trabajan juntas",
        "La ficha te hace aparecer cerca; la web convence y responde lo que la ficha no puede. Usá el mismo nombre, la misma dirección y el mismo teléfono en las dos. Si querés trabajar ambas a la vez, lo hacemos dentro del [servicio de SEO](/servicios/seo).",
      ),
    ],
  },

  "seo-local-para-negocios-en-paraguay": {
    titulo: "SEO local para negocios en Paraguay",
    descripcion: "Cómo aparecer cuando alguien busca lo que vendés en Asunción, Ciudad del Este o Encarnación: la ficha de Google, tu web en guaraníes y las reseñas.",
    seoTitulo: "SEO local en Paraguay: cómo aparecer en Google",
    actualizado,
    secciones: [
      s(
        "Cómo busca la gente",
        "Casi siempre desde el teléfono, con la ciudad o el barrio, y apurada: «taller mecánico Luque», «cerrajero cerca», «repuestos moto San Lorenzo». Después no llenan un formulario: escriben por WhatsApp.",
        "Tu trabajo es aparecer en esa búsqueda y que el botón de WhatsApp esté a un toque.",
      ),
      s(
        "Lo primero: la ficha de Google",
        "El Perfil de Empresa es gratis y es lo que sale en el mapa. Para muchos comercios de barrio es más importante que la web. Completalo entero, con la categoría más específica, el horario real y diez fotos propias.",
        "El teléfono va con el código de país, +595, y sin el cero de adelante. Es un detalle que hace que quien busca desde afuera o desde WhatsApp pueda llamarte. La guía completa está en [Perfil de Empresa en Google](/blog/perfil-de-empresa-en-google-por-que-es-importante).",
      ),
      s(
        "Tu web, pensada para Paraguay",
        [
          "Precios en guaraníes, escritos como se leen: Gs. 150.000, sin decimales.",
          "Tu RUC y tu razón social a la vista. Da confianza y evita la pregunta.",
          "WhatsApp con un mensaje ya escrito: «Hola, vi la web y quiero consultar por…».",
          "Cómo se paga: transferencia, tarjeta, billeteras y si aceptás efectivo en la entrega.",
          "Zonas y costo de envío, con los días que tarda al interior.",
        ],
      ),
      s(
        "Una página por ciudad, solo si tenés algo para decir",
        "Si atendés Asunción, Ciudad del Este y Encarnación, una página para cada una tiene sentido cuando cambia algo: la dirección, los precios del traslado, los trabajos hechos ahí, quién atiende.",
        "Copiar la misma página y cambiar el nombre de la ciudad no sirve. Google las reconoce como copias y muestra una sola, o ninguna.",
      ),
      s(
        "Las palabras que se usan acá",
        "Escribí como habla tu cliente. En Paraguay se busca «presupuesto», «delivery», «al por mayor» y «cuánto cuesta», y las marcas se escriben como suenan. Si atendés en guaraní, decilo: casi nadie lo pone y para muchos clientes es un motivo para elegirte.",
      ),
      s(
        "Reseñas",
        "Pedilas al terminar cada trabajo, por el mismo WhatsApp con el que coordinaste. Una por semana durante un año vale más que veinte juntas, porque también cuenta que sean recientes.",
      ),
      s(
        "Que otros sitios te nombren",
        [
          "La cámara o la asociación de tu rubro.",
          "Tus proveedores, si tienen una lista de comercios o distribuidores.",
          "Un medio local, cuando hagas algo que sea noticia de verdad.",
          "El sitio de la municipalidad o del evento que auspiciás.",
        ],
      ),
      s(
        "Lo que la ley pide mostrar si vendés por internet",
        "La [Ley 4868/2013](https://www.informatica-juridica.com/ley/ley-no-4868-2013-comercio-electronico/) de comercio electrónico pide que el sitio diga quién sos, dónde estás, un correo y un teléfono; qué características y qué garantía tiene lo que vendés; cómo se entrega, se cancela y se devuelve; y el precio final, con envío y moneda. Quien compra tiene cinco días hábiles desde que recibe el producto para arrepentirse.",
        "Además de cumplir, son justo los datos que Google y tus clientes buscan para confiar.",
      ),
      s(
        "El dominio",
        "Un «.com.py» ayuda a que se entienda que sos de acá. Lo puede registrar cualquier persona o empresa en [NIC.py](https://nic.py/), sin documentos especiales, y hay que pagarlo dentro de los quince días. Ponelo a nombre de tu empresa y no de quien te hace la web.",
      ),
      s(
        "Un plan para noventa días",
        {
          tabla: [
            ["Mes", "Qué hacer", "Cómo sabés que va bien"],
            ["Primero", "Ficha completa y verificada, web con precios y WhatsApp", "Empezás a aparecer con tu nombre y tu rubro"],
            ["Segundo", "Una página por servicio y primeras diez reseñas", "Suben las llamadas y los pedidos de cómo llegar"],
            ["Tercero", "Dos artículos que contesten preguntas reales", "Aparecés en búsquedas donde no te nombran"],
          ],
        },
      ),
      s(
        "Si querés hacerlo con nosotros",
        "Trabajamos con negocios de Paraguay y de la Argentina. Mirá qué incluye el [servicio de SEO](/servicios/seo) o contanos tu caso en [contacto](/contacto).",
      ),
    ],
  },
}
