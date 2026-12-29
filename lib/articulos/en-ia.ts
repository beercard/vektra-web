import { s, type Articulo } from "./tipos"

const actualizado = "29.12.2026"

/** Agentes de IA y automatización, en inglés. */
export const enIa: Record<string, Articulo> = {
  "chatbots-con-ia-el-futuro-de-la-atencion-al-cliente": {
    titulo: "AI chatbots: what they can do for your customer service today",
    descripcion: "What an AI chatbot handles well, what you should leave to a person and what you need to prepare before you switch it on.",
    seoTitulo: "AI chatbots for customer service: a practical guide",
    actualizado,
    secciones: [
      s(
        "What changed from the old menu bots",
        "“Press 1 for sales” forces customers to speak the system's language. An AI bot understands the question however it comes: “hey, are you still open? I need to swap a T-shirt that's too small” contains opening hours, a reason and a product, and it can answer all three.",
        "The point isn't that it sounds friendly. It's that people don't have to guess which option their problem belongs to.",
      ),
      s(
        "What it does well",
        [
          "Answering what comes up every day: hours, delivery areas, payment methods, warranties, requirements.",
          "Searching your catalogue from a vague description.",
          "Collecting the details of an order or a complaint before handing it over.",
          "Booking or changing appointments, if it's connected to the calendar.",
          "Replying at two in the morning on a Sunday.",
        ],
      ),
      s(
        "What to leave to a person",
        [
          "A complaint from someone who is angry.",
          "Anything that moves money: discounts, refunds, rescheduling a debt.",
          "Technical decisions with risk: a diagnosis, a measurement, an electrical installation.",
          "Everything it couldn't find in writing. It has to say it doesn't know, not make it up.",
        ],
      ),
      s(
        "Where the answers come from",
        "A good bot doesn't answer with what the model “knows”. It answers with what you gave it: your price list, your returns policy, your frequently asked questions, your stock. If that information is out of date, the bot will repeat it with great confidence.",
        "That's why half of the work isn't technical. It's writing down what today lives in the head of whoever answers the phone.",
      ),
      s(
        "What to prepare before switching it on",
        [
          "The thirty most frequent questions, with the answer you would give.",
          "Prices and stock connected to your system, not pasted in a document.",
          "Clear rules: what it can promise and what it can't.",
          "Three situations in which it must hand over, and to whom.",
          "How it introduces itself: it should say it's an automated assistant from the first message.",
        ],
      ),
      s(
        "Handing over properly",
        "It has to be easy to ask for, and the customer shouldn't have to repeat anything. Whoever takes over needs the full history and a summary. Outside business hours, the bot should say when someone will reply instead of leaving the chat hanging.",
      ),
      s(
        "Privacy, at a minimum",
        "Don't ask for data you don't need, and never for a password or a full card number. Explain in your privacy policy what you store, for how long and how to ask for it to be corrected or deleted.",
      ),
      s(
        "How to tell if it's useful",
        "Read twenty complete conversations a week. It's boring and it's what teaches you the most. And keep track of four numbers:",
        [
          "How many it solved without a person.",
          "How many it handed over, and why.",
          "How long the first reply took.",
          "How many ended in a sale, a booking or an order.",
        ],
      ),
      s(
        "What it costs and where to start",
        "There are three separate costs: building it, the monthly AI usage (which grows with the number of messages) and the channel. On WhatsApp, Meta also charges for some messages: we explain it in the [WhatsApp API guide](/en/blog/whatsapp-business-api-automatiza-tu-atencion).",
        "Start with one channel and one topic, for example only WhatsApp and only delivery questions. When that runs on its own, add another. That's how we build our [AI agents](/en/services/ai-agents).",
      ),
    ],
  },

  "automatizacion-con-ia-para-pymes": {
    titulo: "AI automation for small businesses: where to start",
    descripcion: "Six everyday tasks you can already automate, which ones only need a simple rule and which ones you shouldn't leave unattended.",
    seoTitulo: "AI automation for small businesses: 6 real examples",
    actualizado,
    secciones: [
      s(
        "First, find the task",
        "The best candidate isn't the flashiest one. It's the one that happens every day, almost always the same way, and that nobody wants to do. Ask each person on the team to write down for a week what they did more than five times. That list is worth more than any demo.",
      ),
      s(
        "Six examples that already work",
        [
          "Entering supplier invoices from a photo or a PDF: AI reads the data and a person confirms it.",
          "Bank reconciliation: the system suggests which movement matches each payment.",
          "Drafting a quote from a customer's email or message, to be reviewed before sending.",
          "Answering repeated questions on WhatsApp and leaving the rest ready for whoever is on duty.",
          "Reminding customers of due dates and debts, with the amount and the payment link.",
          "Sorting what comes in: which email is an order, which is a complaint and which is advertising.",
        ],
      ),
      s(
        "Not everything needs AI",
        "If you can explain the task as “when this happens, do that”, a rule is enough. It's cheaper, faster and it doesn't get it wrong. AI helps when you have to interpret something that arrives in a thousand different ways.",
        {
          tabla: [
            ["Task", "A rule is enough", "AI helps"],
            ["Warning that an invoice is overdue", "Yes", ""],
            ["Moving a store order into stock", "Yes", ""],
            ["Reading a paper purchase invoice", "", "Yes"],
            ["Understanding which product a message asks for", "", "Yes"],
            ["Calculating a commission", "Yes", ""],
            ["Summarising a long conversation", "", "Yes"],
          ],
        },
      ),
      s(
        "What not to leave without a person checking",
        [
          "Issuing an invoice or a credit note.",
          "Paying or transferring money.",
          "Answering a complaint.",
          "Changing the prices of the whole list.",
          "Decisions about people: hiring, sanctions, evaluations.",
        ],
      ),
      s(
        "A two-week trial",
        "You don't need a six-month project to know whether it's worth it:",
        [
          "Day 1: pick one task and time how long it takes today.",
          "Days 2 to 5: build the simplest version that works.",
          "Second week: run it alongside the usual way and write down every mistake.",
          "Last day: compare the time saved with the errors and the monthly cost.",
        ],
      ),
      s(
        "The maths you need to do",
        "If a task takes 40 minutes a day, that's about 14 hours a month. Multiply that by what an hour of that person costs you and you have the ceiling of what's worth spending. Always add maintenance: suppliers change their invoice layouts and systems get updated.",
      ),
      s(
        "What usually goes wrong",
        [
          "Automating a messy process: now the mess moves faster.",
          "Connecting everything to everything with nobody knowing how it was built.",
          "The same data in three spreadsheets, and the automation reading the wrong one.",
          "Not telling the team, who keep doing it by hand just in case.",
        ],
      ),
      s(
        "Where to start in your business",
        "If you sell and invoice, starting with admin usually pays off sooner than starting with marketing. If you have a process of your own, tell us about it: we build [custom automations](/en/services/automation) and we'll tell you honestly when it isn't worth it.",
      ),
    ],
  },

  "whatsapp-business-api-automatiza-tu-atencion": {
    titulo: "WhatsApp Business API: what it is, what it costs and when to use it",
    descripcion: "How the free app differs from the API, which messages Meta charges for, what you need to get started and what to automate first.",
    seoTitulo: "WhatsApp Business API: what it is and what it costs",
    actualizado,
    secciones: [
      s(
        "The app and the API are not the same thing",
        "The WhatsApp Business app is the one you download to your phone: free, for one person or a small team. The API has no screen of its own. It's a connection that lets your system (an ERP, a store, a shared inbox, a bot) send and receive messages with your number.",
        {
          tabla: [
            ["", "WhatsApp Business app", "API"],
            ["Cost", "Free", "Meta charges for some messages, plus the system you use"],
            ["Who answers", "One person and a few linked devices", "The whole team at once, with each chat assigned"],
            ["Automation", "Greeting, away message and quick replies", "Order updates, reminders, bots, payments"],
            ["Connecting it to your system", "No", "Yes, that's what it's for"],
            ["Writing first", "By hand, one at a time", "With templates approved by Meta"],
          ],
        },
      ),
      s(
        "When it's worth moving to the API",
        [
          "Two or more people answer and step on each other's replies.",
          "Messages go unanswered and nobody notices.",
          "You send the same notice many times a day: “your order is on its way”, “your appointment is tomorrow”.",
          "You want every conversation recorded in the customer's file.",
        ],
        "If you work alone and get twenty messages a day, the app is enough. Don't spend more than you need.",
      ),
      s(
        "The 24-hour rule",
        "It's the most confusing part and the most important. When a customer writes to you, a 24-hour window opens in which you can reply whatever you want. After that, you can only write again with a template: a text that Meta approved beforehand.",
        "So have four or five templates ready from day one: order on its way, appointment tomorrow, quote sent, payment pending.",
      ),
      s(
        "What Meta charges for",
        "Since July 2025 Meta charges per delivered message. The price depends on the country and the type: marketing, utility, authentication or service.",
        "In October 2026 it added a change many articles still miss: replies within the 24-hour window, which used to be free, are now charged too. The first 1,000 service messages per number and per month stay free, and so do those from people who arrive through an ad that opens WhatsApp, for up to seven days.",
        "In Argentina, as of that date, a reply or a utility notice costs 37.68 pesos and a promotion 89.56. With 2,000 replies in a month you pay for the thousand above the free limit: about 37,700 pesos. So answer everything in one message, not in five short ones.",
        "The current list is on [Meta's pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing). Add whatever the system you use costs.",
      ),
      s(
        "What you need to get started",
        [
          "A business account with Meta, verified with your company details.",
          "A number: a new one or the one you already use. Today you can connect the app's number and keep using it on your phone.",
          "A system that talks to the API, your own or a provider's.",
          "Your templates, written and approved.",
          "Your customers' permission to write to them, recorded somewhere.",
        ],
      ),
      s(
        "What to automate first",
        [
          "“We got your message”, with the time you'll reply.",
          "Order status, which is what people ask about most.",
          "The reminder for an appointment or a visit, with the option to change it.",
          "The quote as a PDF, with a follow-up after three days.",
          "Repeated questions, with an assistant that hands over when it doesn't know.",
        ],
      ),
      s(
        "AI bots: the new rule",
        "Since 15 January 2026 Meta doesn't allow the API to be used to offer a general-purpose assistant, the kind that answers about anything. It does allow a business to use AI to look after its own customers.",
        "In practice, your bot has to talk about your things: products, orders, appointments. Anything off topic, it hands over or says so.",
      ),
      s(
        "How not to lose your number",
        "Meta looks at how many people block or report you. If there are many, it limits you and can suspend you. Don't buy lists, don't send promotions to someone who once asked for a price, and always include a way to stop receiving messages.",
        "Be wary of programs that promise “bulk messages without the API”: they break WhatsApp's terms, and the number that gets lost is yours.",
      ),
      s(
        "How we do it",
        "We connect WhatsApp to the system you already use, with a shared inbox and an assistant that answers with your own data and hands over when it should. It's part of our [AI agents](/en/services/ai-agents) service.",
      ),
    ],
  },
}
