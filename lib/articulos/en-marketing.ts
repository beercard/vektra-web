import { s, type Articulo } from "./tipos"

const actualizado = "29.12.2026"

/** Marketing digital, en inglés. */
export const enMarketing: Record<string, Articulo> = {
  "google-ads-vs-facebook-ads-cual-elegir-para-tu-negocio": {
    titulo: "Google Ads vs Facebook Ads: which one to choose",
    descripcion: "One answers people who are already searching, the other shows something to people who weren't thinking of you. How to choose on a small budget and how much you can pay per customer.",
    seoTitulo: "Google Ads or Facebook Ads: which suits your business",
    seoDescripcion: "One answers people who are already searching; the other shows you to those who weren't. How to choose on a small budget and what you can pay per customer.",
    actualizado,
    secciones: [
      s(
        "The difference in one line",
        "On Google you appear when someone is already looking for what you sell. On Facebook and Instagram you appear while they're looking at something else. The first captures demand that exists; the second wakes it up.",
        "Almost every other difference comes from there.",
      ),
      s(
        "Side by side",
        {
          tabla: [
            ["", "Google Ads (search)", "Facebook and Instagram Ads"],
            ["The person is…", "Looking for a solution", "Passing the time"],
            ["What matters most", "Choosing the right searches and landing page", "The image or video and the message"],
            ["Works best with", "Urgent services, spare parts, products people search by name", "Clothing, decoration, food, events, new products"],
            ["When it struggles", "When nobody is searching for your product yet", "When the purchase is urgent or very technical"],
          ],
        },
      ),
      s(
        "Start with Google if…",
        [
          "Your customer needs you now: a locksmith, a repair service, an emergency dentist.",
          "You sell something people search for by name or model.",
          "Your service is hired rarely and compared first.",
        ],
      ),
      s(
        "Start with Facebook and Instagram if…",
        [
          "What you sell has to be seen.",
          "It's a new product and nobody knows it exists.",
          "You have past customers and you want them back.",
        ],
      ),
      s(
        "On a small budget, pick one",
        "Splitting a little money between two platforms means neither gathers enough data to learn. Put it all in one for three or four weeks, without switching it off on day three because “it didn't sell”. Then decide with numbers.",
        "Google has no general minimum. Facebook does: a daily amount per ad set that depends on your currency and on what you're after.",
      ),
      s(
        "How much you can pay for a customer",
        "Do this before launching anything. Say your average sale is $80 and leaves you $24. If you're willing to spend half of that to win it, your limit per sale is $12. And if you close two out of every ten enquiries, each enquiry can't cost you more than $2.40.",
        "With that number you know in the first week whether the campaign is going well. You can run your own figures in the [ads calculator](/en/tools/ads-calculator).",
      ),
      s(
        "Before you spend anything",
        [
          "Track enquiries: forms, calls and taps on WhatsApp.",
          "Give each ad its own page. Sending people to the home page is the most common way to waste money.",
          "Have someone who answers fast. An enquiry answered the next day is usually lost.",
          "Make a clear offer: what's included, what it costs and what to do next.",
        ],
      ),
      s(
        "The most common mistakes",
        [
          "On Google, using broad keywords without excluding anything: you end up paying for “course”, “free” or “jobs”.",
          "On Facebook, boosting posts instead of building a campaign with a goal.",
          "Changing everything every two days, so the system starts learning from scratch.",
          "Watching clicks instead of sales.",
        ],
      ),
      s(
        "When to use both",
        "When one is already working. A combination that often pays off is using Facebook so people know you, Google so they find you when they decide, and one ad for those who visited your site and didn't write.",
        "If you want us to set them up and show you what each dollar brought in, that's how we do [digital marketing](/en/services/digital-marketing).",
      ),
    ],
  },

  "email-marketing-estrategias-y-consejos": {
    titulo: "Email marketing for small businesses: where to start",
    descripcion: "Four automatic emails that do more than a newsletter, how to stay out of the spam folder and which numbers are worth watching.",
    seoTitulo: "Email marketing for small businesses: where to start",
    actualizado,
    secciones: [
      s(
        "Why it's still worth it",
        "Your email list is yours. On a social network, someone else decides your reach and can change it tomorrow. And whoever left you their email has already bought from you or shown interest: it's the cheapest audience you'll ever have.",
      ),
      s(
        "Before the newsletter, four automatic emails",
        "You set them up once and they work on their own. Start here and leave the monthly newsletter for later:",
        [
          "Welcome: as soon as they sign up, with what you promised and a single thing to do.",
          "Abandoned cart: within a few hours, with the product photo and the link to finish. One is enough, two at most.",
          "After the purchase: how to use it, when it arrives and who to write to if something goes wrong.",
          "It's been a while: after three or four months, with something useful and not just a discount.",
        ],
      ),
      s(
        "Staying out of spam",
        "Gmail and Yahoo since 2024, and Outlook since 2025, ask more from those who send thousands of emails a day. Even if you send little, meet the same rules, because every filter looks at them:",
        [
          "SPF, DKIM and DMARC: three records on your domain that prove the email is yours. Whoever manages the domain can add them in minutes.",
          "Send from your own domain, not from a Gmail account.",
          "One-click unsubscribe, visible and effective immediately.",
          "Few complaints: [Google asks](https://support.google.com/a/answer/81126?hl=en) that fewer than 0.1% mark you as spam and that you never reach 0.3%.",
          "No bought lists. They're the fastest way to ruin a domain.",
        ],
      ),
      s(
        "Who gets what",
        "In a small business, the split that works best isn't age or city. It's what people did: who bought this month, who bought only once, who asked and didn't buy. Three groups, three different messages.",
      ),
      s(
        "The subject and the first line",
        "Write them as if you were talking to one person. “Your February order: the size you wanted is back” gets opened more than “UNMISSABLE NEWS!!”. And let the email deliver what the subject promises: a trick only works once.",
      ),
      s(
        "Which numbers to watch",
        "Open rate is no longer reliable: Apple opens emails in advance to protect privacy and they count as read. Watch these instead:",
        [
          "Clicks: how many did what you asked.",
          "Sales or enquiries that came from that email.",
          "Unsubscribes: a sudden rise means you sent too much or to the wrong people.",
          "Bounces: above 2%, the list is old and needs cleaning.",
        ],
      ),
      s(
        "Consent, in short",
        "Only write to people who agreed to hear from you, keep a record of when they did, and make it obvious in every email how to leave. The exact rules change by country, so check yours before the first send.",
      ),
      s(
        "A plan for the first month",
        [
          "Week 1: set up SPF, DKIM and DMARC, and gather the emails of customers who agreed to receive news.",
          "Week 2: build the welcome email and the post-purchase one.",
          "Week 3: if you have an online store, add the abandoned cart email.",
          "Week 4: send the first newsletter, with a single idea.",
        ],
      ),
      s(
        "Who looks after it",
        "Two hours a week from someone on your team is enough. If you'd rather hand it over together with your campaigns, it's part of our [digital marketing](/en/services/digital-marketing) service, and if you want it connected to your store or system, of [automation](/en/services/automation).",
      ),
    ],
  },

  "tiktok-ads-la-nueva-frontera-del-marketing-digital": {
    titulo: "TikTok Ads: when they make sense and how to start",
    descripcion: "Which businesses TikTok advertising works for, the minimum you need to spend and how to make videos that don't look like an ad.",
    seoTitulo: "TikTok Ads for businesses: when, how and how much",
    actualizado,
    secciones: [
      s(
        "First, is it for you?",
        "TikTok is good for showing something that makes sense in motion and for reaching people who don't know you. If you sell a service hired in an emergency, Google will do better. If you sell something people want when they see it, read on.",
        {
          tabla: [
            ["Usually works", "Usually harder"],
            ["Clothing, beauty, food, decoration", "Urgent services: locksmiths, plumbers"],
            ["Products with a before and after", "Business-to-business sales with long decisions"],
            ["Courses, events, travel", "Spare parts and very technical products"],
            ["Impulse purchases at a low or medium price", "Expensive products people compare"],
          ],
        },
      ),
      s(
        "The minimum budget",
        "TikTok asks for more than 50 dollars per campaign and more than 20 dollars a day in each ad group, or the equivalent ([it's in their help pages](https://ads.tiktok.com/resources/help/article/budget?lang=en)). Google, on the other hand, has no general minimum. With one ad group running for two weeks, a first test is around 300 dollars, plus the videos.",
        "If that's too much for now, start without paying: post like anyone else, see which video works on its own and then put money behind it.",
      ),
      s(
        "What Spark Ads are",
        "They're ads made with a video that is already published, yours or from someone who gave you permission. They keep the likes and comments, and people can visit the profile. For a small business it's often the best start, because the video has already proved it interests people.",
      ),
      s(
        "What the video should look like",
        [
          "Vertical, shot on a phone, with good light. A TV-style production gets skipped faster.",
          "The first two seconds show the result or the problem, not the logo.",
          "A person talking to the camera or using the product.",
          "Text on screen: many people watch without sound.",
          "Between 15 and 30 seconds, with a single idea.",
          "At the end, what to do: visit the store, write, book.",
        ],
      ),
      s(
        "Setting up the first campaign",
        [
          "Install the TikTok pixel on your store, or you won't know what it sold.",
          "Choose sales as the goal if you already get purchases every day; otherwise, traffic.",
          "Keep the audience broad: the system finds people better than you do.",
          "Load three to five different videos in the same ad group.",
          "Don't touch anything during the first week.",
        ],
      ),
      s(
        "Reading the results",
        "Separate two questions. Is the video interesting? Look at how many people get past two seconds. Does the video sell? Look at what each purchase cost you. A video that is watched a lot and doesn't sell has a problem with the offer or the page, not with the video.",
        "Videos wear out fast: in two or three weeks the same ad does worse. Plan on one or two new ones a week.",
      ),
      s(
        "The usual mistakes",
        [
          "Uploading the ad you made for Instagram, in another format.",
          "Sending people to a website that takes ages to load.",
          "Using a famous song in an ad: business accounts can only use the commercial music library.",
          "Switching everything off after three days.",
        ],
      ),
      s(
        "Decide with numbers",
        "Work out how much you can pay for each sale with the [ads calculator](/en/tools/ads-calculator) before adding your card. And if you want to compare it with the other two platforms, read [Google Ads or Facebook Ads](/en/blog/google-ads-vs-facebook-ads-cual-elegir-para-tu-negocio).",
      ),
    ],
  },
}
