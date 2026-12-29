import { s, type Articulo } from "./tipos"

const actualizado = "29.12.2026"

/** Aplicaciones, en inglés. */
export const enApps: Record<string, Articulo> = {
  "react-native-vs-flutter-que-elegir-para-tu-app": {
    titulo: "React Native vs Flutter: which one to choose for your app",
    descripcion: "Both build a single app for iPhone and Android. What changes for your business: team, cost, updates and who you'll find to maintain it.",
    seoTitulo: "React Native or Flutter: which suits your app",
    actualizado,
    secciones: [
      s(
        "What they have in common",
        "With either of them you write the code once and publish on the App Store and Google Play. Both have years of use, a big company behind them (Meta and Google) and more than enough performance for a business app: catalogues, bookings, orders, payments, maps, notifications.",
        "If that's what you're building, both will serve you well. The decision lies elsewhere.",
      ),
      s(
        "What really changes",
        {
          tabla: [
            ["", "React Native", "Flutter"],
            ["Language", "JavaScript or TypeScript, the same as the web", "Dart, used almost only for this"],
            ["How it draws the screen", "Uses each phone's own components", "Draws everything with its own engine, identical everywhere"],
            ["If you already have a React website", "You share the team and part of the code", "It's a separate project"],
            ["Very custom design and animations", "Possible, with more work", "Its strong point"],
            ["Finding someone to maintain it", "Easier: there are more JavaScript developers", "There's a community, but it's smaller"],
          ],
        },
      ),
      s(
        "Choose React Native if…",
        [
          "You already have a site or a system built in React.",
          "You want it to look and feel like the other apps on each phone.",
          "You worry about who will maintain it in three years.",
          "You'll change texts and screens often: over-the-air updates let you fix them without waiting for the store review.",
        ],
      ),
      s(
        "Choose Flutter if…",
        [
          "The design is the brand and has to be identical everywhere.",
          "The app has a lot of animation or custom graphics.",
          "The team building it already works with Dart.",
          "You also want it on tablets, computers or in-store screens.",
        ],
      ),
      s(
        "What hardly matters",
        "Speed in a lab test. Both changed under the hood in recent years (React Native with its new architecture, Flutter with the Impeller graphics engine) and you won't notice the difference in an ordering app. What you will notice is a list that loads slowly because the server is slow.",
      ),
      s(
        "The costs nobody mentions",
        [
          "Store accounts: Apple charges 99 dollars a year and Google 25 dollars once.",
          "The server: the app is half of the project; the other half stores the data, the users and the orders.",
          "Updates: new iOS and Android versions come out every year and you have to keep up.",
          "Publishing: the stores review and sometimes reject. Leave room in your launch date.",
        ],
      ),
      s(
        "Before choosing the technology",
        "Ask yourself whether you need an app at all. If your customers will open it once a month, an installable website may do the same for a lot less: we compare them in [PWA or native app](/en/blog/pwa-vs-app-nativa-cual-necesita-tu-negocio).",
      ),
      s(
        "How we decide",
        "We look at what you already have, who will maintain it and how much it will change. With that, the choice usually makes itself. If you want to go through it together, that's how we do [app development](/en/services/apps).",
      ),
    ],
  },

  "pwa-vs-app-nativa-cual-necesita-tu-negocio": {
    titulo: "PWA vs native app: which one does your business need",
    descripcion: "A PWA is a website that installs on your phone. When it's enough, when you need a real app and how much the cost changes.",
    seoTitulo: "PWA or native app: which one does your business need",
    actualizado,
    secciones: [
      s(
        "What each one is, in plain words",
        "A native app is downloaded from the App Store or Google Play. A PWA is a website prepared to be installed: you tap “Add to Home Screen”, the icon stays on the phone and it opens full screen, without the browser bar.",
        "They look alike from the outside. The differences are how people get it, what it can use on the phone and what it costs to maintain.",
      ),
      s(
        "Comparison",
        {
          tabla: [
            ["", "PWA", "Native app"],
            ["How you get it", "With a link or a QR code", "You search and download it from the store"],
            ["Shows up on Google", "Yes, it's a website", "Only its store listing"],
            ["Updating", "Immediate, for everyone", "You publish and wait for the review"],
            ["Works offline", "Yes, if it's prepared", "Yes"],
            ["Notifications", "Yes on Android; on iPhone, from iOS 16.4 and only if installed", "Yes"],
            ["Camera, location, barcodes", "Yes, the basics", "Full"],
            ["Bluetooth, NFC, background work", "Limited, especially on iPhone", "Yes"],
            ["Cost", "A single development", "Higher, plus the store accounts"],
          ],
        },
      ),
      s(
        "A PWA is enough if…",
        [
          "It's for your own team: technicians, sales reps, drivers, warehouse.",
          "Your customers use it now and then: bookings, orders, checking an account.",
          "You need to launch fast and see whether the idea works.",
          "You want each product or service to be found on Google.",
        ],
      ),
      s(
        "You need a native app if…",
        [
          "It connects to devices: printers, sensors, scanners.",
          "It has to work in the background, for example recording a route.",
          "People will look for it in the store because your industry expects it.",
          "It's used several times a day and every second counts.",
        ],
      ),
      s(
        "Two examples",
        "A repair company with six people on the road doesn't need its app in the store. It needs to open the job, take photos, get a signature and send everything when the signal comes back. A PWA does that.",
        "A gym chain that opens the door with the phone, counts steps and sends routines needs a native app.",
      ),
      s(
        "What people forget to budget",
        [
          "Publishing takes paperwork. Apple charges 99 dollars a year and Google 25 once.",
          "A new personal Google Play account has to run a closed test with 12 people for 14 days before publishing.",
          "On iPhone, people have to install the PWA by hand. Show them how with a picture.",
          "If you sell digital content inside an app, the stores take a commission.",
        ],
      ),
      s(
        "A path that usually works",
        "Start with the PWA, measure for three months who uses it and what for, and only then decide whether the app is justified. What you built for the web (design, server, data) is reused.",
        "If you want to think it through with your case, tell us what it has to do on our [contact page](/en/contact) or see how we build [apps](/en/services/apps).",
      ),
    ],
  },
}
