import { s, type Articulo } from "./tipos"

const actualizado = "29.12.2026"

/** Tiendas online y cobros, en inglés. */
export const enEcommerce: Record<string, Articulo> = {
  "como-monetizar-una-pagina-web": {
    titulo: "How to monetise a website: six ways and what they pay",
    descripcion: "Ads, affiliates, your own products, services, subscriptions and sponsors: what each one asks of you and how many visits you need for it to make sense.",
    seoTitulo: "How to monetise a website: 6 ways compared",
    actualizado,
    secciones: [
      s(
        "The real question",
        "It isn't “how do I add ads”, it's “what might the people who come here want”. A recipe blog and a tractor parts site can have the same number of visits and earn very different amounts.",
      ),
      s(
        "The six ways, compared",
        {
          tabla: [
            ["Way", "When it makes sense", "What it costs you"],
            ["Ads (AdSense and similar)", "Lots of visits, general topic", "Little work, little income per visit"],
            ["Affiliates", "Content that helps people choose a product", "Writing honest comparisons and keeping them current"],
            ["Your own products", "You can make something that sells many times", "Creating it once and answering questions"],
            ["Services", "Few visits, but from people who need you", "Your time"],
            ["Subscription", "Content or a tool used every week", "Publishing without fail"],
            ["Sponsors", "A very specific topic and a loyal audience", "Finding brands and looking after them"],
          ],
        },
      ),
      s(
        "Ads: do the maths first",
        "Ads are paid per thousand page views and the rate changes a lot by topic and country. For a rough idea: if you were paid one dollar per thousand pages, earning a hundred dollars a month takes a hundred thousand page views.",
        "Google asks that the content is yours, that you're an adult and that the site follows its policies. Too many ads slow the site down and drive people away: fewer, better placed ones earn more.",
      ),
      s(
        "Affiliates: you earn by helping people choose",
        "You recommend a product with a link and get a commission if the person buys. It works when you've tried what you recommend and you also mention what's wrong with it.",
        "Always say the link is an affiliate link. Besides being the right thing to do, readers don't mind it. What they mind is finding out later.",
      ),
      s(
        "Services: the best option with few visits",
        "You can't live off ads with five hundred visits a month. But if they come from people looking for an accountant for freelancers, and you're an accountant, three clients a month change everything. It's the fastest way and the least talked about.",
        "It needs two things: a page that explains the service with a price guide, and a contact that someone answers the same day.",
      ),
      s(
        "Your own products",
        [
          "A course or guide that solves one specific problem.",
          "Templates: contracts, spreadsheets, designs.",
          "A small tool someone would pay for every month.",
          "Merchandise, if you already have a community that wants it.",
        ],
      ),
      s(
        "Where to start, by number of visits",
        {
          tabla: [
            ["Visits per month", "Start with"],
            ["Under 1,000", "Services or a product of your own"],
            ["1,000 to 20,000", "Affiliates and services"],
            ["Over 20,000", "Add ads and look for a sponsor"],
            ["A very loyal audience, even a small one", "Subscription"],
          ],
        },
      ),
      s(
        "Taxes: what you earn gets invoiced",
        "Also when a foreign company pays you. The rules and the benefits depend on your country, so ask your accountant before the first payment, not after it.",
      ),
      s(
        "The most expensive mistakes",
        [
          "Filling a site with few visits with ads.",
          "Depending on a single source of income or a single search engine.",
          "Copying content: besides being illegal, it doesn't rank.",
          "Recommending something just because it pays more.",
        ],
      ),
    ],
  },

  "mercadopago-guia-completa-para-ecommerce": {
    titulo: "Mercado Pago for your online store: a complete guide",
    descripcion: "Which way of charging to choose, what the fees depend on, how to handle pending payments and chargebacks, and how to know what you actually kept.",
    seoTitulo: "Mercado Pago for e-commerce: a complete guide",
    actualizado,
    secciones: [
      s(
        "The ways to charge online",
        "They all use the same account. What changes is how much work they take to set up and how much control you have over the payment screen.",
        {
          tabla: [
            ["Option", "Who it's for", "What it takes"],
            ["Payment link", "Selling on WhatsApp or Instagram, with no website", "Nothing: you create it in the app"],
            ["Checkout Pro", "Stores that want to start quickly", "Connecting the store; payment happens on Mercado Pago's page"],
            ["Checkout Bricks", "Paying without leaving your site, with ready-made pieces", "A developer, a few days"],
            ["Checkout API", "A payment screen that is entirely yours", "A developer and more testing"],
          ],
        },
      ),
      s(
        "Which one to choose",
        "If your store runs on Tiendanube, WooCommerce or Shopify, the connection already exists: use it and don't spend on development. For WooCommerce it's an official, free plugin.",
        "A payment screen of your own only makes sense when you sell a lot and you've measured that people leave when they're taken away from your site. Until then, the trust that comes from seeing the Mercado Pago logo works in your favour.",
      ),
      s(
        "What the fee depends on",
        "On two things: how the customer pays and when you want the money. The sooner you release it, the higher the fee. If you're not in a hurry, choosing a longer period is the easiest discount you'll ever get.",
        "VAT is added to the fee and, depending on your province and tax status, some taxes are withheld. The percentages change: always check them on [Mercado Pago's cost page](https://www.mercadopago.com.ar/ayuda/26748) and not in an article.",
      ),
      s(
        "An example with numbers",
        "You sell something for 50,000 pesos and let's say the fee, with its VAT, adds up to 7%. They take 3,500 and you receive 46,500, before shipping and any taxes withheld. If your profit was 10,000, a third of it went on getting paid.",
        "That's not a reason to avoid it. It's a reason to build it into your price.",
      ),
      s(
        "Instalments",
        "There are two kinds. With interest, the customer pays for them and nothing changes for you. Interest-free, you pay the cost and it can be high. Offer them on products with enough margin rather than across the whole store, and check the cost whenever it changes: in Argentina it changes often.",
      ),
      s(
        "The states of a payment",
        [
          "Approved: only now do you ship.",
          "Pending: the customer chose to pay in cash or the card is under review. Hold the product for a short time and let them know.",
          "Rejected: offer another method on the same screen. Many sales are saved there.",
          "Refunded or in chargeback: the money leaves your account.",
        ],
        "The most expensive mistake is treating an order as paid because the customer came back to the “thank you” page. What counts is the notification Mercado Pago sends to your system, or the status you see in your account.",
      ),
      s(
        "Refunds and chargebacks",
        "You can refund a payment, in full or in part, up to 180 days after it was approved and as long as you have balance in the account.",
        "A chargeback is different: the customer disputes the purchase with their bank and the bank takes the money back while it's resolved. To defend yourself you need proof, so always keep the delivery receipt with name, ID number and signature, and the conversations.",
      ),
      s(
        "Knowing what you kept",
        "If you sold 1,000,000 this month, there isn't 1,000,000 in the account. For the numbers to match, each sale needs three figures: what the customer paid, what was taken and what was credited.",
        "By hand, with ten sales a day, it becomes impossible. A system that matches each payment with its invoice and its fee solves it.",
      ),
      s(
        "A checklist before you publish",
        [
          "You bought something in your own store with a real card, and refunded it.",
          "You tested a rejected payment and a pending one.",
          "The order changes status only when the payment is approved.",
          "The confirmation email arrives and says what was bought.",
          "You know who replies if someone disputes a charge.",
        ],
        "If you want us to leave everything working, it's part of our [online store service](/en/services/online-store).",
      ),
    ],
  },

  "woocommerce-vs-tiendanube-cual-es-mejor-para-argentina": {
    titulo: "WooCommerce vs Tiendanube: which one to use in Argentina",
    descripcion: "One is rented and the other is yours. We compare costs, fees, maintenance and what happens the day you want to switch.",
    seoTitulo: "WooCommerce or Tiendanube: which to use in Argentina",
    actualizado,
    secciones: [
      s(
        "The difference in one line",
        "Tiendanube is a service you pay for by the month: they look after the server, the updates and the security. WooCommerce is a free program you install on your own WordPress: it's yours, and so are its problems.",
      ),
      s(
        "Side by side",
        {
          tabla: [
            ["", "Tiendanube", "WooCommerce"],
            ["Getting it running", "Days, with no code", "Weeks, with someone who knows how"],
            ["Fixed cost", "Monthly plan. There is a free one that only takes Pago Nube", "Hosting, domain and paid plugins"],
            ["Platform fee", "None if you charge with Pago Nube. With another method, 2%, 1% or 0.7% per sale depending on the plan", "None"],
            ["Changing the design", "Within what the theme allows", "No limit"],
            ["Maintenance", "Included", "On you: updates, backups and security"],
            ["Content and blog", "Basic", "Very complete: it's WordPress"],
            ["If you leave", "You take products and customers, not the design", "You take everything"],
          ],
        },
      ),
      s(
        "Choose Tiendanube if…",
        [
          "It's your first store and you want to sell this month.",
          "You have nobody to look after the technical side.",
          "You sell ordinary products: with size, colour and stock.",
          "You prefer a fixed, predictable cost.",
        ],
      ),
      s(
        "Choose WooCommerce if…",
        [
          "You need something platforms don't include: prices per customer, quotes, made-to-order products.",
          "Content is part of how people find you.",
          "You already have a WordPress site with visitors.",
          "Someone will maintain it every month. Without that, don't.",
        ],
      ),
      s(
        "The cost you don't see",
        "On Tiendanube: the apps. Each one looks cheap, and with five you've paid for another plan. List what you'll need and add it up before deciding.",
        "On WooCommerce: time. A store that goes a year without updates is an open door, and fixing it after an attack costs more than looking after it. Budget for [monthly maintenance](/en/services/web-maintenance) from the start.",
      ),
      s(
        "Payments and shipping",
        "Both connect to Mercado Pago and to the most common couriers. On Tiendanube, watch this: if you charge with Mercado Pago instead of Pago Nube, you pay Mercado Pago's fee and the platform's as well. The current plans are on [their page](https://www.tiendanube.com/planes-y-precios?c=AR).",
        "WooCommerce has no second fee, and Mercado Pago offers an official, free plugin for it. What they take from each sale is in the [Mercado Pago guide](/en/blog/mercadopago-guia-completa-para-ecommerce).",
      ),
      s(
        "Invoicing and stock, on both",
        "Neither one keeps your books or knows what you sold over the counter. If you have a shop and a store, the problem shows up quickly: you sell online something that already went out the door.",
        "The solution is to keep stock in one place and have the stores read it from there: the order comes in, gets invoiced and is taken off the stock everywhere.",
      ),
      s(
        "Moving from one to the other",
        "You can, and you don't have to start from zero. Products and customers are exported in a spreadsheet. What gets lost if nobody looks after it is your place on Google: every old address has to lead to the new one. Save the list of addresses before closing the old store.",
      ),
      s(
        "What we would choose",
        "For most shops just starting, Tiendanube. For those who already sell, have content or need something made to measure, a well-maintained WooCommerce. We build both, so we earn nothing extra by recommending one: tell us what you sell on the [contact page](/en/contact).",
      ),
    ],
  },

  "como-crear-una-tienda-online-exitosa-en-argentina": {
    titulo: "How to create an online store in Argentina, step by step",
    descripcion: "From working out what you keep on each sale to what the law asks you to show. A complete walkthrough, with the most expensive mistakes.",
    seoTitulo: "How to create an online store in Argentina, step by step",
    actualizado,
    secciones: [
      s(
        "Step 1: the maths, before the store",
        "Take your best-selling product and subtract everything: cost, packaging, payment fee, shipping if you cover it, taxes and what it costs you to win the customer. If what's left doesn't pay for your time, an online store will multiply a problem, not a profit.",
        "The same sum tells you from what amount you can offer free shipping.",
      ),
      s(
        "Step 2: choosing the platform",
        "If it's your first store, a rented platform lets you sell this month. If you already sell and need something made to measure, one of your own is better. We compare them in [WooCommerce or Tiendanube](/en/blog/woocommerce-vs-tiendanube-cual-es-mejor-para-argentina).",
        "Register the domain yourself, with your company's tax number, at [NIC Argentina](https://nic.ar/). It's the only part of the store you can't rebuild.",
      ),
      s(
        "Step 3: the products",
        [
          "Start with twenty listed properly, not three hundred half done.",
          "Four photos each: whole, detail, in use and with something that shows the size.",
          "In the description, what people would ask in the shop: measurements, material, warranty, what's in the box.",
          "One code per product, the same one you use in the warehouse.",
        ],
      ),
      s(
        "Step 4: payments",
        "Mercado Pago plus bank transfer with a discount covers almost everything. Offer instalments where the margin allows it and put the cost of getting paid into the price. It's explained in the [Mercado Pago guide](/en/blog/mercadopago-guia-completa-para-ecommerce).",
      ),
      s(
        "Step 5: shipping",
        "This is where most sales are lost. Show the cost before the last step, offer free pick-up if you have a shop and give a delivery time you can meet. An order that arrives in five days when you promised seven makes a happy customer; one that arrives in five when you promised three doesn't.",
      ),
      s(
        "Step 6: what the law asks you to show",
        "If you sell to consumers, your store has to show:",
        [
          "The withdrawal button (“botón de arrepentimiento”), visible as soon as people arrive and without asking them to register. Buyers have ten calendar days from receiving the product, and you pay for the return. You have to give them a reference code within 24 hours.",
          "The final price with all taxes. Since April 2025 the rules also ask for the “price without national taxes”, in smaller type.",
          "The tax agency's “Data Fiscal” logo, with its link, on the home page.",
          "For every offer, until when it's valid, how many units there are and who is selling.",
          "Who you are: legal name, tax number, address and a contact that works.",
          "How you look after your customers' data and how they can ask you to delete it.",
        ],
        "The main rules are [Provision 954/2025](https://www.boletinoficial.gob.ar/detalleAviso/primera/330827/20250904), [Resolution 4/2025](https://www.boletinoficial.gob.ar/detalleAviso/primera/319787/20250117) and [Law 24,240](https://www.argentina.gob.ar/normativa/nacional/638/actualizacion). They change often: check them with your accountant or lawyer before opening.",
      ),
      s(
        "Step 7: invoicing",
        "In Argentina every sale needs an electronic invoice, including those paid through Mercado Pago. Making them one by one works until you sell ten a day. It's better to solve it from the start with a system that takes the order, invoices it and updates the stock.",
      ),
      s(
        "Step 8: the first customers",
        [
          "Your regulars: tell them on WhatsApp or by email before spending on ads.",
          "Your Google listing, with the link to the store.",
          "A single ad platform at first, with a limit on what you pay per sale.",
          "A reason for a second purchase inside the parcel.",
        ],
      ),
      s(
        "What to watch in the first ninety days",
        {
          tabla: [
            ["If this happens…", "Look here first"],
            ["Few people arrive", "Where they come from: Google listing, social media, ads"],
            ["They arrive and don't add to the cart", "Photos, price and description"],
            ["They add and don't buy", "Shipping cost and payment methods"],
            ["They buy once", "Delivery, packaging and what you write to them afterwards"],
          ],
        },
      ),
      s(
        "The most expensive mistakes",
        [
          "Selling something you no longer have, because the shop's stock is kept somewhere else.",
          "Not answering Saturday's messages.",
          "Spending on ads before buying something in your own store, from a phone.",
          "Registering the domain in the name of whoever built the site.",
        ],
        "If you want to build it together, see how we work on [online stores](/en/services/online-store).",
      ),
    ],
  },
}
