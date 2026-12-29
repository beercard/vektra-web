import { s, type Articulo } from "./tipos"

const actualizado = "29.12.2026"

/** Marketing digital, en español. */
export const marketing: Record<string, Articulo> = {
  "google-ads-vs-facebook-ads-cual-elegir-para-tu-negocio": {
    titulo: "Google Ads vs Facebook Ads: cuál elegir para tu negocio",
    descripcion: "Uno le contesta a quien ya está buscando y el otro le muestra algo a quien no pensaba en vos. Cómo elegir con poco presupuesto y cuánto podés pagar por cliente.",
    seoTitulo: "Google Ads o Facebook Ads: cuál conviene para tu negocio",
    actualizado,
    secciones: [
      s(
        "La diferencia, en una línea",
        "En Google aparecés cuando alguien ya está buscando lo que vendés. En Facebook e Instagram aparecés mientras la persona mira otra cosa. Lo primero captura una demanda que existe; lo segundo la despierta.",
        "Casi todas las demás diferencias salen de ahí.",
      ),
      s(
        "Lado a lado",
        {
          tabla: [
            ["", "Google Ads (búsqueda)", "Facebook e Instagram Ads"],
            ["La persona está…", "Buscando una solución", "Pasando el rato"],
            ["Lo que más pesa", "Elegir bien las búsquedas y la página a la que llega", "La imagen o el video y el mensaje"],
            ["Rinde mejor con", "Servicios urgentes, repuestos, productos que se buscan por nombre", "Ropa, decoración, gastronomía, eventos, productos nuevos"],
            ["Cuándo cuesta", "Cuando nadie busca lo tuyo todavía", "Cuando la compra es urgente o muy técnica"],
          ],
        },
      ),
      s(
        "Empezá por Google si…",
        [
          "Tu cliente te necesita ahora: un cerrajero, un service, un odontólogo de guardia.",
          "Vendés algo que la gente busca con nombre o modelo.",
          "Tu servicio se contrata pocas veces y se compara antes.",
        ],
      ),
      s(
        "Empezá por Facebook e Instagram si…",
        [
          "Lo tuyo entra por los ojos.",
          "Es un producto nuevo y todavía nadie sabe que existe.",
          "Tenés clientes que ya te compraron y querés que vuelvan.",
        ],
      ),
      s(
        "Con poco presupuesto, elegí uno",
        "Repartir poca plata entre dos plataformas hace que ninguna junte datos suficientes para aprender. Poné todo en una durante tres o cuatro semanas, sin apagarla al tercer día porque «no vendió». Después decidís con números.",
        "Google no pide un mínimo general. Facebook sí: un importe por día en cada conjunto de anuncios, que depende de tu moneda y de lo que busques.",
      ),
      s(
        "Cuánto podés pagar por un cliente",
        "Hacé esta cuenta antes de cargar la primera campaña. Supongamos una venta promedio de $ 80.000 que te deja $ 24.000 de ganancia. Si estás dispuesto a invertir la mitad en conseguirla, tu tope por venta es $ 12.000. Y si de cada diez consultas cerrás dos, cada consulta no puede costarte más de $ 2.400.",
        "Con ese número sabés, en la primera semana, si la campaña va bien o mal. Podés hacer la cuenta con tus valores en la [calculadora de anuncios](/herramientas/calculadora-ads).",
      ),
      s(
        "Antes de poner un peso",
        [
          "Que se midan las consultas: formularios, llamadas y toques en WhatsApp.",
          "Una página propia para cada anuncio. Mandar a la portada es la forma más común de tirar plata.",
          "Alguien que conteste rápido. Una consulta respondida al día siguiente suele estar perdida.",
          "Una oferta clara: qué incluye, cuánto sale y qué tiene que hacer la persona.",
        ],
      ),
      s(
        "Los errores más comunes",
        [
          "En Google, dejar palabras amplias sin excluir nada: terminás pagando por «curso de», «gratis» o «empleo».",
          "En Facebook, promocionar publicaciones en vez de armar una campaña con un objetivo.",
          "Cambiar todo cada dos días, con lo que el sistema empieza a aprender de cero.",
          "Mirar los clics y no las ventas.",
        ],
      ),
      s(
        "Cuándo usar los dos",
        "Cuando uno ya te da resultados. Una combinación que suele dar resultado es usar Facebook para que te conozcan, Google para que te encuentren cuando deciden, y un anuncio para quienes visitaron tu web y no escribieron.",
        "Si querés que las armemos y te mostremos qué trajo cada peso, así trabajamos [marketing digital](/servicios/marketing-digital).",
      ),
    ],
  },

  "email-marketing-estrategias-y-consejos": {
    titulo: "Email marketing para negocios chicos: por dónde empezar",
    descripcion: "Cuatro correos automáticos que rinden más que un boletín, cómo evitar la carpeta de spam y qué números mirar de verdad.",
    seoTitulo: "Email marketing para pymes: qué mandar y cómo no ir a spam",
    actualizado,
    secciones: [
      s(
        "Por qué todavía vale la pena",
        "Tu lista de correos es tuya. En una red social, el alcance lo decide otro y puede cambiar mañana. Además, quien te dejó su correo ya te compró o ya mostró interés: es el público más barato que vas a tener.",
      ),
      s(
        "Antes del boletín, cuatro correos automáticos",
        "Se arman una vez y trabajan solos. Empezá por acá y dejá el boletín mensual para después:",
        [
          "Bienvenida: apenas se anota, con lo que prometiste y una sola cosa para hacer.",
          "Carrito abandonado: a las pocas horas, con la foto del producto y el enlace para terminar. Uno alcanza, dos como mucho.",
          "Después de la compra: cómo usar lo que compró, cuándo llega y a quién escribir si algo falla.",
          "Hace tiempo que no venís: a los tres o cuatro meses, con algo útil y no solo con un descuento.",
        ],
      ),
      s(
        "Que no caiga en spam",
        "Desde 2024 Gmail y Yahoo, y desde 2025 también Outlook, les exigen más a quienes mandan miles de correos por día. Aunque mandes pocos conviene cumplir lo mismo, porque es lo que mira cualquier filtro:",
        [
          "SPF, DKIM y DMARC: tres registros en tu dominio que prueban que el correo es tuyo. Los carga quien administra el dominio, en unos minutos.",
          "Mandar desde tu dominio y no desde una cuenta de Gmail.",
          "Baja en un clic, visible y que funcione en el momento.",
          "Pocas quejas: [Google pide](https://support.google.com/a/answer/81126?hl=es-419) que menos del 0,1 % marque «spam» y que nunca se llegue al 0,3 %.",
          "Nada de listas compradas. Son la forma más rápida de arruinar un dominio.",
        ],
      ),
      s(
        "A quién mandarle qué",
        "La división que mejor funciona en un negocio chico no es por edad ni por ciudad. Es por lo que hicieron: quién compró este mes, quién compró una sola vez, quién preguntó y no compró. Tres grupos, tres mensajes distintos.",
      ),
      s(
        "El asunto y el primer renglón",
        "Escribilos como si le hablaras a una persona. «Tu pedido de febrero: ya llegó el talle que buscabas» se abre más que «¡¡NOVEDADES IMPERDIBLES!!». Y que el correo cumpla lo que dice el asunto: engañar sirve una sola vez.",
      ),
      s(
        "Qué números mirar",
        "La tasa de apertura dejó de ser confiable: Apple abre los correos por adelantado para proteger la privacidad y los cuenta como leídos. Mirá esto otro:",
        [
          "Clics: cuántos hicieron lo que les pediste.",
          "Ventas o consultas que vinieron de ese correo.",
          "Bajas: si suben de golpe, mandaste demasiado o a quien no correspondía.",
          "Rebotes: si pasan del 2 %, la lista está vieja y hay que limpiarla.",
        ],
      ),
      s(
        "Lo que dice la ley en la Argentina",
        "Cualquier persona puede pedir en cualquier momento que la saques de tu lista ([Ley 25.326, artículo 27](https://www.argentina.gob.ar/normativa/nacional/64790/actualizacion)). La [Disposición 4/2009](https://www.argentina.gob.ar/normativa/nacional/norma-151221/texto) te obliga a avisarlo en cada envío y a decir cómo se hace.",
        "Si le escribís a alguien que no te dio permiso antes, el encabezado del correo tiene que llevar la palabra «publicidad». Es otra buena razón para escribirles solo a los que sí te lo dieron.",
      ),
      s(
        "Un plan para el primer mes",
        [
          "Semana 1: cargá SPF, DKIM y DMARC, y juntá los correos de tus clientes que aceptaron recibir novedades.",
          "Semana 2: armá el correo de bienvenida y el de después de la compra.",
          "Semana 3: si tenés tienda online, sumá el de carrito abandonado.",
          "Semana 4: mandá el primer boletín, con una sola idea.",
        ],
      ),
      s(
        "Quién lo mantiene",
        "Con dos horas por semana lo puede llevar alguien de tu equipo. Si preferís delegarlo junto con las campañas, está dentro de nuestro servicio de [marketing digital](/servicios/marketing-digital), y si querés conectarlo con tu tienda o tu sistema, de [automatización](/servicios/automatizacion).",
      ),
    ],
  },

  "tiktok-ads-la-nueva-frontera-del-marketing-digital": {
    titulo: "TikTok Ads: cuándo conviene y cómo empezar",
    descripcion: "Para qué negocios sirve la publicidad en TikTok, cuánto hay que invertir como mínimo y cómo hacer videos que no parezcan un aviso.",
    seoTitulo: "TikTok Ads para negocios: cuándo conviene y cuánto sale",
    actualizado,
    secciones: [
      s(
        "Primero, si es para vos",
        "TikTok sirve para mostrar algo que se entiende en movimiento y para llegar a gente que no te conoce. Si vendés un servicio que se contrata por urgencia, Google te va a rendir más. Si vendés algo que da ganas al verlo, seguí leyendo.",
        {
          tabla: [
            ["Suele funcionar", "Suele costar más"],
            ["Ropa, belleza, comida, decoración", "Servicios urgentes: cerrajería, plomería"],
            ["Productos con un antes y un después", "Ventas entre empresas con decisión larga"],
            ["Cursos, eventos, turismo", "Repuestos y productos muy técnicos"],
            ["Compras de impulso, de precio bajo o medio", "Productos caros que piden comparar"],
          ],
        },
      ),
      s(
        "Cuánto hay que poner como mínimo",
        "TikTok pide más de 50 dólares por campaña y más de 20 dólares por día en cada grupo de anuncios, o su equivalente ([lo explica en su ayuda](https://ads.tiktok.com/resources/help/article/budget?lang=en)). Google, en cambio, no tiene un mínimo general. Con un grupo funcionando dos semanas, la primera prueba ronda los 300 dólares, más los videos.",
        "Si ese número te queda grande, empezá sin pagar: publicá como cualquier persona y mirá qué video funciona solo. Después ponele plata a ese.",
      ),
      s(
        "Qué son los Spark Ads",
        "Son anuncios hechos con un video que ya está publicado, tuyo o de alguien que te dio permiso. Conservan los «me gusta» y los comentarios, y la persona puede entrar al perfil. Para un negocio chico suele ser el mejor comienzo, porque el video ya demostró que interesa.",
      ),
      s(
        "Cómo tiene que ser el video",
        [
          "Vertical, filmado con el celular y con buena luz. Una producción de televisión se saltea más rápido.",
          "Los dos primeros segundos muestran el resultado o el problema, no el logo.",
          "Una persona hablando a cámara o usando el producto.",
          "Texto en pantalla: mucha gente mira sin sonido.",
          "Entre 15 y 30 segundos, con una sola idea.",
          "Al final, qué hacer: ver la tienda, escribir, reservar.",
        ],
      ),
      s(
        "Armar la primera campaña",
        [
          "Instalá el píxel de TikTok en tu tienda, o no vas a saber qué vendió.",
          "Elegí ventas como objetivo si ya tenés compras todos los días; si no, visitas al sitio.",
          "Dejá el público amplio: el sistema encuentra mejor que vos.",
          "Cargá entre tres y cinco videos distintos en el mismo grupo.",
          "No toques nada durante la primera semana.",
        ],
      ),
      s(
        "Cómo leer los resultados",
        "Separá dos preguntas. ¿El video interesa? Mirá cuánta gente pasa de los dos segundos. ¿El video vende? Mirá cuánto te costó cada compra. Un video que se mira mucho y no vende tiene un problema de oferta o de página, no de video.",
        "Los videos se gastan rápido: en dos o tres semanas el mismo anuncio rinde menos. Calculá uno o dos nuevos por semana.",
      ),
      s(
        "Los errores de siempre",
        [
          "Subir el aviso que hiciste para Instagram, con otro formato.",
          "Mandar a una web que tarda en cargar.",
          "Usar una canción famosa en un anuncio: las cuentas de empresa solo pueden usar la música de la biblioteca comercial.",
          "Apagar todo a los tres días.",
        ],
      ),
      s(
        "Para decidir con números",
        "Hacé la cuenta de cuánto podés pagar por cada venta en la [calculadora de anuncios](/herramientas/calculadora-ads) antes de cargar la tarjeta. Y si querés comparar con las otras dos plataformas, está en [Google Ads o Facebook Ads](/blog/google-ads-vs-facebook-ads-cual-elegir-para-tu-negocio).",
      ),
    ],
  },
}
