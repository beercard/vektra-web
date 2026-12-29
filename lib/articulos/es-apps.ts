import { s, type Articulo } from "./tipos"

const actualizado = "29.12.2026"

/** Aplicaciones, en español. */
export const apps: Record<string, Articulo> = {
  "react-native-vs-flutter-que-elegir-para-tu-app": {
    titulo: "React Native vs Flutter: qué elegir para tu app",
    descripcion: "Las dos hacen una sola aplicación para iPhone y Android. Qué cambia para tu negocio: equipo, costo, actualizaciones y a quién vas a encontrar para mantenerla.",
    seoTitulo: "React Native o Flutter: cuál conviene para tu app",
    seoDescripcion: "Las dos hacen una app para iPhone y Android con un solo código. Qué cambia para tu negocio en equipo, costo, actualizaciones y mantenimiento.",
    actualizado,
    secciones: [
      s(
        "Lo que tienen en común",
        "Con cualquiera de las dos escribís el código una vez y publicás en App Store y en Google Play. Las dos tienen años de uso, empresas grandes detrás (Meta y Google) y rendimiento de sobra para una aplicación de negocio: catálogos, turnos, pedidos, pagos, mapas, notificaciones.",
        "Si tu app es de ese tipo, con las dos te va a ir bien. La decisión pasa por otro lado.",
      ),
      s(
        "Lo que cambia de verdad",
        {
          tabla: [
            ["", "React Native", "Flutter"],
            ["Lenguaje", "JavaScript o TypeScript, el mismo de la web", "Dart, que se usa casi solo para esto"],
            ["Cómo dibuja la pantalla", "Usa los componentes propios de cada teléfono", "Dibuja todo con su propio motor, igual en todos"],
            ["Si ya tenés una web en React", "Se comparte equipo y parte del código", "Es un proyecto aparte"],
            ["Diseño muy propio y animaciones", "Se puede, con más trabajo", "Es su punto fuerte"],
            ["Encontrar quien la mantenga", "Más fácil: hay más gente de JavaScript", "Hay comunidad, pero es más chica"],
          ],
        },
      ),
      s(
        "Elegí React Native si…",
        [
          "Ya tenés un sitio o un sistema hecho en React.",
          "Querés que se vea y se sienta como las demás apps de cada teléfono.",
          "Te preocupa quién la va a mantener dentro de tres años.",
          "Vas a cambiar textos y pantallas seguido: con las actualizaciones por aire se corrige sin esperar la revisión de la tienda.",
        ],
      ),
      s(
        "Elegí Flutter si…",
        [
          "El diseño es la marca y tiene que ser idéntico en todos lados.",
          "La app tiene muchas animaciones o gráficos propios.",
          "El equipo que la va a hacer ya trabaja con Dart.",
          "También la querés en tablets, computadoras o pantallas de un local.",
        ],
      ),
      s(
        "Lo que casi no importa",
        "La velocidad en una prueba de laboratorio. Las dos cambiaron por dentro en los últimos años (React Native con su nueva arquitectura, Flutter con el motor gráfico Impeller) y la diferencia no se nota en una app de pedidos. Lo que sí se nota es una lista que carga lento porque el servidor tarda.",
      ),
      s(
        "Los costos que nadie te cuenta",
        [
          "Las cuentas de las tiendas: Apple cobra 99 dólares por año y Google 25 dólares una sola vez.",
          "El servidor: la app es la mitad del proyecto; la otra mitad guarda los datos, los usuarios y los pedidos.",
          "Las actualizaciones: cada año salen versiones nuevas de iOS y Android, y hay que acompañarlas.",
          "La publicación: las tiendas revisan y a veces rechazan. Dejá margen en la fecha de lanzamiento.",
        ],
      ),
      s(
        "Antes de elegir la tecnología",
        "Preguntate si hace falta una app. Si tus clientes la van a abrir una vez por mes, una web instalable puede resolver lo mismo por bastante menos: lo comparamos en [PWA o app nativa](/blog/pwa-vs-app-nativa-cual-necesita-tu-negocio).",
      ),
      s(
        "Cómo lo decidimos nosotros",
        "Miramos qué tenés hoy, quién la va a mantener y cuánto va a cambiar. Con eso, la elección suele salir sola. Si querés que lo veamos juntos, así trabajamos el [desarrollo de apps](/servicios/apps).",
      ),
    ],
  },

  "pwa-vs-app-nativa-cual-necesita-tu-negocio": {
    titulo: "PWA vs app nativa: cuál necesita tu negocio",
    descripcion: "Una PWA es una web que se instala en el teléfono. Cuándo alcanza, cuándo hace falta una app de verdad y cuánto cambia el costo.",
    seoTitulo: "PWA o app nativa: cuál conviene para tu negocio",
    actualizado,
    secciones: [
      s(
        "Qué es cada una, sin vueltas",
        "Una app nativa se baja de App Store o de Google Play. Una PWA es una página web preparada para instalarse: la persona toca «Agregar a inicio», queda el ícono en el teléfono y se abre a pantalla completa, sin la barra del navegador.",
        "Por fuera se parecen mucho. Las diferencias están en cómo llega a la gente, qué puede usar del teléfono y cuánto cuesta mantenerla.",
      ),
      s(
        "Comparación",
        {
          tabla: [
            ["", "PWA", "App nativa"],
            ["Cómo se consigue", "Con un enlace o un QR", "Se busca y se baja de la tienda"],
            ["Aparece en Google", "Sí, es una web", "Solo su ficha en la tienda"],
            ["Actualizar", "Inmediato, para todos", "Hay que publicar y pasar la revisión"],
            ["Funciona sin señal", "Sí, si se prepara", "Sí"],
            ["Notificaciones", "Android sí; iPhone, desde iOS 16.4 y solo si está instalada", "Sí"],
            ["Cámara, ubicación, código de barras", "Sí, en lo básico", "Completo"],
            ["Bluetooth, NFC, segundo plano", "Limitado, sobre todo en iPhone", "Sí"],
            ["Costo", "Un solo desarrollo", "Mayor, más las cuentas de las tiendas"],
          ],
        },
      ),
      s(
        "Alcanza con una PWA si…",
        [
          "Es para tu propio equipo: técnicos, vendedores, repartidores, depósito.",
          "Tus clientes la usan de vez en cuando: turnos, pedidos, consultar una cuenta.",
          "Necesitás salir rápido y probar si la idea funciona.",
          "Querés que cada producto o servicio se pueda encontrar en Google.",
        ],
      ),
      s(
        "Necesitás una app nativa si…",
        [
          "Se conecta con aparatos: impresoras, sensores, lectores.",
          "Tiene que trabajar en segundo plano, por ejemplo registrar un recorrido.",
          "La gente la va a buscar en la tienda porque en tu rubro es lo que se espera.",
          "Se usa varias veces por día y cada segundo cuenta.",
        ],
      ),
      s(
        "Dos ejemplos",
        "Un servicio técnico con seis personas en la calle no necesita que su app esté en la tienda. Necesita abrir la orden, sacar fotos, hacer firmar y que se mande cuando vuelva la señal. Eso lo hace una PWA: así funciona el [portal del técnico de nuestro ERP](https://erp.vektra.digital/apps-y-portales).",
        "Una cadena de gimnasios que abre la puerta con el teléfono, cuenta pasos y manda rutinas necesita una app nativa.",
      ),
      s(
        "Lo que se olvida al calcular",
        [
          "Publicar en las tiendas lleva trámites. Apple cobra 99 dólares por año y Google 25 por única vez.",
          "Una cuenta personal nueva de Google Play tiene que pasar una prueba cerrada con 12 personas durante 14 días antes de publicar.",
          "En iPhone la persona tiene que instalar la PWA a mano. Hay que explicárselo con una imagen.",
          "Si vendés contenido digital dentro de una app, las tiendas se quedan con una comisión.",
        ],
      ),
      s(
        "Un camino que suele funcionar",
        "Empezar por la PWA, medir durante tres meses quién la usa y para qué, y recién entonces decidir si la app se justifica. Lo que se hizo para la web (diseño, servidor, datos) se aprovecha.",
        "Si querés que lo pensemos con tu caso, contanos qué tiene que hacer en [contacto](/contacto) o mirá cómo trabajamos las [apps](/servicios/apps).",
      ),
    ],
  },
}
