import { s, type Articulo } from "./tipos"

const actualizado = "29.12.2026"

/** Desarrollo web y SEO, en inglés. */
export const enWebYSeo: Record<string, Articulo> = {
  "10-claves-para-crear-una-web-que-venda-y-capte-clientes": {
    titulo: "10 keys to a website that sells and brings in customers",
    descripcion: "Ten concrete decisions that separate a website that brings enquiries from one that just looks nice. With examples and a checklist for yours.",
    seoTitulo: "How to build a website that sells: 10 keys with examples",
    actualizado,
    secciones: [
      s(
        "1. Make it clear in five seconds",
        "The first line has to say what you offer, who it is for and where. “Comprehensive solutions for your company” says nothing. “We install and repair air conditioners in downtown Austin” does.",
        "The test is simple: show your home page to someone who doesn't know you, take it away after five seconds and ask what you do. If they hesitate, the problem is the wording, not the design.",
      ),
      s(
        "2. One main action per page",
        "Ask for a quote, buy or book: pick one. When a button competes with five others, people choose none.",
        "Repeat that same action at the top, in the middle and at the end, so whoever has already decided doesn't have to look for it.",
      ),
      s(
        "3. The price, or at least a starting point",
        "“Contact us for pricing” scares away two groups: those who can't afford it and those who can but don't want to go through a salesperson to find out. If every job is different, publish a “from” price or two real examples with what each one included.",
      ),
      s(
        "4. Proof people can check",
        "One photo of your team at work is worth more than ten stock images. One client with a full name is worth more than an anonymous quote.",
        "If you have Google reviews, link to them. Being able to read them at the source is what makes them believable.",
      ),
      s(
        "5. Designed for the phone, not adapted to it",
        "Open your site on your own phone, on mobile data. Check whether your thumb reaches the main button, whether the phone number can be tapped and whether each form field opens the right keyboard.",
      ),
      s(
        "6. Fast to load",
        "Google recommends that the main content shows up within 2.5 seconds. What slows sites down is almost always the same: huge photos, carousels, autoplay videos and plugins nobody uses.",
        "You can measure yours for free with [PageSpeed Insights](https://pagespeed.web.dev/). Look at the mobile score, which is the demanding one.",
      ),
      s(
        "7. A contact form somebody answers",
        "Three fields are enough to start a conversation: name, how to reply and what they need. Every extra field costs you enquiries.",
        "Say how long you take to answer, and stick to it.",
      ),
      s(
        "8. One page per service",
        "If you install, repair and maintain, each deserves its own page with its photos, a price guide and its questions. That way you show up when someone searches for exactly that.",
      ),
      s(
        "9. The usual questions, answered",
        "Write down for a week what people ask you by message: whether you charge for the visit, how long it takes, what the warranty covers. Those answers are the best content your site can have.",
      ),
      s(
        "10. Measure enquiries, not visits",
        "A thousand visits with no enquiry are worth less than fifty with five. Set up your analytics to count form submissions, taps on the phone number and taps on WhatsApp, and see which page each one came from.",
      ),
      s(
        "A checklist for today",
        "If you answer “no” to three or more, start there before thinking about a redesign. If you'd rather have us do it, this is our [web design service](/en/services/web-design).",
        [
          "Does the first sentence say what you do and where?",
          "Is there a single main button, shown more than once?",
          "Is there a price or a “from” price?",
          "Are the photos yours?",
          "Does it load in under three seconds on a phone?",
          "Does the form ask for three things or fewer?",
          "Does each service have its own page?",
          "Do you know how many enquiries it brought last month?",
        ],
      ),
    ],
  },

  "keywords-la-base-de-tu-estrategia-seo": {
    titulo: "Keywords: the foundation of your SEO strategy",
    descripcion: "How to find the words your customers use, which ones to go after first and where to put them. With a complete example from a small business.",
    seoTitulo: "Keywords: how to choose them for a small business",
    actualizado,
    secciones: [
      s(
        "What a keyword is, and what it isn't",
        "A keyword is what someone types when they need something. It isn't what you call your product, it's what your customer calls it. A manufacturer sells “inverter split units”; people look for “air conditioner that uses little electricity”.",
        "So the first step isn't a tool. It's listening to how your current customers ask for things.",
      ),
      s(
        "Intent matters more than volume",
        "Two similar searches can come from people at very different moments. Take an air conditioning repair business:",
        {
          tabla: [
            ["What they type", "What they want", "Which page helps them"],
            ["why is my air conditioner not cooling", "To understand the problem", "An article with the causes and when to call a technician"],
            ["air conditioning repair near me", "To hire someone now", "The service page, with area, call-out price and a contact button"],
            ["inverter split 12000 btu price", "To compare before buying", "The product or a comparison"],
            ["your business name", "To find you", "Your home page and your Google profile"],
          ],
        },
      ),
      s(
        "Where to find real words",
        "These five sources are enough to start, and all five are free:",
        [
          "Your own messages: the last hundred chats and emails, copied exactly as they were written.",
          "Search Console: the searches your site already shows up for, even with no clicks yet.",
          "Google's autocomplete: type the beginning and see what it suggests.",
          "The related questions shown in the results.",
          "Google Ads Keyword Planner, for a rough idea of volume by region.",
        ],
      ),
      s(
        "How to choose where to start",
        "Sort the list by how close each search is to a sale, not by volume. Thirty searches a month in your city from people who want to hire are worth more than five thousand nationwide from people who are just curious.",
        "Then look at who shows up today. If the top ten are national newspapers and huge brands, that one can wait. If you find old forums, outdated pages or businesses like yours, there's room for you.",
      ),
      s(
        "One page per intent",
        "Don't build one page for “air conditioning service”, another for “air conditioning repair” and another for “air conditioning technician”. It's the same person looking for the same thing. Three near-identical pages compete with each other and Google usually leaves two of them out.",
        "Build one complete page that uses all three phrases where they fit.",
      ),
      s(
        "Where to put the keyword",
        "In the page title, the main heading, the first paragraph, the address and the description of the photos when it applies. Once in each place is enough. Repeating it ten times makes the text sound wrong and search engines have been spotting that for years.",
      ),
      s(
        "How to tell if it's working",
        "For each search, Search Console shows how many times you appeared, in what position and how many clicks you got. Check three things once a month:",
        [
          "New searches you started to show up for.",
          "Those between positions 5 and 15: a small improvement on that page can move them up.",
          "Pages with many appearances and few clicks: the title or the description is failing.",
        ],
      ),
      s(
        "How long it takes",
        "Months, not days. If someone promises first place in thirty days, ask them for which search and how many people actually make it.",
        "If you want to work on it together, we always start with this list: that's how our [SEO service](/en/services/seo) works.",
      ),
    ],
  },

  "disenador-web-freelance-vs-agencias-pros-y-contras": {
    titulo: "Freelance web designer or agency: how to choose",
    descripcion: "What you gain and give up with each option, when each one makes sense and what to put in writing so you never lose your domain or your site.",
    seoTitulo: "Freelancer or agency for your website: what to sign",
    actualizado,
    secciones: [
      s(
        "The short answer",
        "If the job is small and well defined, a good freelancer is usually more direct and cheaper. If you need several things at once (design, development, copy, campaigns) or someone who will still pick up the phone in two years, an agency gives you more continuity.",
        "We are an agency, so read this knowing which side we're on. We also know when we're not needed.",
      ),
      s(
        "Side by side",
        {
          tabla: [
            ["", "Freelancer", "Agency"],
            ["Cost", "Usually lower: no overhead", "Higher: includes coordination and several people"],
            ["Contact", "You talk to the person doing the work", "There may be someone in between"],
            ["Scope", "Strong in one or two areas", "Covers design, development, SEO and campaigns"],
            ["If they get sick or leave", "The project stops", "Someone else on the team carries on"],
            ["Timing", "Depends on their schedule", "Depends on how many projects they have"],
          ],
        },
      ),
      s(
        "When a freelancer makes sense",
        [
          "A presentation page with content you already have.",
          "A one-off fix or a design change on something that works.",
          "A project you can coordinate and test yourself.",
          "A tight budget with a flexible deadline.",
        ],
      ),
      s(
        "When an agency makes sense",
        [
          "An online store connected to invoicing, stock and shipping.",
          "A site that will need campaigns and content every month.",
          "An app, which takes design, development and testing.",
          "A business that can't afford to be left with nobody to call.",
        ],
      ),
      s(
        "What must be in your name",
        "This is where most people lose their site, and it doesn't depend on who you hire. A domain has a registered owner: it has to be your company, not whoever builds the website.",
        [
          "The domain, registered to your company.",
          "The hosting account, in your name and with your payment method.",
          "Administrator access to the site, Analytics, Search Console and the ad accounts.",
          "The files: code, editable designs, photos and copy.",
        ],
      ),
      s(
        "What to put in writing",
        [
          "Which pages and features are included, and which aren't.",
          "How many rounds of changes the price covers.",
          "Dates, and what happens if either side is late.",
          "Payment in stages, tied to deliveries.",
          "What maintenance costs and covers: updates, backups, fixes.",
          "What you get if you stop working together.",
        ],
      ),
      s(
        "Warning signs in both cases",
        [
          "They guarantee first place on Google.",
          "They want to register the domain in their name “to keep it simple”.",
          "They can't show work you can open and use.",
          "They ask for everything up front.",
          "They promise unlimited changes: nobody can deliver that.",
        ],
      ),
      s(
        "Three questions before you decide",
        "Who will help me when something breaks on a Saturday? What happens if I want to change providers in a year? Can you show me something similar and put me in touch with that client?",
        "The answers say more than any quote. If you want to ask us, [write to us](/en/contact); if you only want to see what we've done, it's all in our [portfolio](/en/portfolio).",
      ),
    ],
  },

  "tendencias-de-diseno-web-2026": {
    titulo: "Web design trends 2026: what stayed and what makes sense in 2027",
    descripcion: "What the year left in web design, in three groups: what to apply now, what depends on your business and what is already dated.",
    seoTitulo: "Web design trends 2026 and what makes sense in 2027",
    actualizado,
    secciones: [
      s(
        "A warning before we start",
        "Hardly any trend will bring you customers. A tidy, fast, clear site from three years ago does better than one full of new effects. So we sorted this list by what changes for your business, not by what wins design awards.",
      ),
      s(
        "What to apply now",
        [
          "React quickly to a tap. Google measures how long a page takes to respond when someone touches something (it's called INP) and asks for 200 milliseconds or less. A menu that stops to think feels broken.",
          "Contrast and larger type. Light grey text on white looks elegant in a presentation and is unreadable on a phone in the sun.",
          "Your own photos. With so many generated images around, a real photo of your shop or your team stands out and builds trust.",
          "An answer at the top. People, search engines and AI assistants all want the same thing: the page answering in its first paragraph.",
          "Short forms, with the right keyboard and the error explained next to the field.",
        ],
      ),
      s(
        "What depends on your business",
        {
          tabla: [
            ["Trend", "Makes sense if…", "Better not if…"],
            ["Dark mode", "It's a system or an app used for hours", "It's a brochure site people look at for a minute"],
            ["Transitions between pages", "The experience is part of the brand", "Your customer is in a hurry to find a phone number"],
            ["Background video", "The product is understood in motion", "It's just decoration: it's heavy and distracting"],
            ["Grids with cards of different sizes", "You have little text and good images", "Everything is important, so nothing stands out"],
            ["AI assistant on the site", "There are many repeated questions and someone looks after it", "You don't have the answers written down"],
          ],
        },
      ),
      s(
        "What is already over",
        [
          "The home page carousel: almost nobody gets past the first image.",
          "The pop-up that covers everything after three seconds to ask for your email.",
          "Text that only appears as you scroll: if something fails, there's a blank gap.",
          "Animated “+500 happy clients” counters.",
          "The chat button that covers the buy button.",
        ],
      ),
      s(
        "AI search is part of design too",
        "Google shows more and more answers written with AI, with links to the pages they come from. You don't need a secret file or special code to appear there ([Google says so itself](https://developers.google.com/search/docs/appearance/ai-features)): your page has to be readable, say something specific and be the original source of that fact.",
        "In practice: prices written as text and not inside an image, headings that are real questions and an answer under each one.",
      ),
      s(
        "If you only do three things",
        [
          "Test your site on a phone and fix whatever shows up in red.",
          "Rewrite the first paragraph of each page so it says what you do, for whom and where.",
          "Replace the stock photos with your own.",
        ],
      ),
      s(
        "When you do need a redesign",
        "When you can't update the site without calling someone, when people have to zoom in to read it on a phone, or when what you sell has changed and the site tells another story. If you're just bored of the colour, leave it: your customers aren't.",
        "If one of the first three is you, see how we do [web design](/en/services/web-design) and [interface design](/en/services/ui-ux-design).",
      ),
    ],
  },

  "perfil-de-empresa-en-google-por-que-es-importante": {
    titulo: "Google Business Profile: how to get the most out of it",
    descripcion: "The free listing that shows up on Maps and in search. What to fill in first, how to ask for reviews without getting into trouble and what to check every month.",
    seoTitulo: "Google Business Profile: a guide for your business",
    actualizado,
    secciones: [
      s(
        "What it is and why it matters",
        "It's the listing people see when they search for your business or for “hardware store near me”: name, hours, photos, reviews and a call button. It's free, and for a local shop it often brings more customers than the website.",
        "Many people decide right there, without visiting any site. If the listing says you're closed, for them you're closed.",
      ),
      s(
        "Creating and verifying it",
        "Go to [google.com/business](https://www.google.com/business/) with a company account, not an employee's personal one. Google chooses how to check that the business is yours: it can be a video, a call, a message, an email or a letter. If you get the video, show the street, the front and something that proves you work there.",
        "Before creating a new one, search for your address on Maps: a listing may already exist and you only need to claim it. Two listings for the same place hurt each other.",
      ),
      s(
        "What to fill in, in this order",
        [
          "Name: the one on your sign. Adding “best price” or your city breaks the rules and can get it suspended.",
          "Main category: the most specific one available. It's the piece of data that counts most.",
          "Opening hours, including holidays.",
          "Service area, if you go to the customer.",
          "Phone number and a link to the right page, not always the home page.",
          "Services or products with prices.",
          "Ten real photos: front, inside, team and work.",
        ],
      ),
      s(
        "Asking for reviews the right way",
        "Ask when the customer is happy, with the direct link your profile gives you. A short message is enough: “Thanks for coming. If we were helpful, your opinion here helps us a lot.”",
        [
          "Don't offer discounts or gifts in return: Google forbids it and can delete the reviews.",
          "Don't write them yourself or have your family do it.",
          "Don't ask only the people you know will leave five stars.",
          "Reply to all of them, the bad ones too, in two or three lines and without arguing.",
        ],
      ),
      s(
        "Replying to a bad review",
        "Your reply isn't for the person who complained, it's for everyone who reads it later. Acknowledge what happened, say what you did about it and offer to continue in private. Never publish the customer's details or what they bought.",
      ),
      s(
        "What no longer exists",
        "Until 2024 the profile came with a chat and a free website. Google removed both. If an old sign or flyer shows an address ending in “business.site”, it no longer works: replace it with your website.",
        "In late 2025 it also announced that the questions and answers on the listing are being replaced by answers written with AI. It writes them with what it finds, so make sure your listing and your website say it all.",
      ),
      s(
        "What to check every month",
        [
          "Which searches people used to find you.",
          "How many called, asked for directions or visited the site.",
          "Which new photos customers uploaded.",
          "Whether someone suggested a wrong change to your hours or address.",
        ],
      ),
      s(
        "The listing and the website work together",
        "The listing makes you show up nearby; the website convinces people and answers what the listing can't. Use the same name, address and phone number on both. If you want to work on them together, we do it as part of our [SEO service](/en/services/seo).",
      ),
    ],
  },

  "seo-local-para-negocios-en-paraguay": {
    titulo: "Local SEO for businesses in Paraguay",
    descripcion: "How to show up when someone looks for what you sell in Asunción, Ciudad del Este or Encarnación: your Google listing, a website in guaraníes and reviews.",
    seoTitulo: "Local SEO in Paraguay: how to show up on Google",
    actualizado,
    secciones: [
      s(
        "How people search",
        "Almost always on the phone, with the city or the neighbourhood, and in a hurry: “taller mecánico Luque”, “cerrajero cerca”. Then they don't fill in a form: they write on WhatsApp.",
        "Your job is to appear in that search and have the WhatsApp button one tap away.",
      ),
      s(
        "First things first: your Google listing",
        "Google Business Profile is free and it's what appears on the map. For many neighbourhood shops it matters more than the website. Fill it in completely, with the most specific category, your real hours and ten photos of your own.",
        "Write the phone number with the country code, +595, and without the leading zero, so that people searching from abroad or from WhatsApp can reach you. The full guide is in [Google Business Profile](/en/blog/perfil-de-empresa-en-google-por-que-es-importante).",
      ),
      s(
        "A website built for Paraguay",
        [
          "Prices in guaraníes, written the way they're read: Gs. 150.000, with no decimals.",
          "Your RUC (tax number) and legal name in plain sight. It builds trust and saves a question.",
          "WhatsApp with a message already written: “Hi, I saw your website and I'd like to ask about…”.",
          "How people can pay: bank transfer, card, wallets, and whether you take cash on delivery.",
          "Delivery areas and cost, with how many days it takes outside the capital.",
        ],
      ),
      s(
        "One page per city, only if you have something to say",
        "If you serve Asunción, Ciudad del Este and Encarnación, a page for each makes sense when something changes: the address, travel costs, the work you did there, who answers.",
        "Copying the same page and changing the name of the city doesn't work. Google recognises the copies and shows one of them, or none.",
      ),
      s(
        "The words people use there",
        "Write the way your customer talks. In Paraguay people search for “presupuesto”, “delivery” and “al por mayor”, and they spell brands the way they sound. If you serve customers in Guaraní, say so: hardly anyone does, and for many people it's a reason to choose you.",
      ),
      s(
        "Reviews",
        "Ask for them when you finish each job, on the same WhatsApp chat you used to arrange it. One a week for a year is worth more than twenty at once, because how recent they are also counts.",
      ),
      s(
        "Getting other sites to mention you",
        [
          "The chamber or association for your trade.",
          "Your suppliers, if they list shops or distributors.",
          "A local newspaper, when you do something that is actually news.",
          "The website of the city council or the event you sponsor.",
        ],
      ),
      s(
        "What the law asks you to show if you sell online",
        "Paraguay's e-commerce law, [Law 4868/2013](https://www.informatica-juridica.com/ley/ley-no-4868-2013-comercio-electronico/), asks the site to say who you are and where, with an email and a phone number; the features and warranty of what you sell; how it's delivered, cancelled and returned; and the final price, with shipping and currency. Buyers have five business days from receiving the product to change their mind.",
        "Besides complying, those are exactly the details Google and your customers look for before trusting you.",
      ),
      s(
        "The domain",
        "A “.com.py” address makes it clear you're local. Any person or company can register one at [NIC.py](https://nic.py/), with no special documents, and it has to be paid within fifteen days. Put it in your company's name, not in the name of whoever builds the site.",
      ),
      s(
        "A ninety-day plan",
        {
          tabla: [
            ["Month", "What to do", "How you know it's working"],
            ["First", "Complete, verified listing; website with prices and WhatsApp", "You start showing up for your name and your trade"],
            ["Second", "One page per service and your first ten reviews", "Calls and direction requests go up"],
            ["Third", "Two articles that answer real questions", "You appear in searches that don't mention you"],
          ],
        },
      ),
      s(
        "If you want to do it with us",
        "We work with businesses in Paraguay and Argentina. See what our [SEO service](/en/services/seo) includes or tell us about your case on the [contact page](/en/contact).",
      ),
    ],
  },
}
