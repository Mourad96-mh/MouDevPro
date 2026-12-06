const BASE = "https://www.moudevpro.com";

// International market landing pages (organic SEO).
// Audience: Moroccan diaspora (MRE) + local businesses wanting quality remote dev
// at an optimized price. Pricing shown in local currency (€/$).
export const marketConfig = {
  // Positioning (rewritten 2026-10-23 from GSC data): these pages were ranking
  // 50–100 for generic terms ("développement web sur mesure", "développeur site
  // web") owned by local agencies. They now lead with what local agencies can't
  // claim — a developer based in Morocco — to win the offshore / sous-traitance /
  // MRE long tail instead.
  france: {
    lang: "fr",
    dir: "ltr",
    country: "France",
    linkLabel: { fr: "la France", en: "France" },
    locale: "fr_FR",
    hreflang: "fr-FR",
    slug: "france",
    canonical: `${BASE}/france`,
    currency: "€",
    currencyCode: "EUR",
    price: { vitrine: "199 €", ecommerce: "299 €" },
    priceNumeric: { vitrine: "199", ecommerce: "299" },
    keywords:
      "développeur web au Maroc pour la France, développeur web freelance Maroc France, sous-traitance développement web Maroc, externaliser création site web Maroc, développement web offshore Maroc, faire créer son site web au Maroc, développeur web marocain freelance, création site web MRE, site web pas cher freelance Maroc, prix site web freelance France",
    metaTitle: "Développeur Web Freelance au Maroc pour la France — dès 199 €",
    metaDescription:
      "Faites créer votre site web au Maroc par un développeur freelance : dès 199 €, même fuseau que la France (±1h), paiement après livraison. Devis gratuit 24h.",
    h1: "Faire Créer Votre Site Web au Maroc — Développeur Freelance pour la France et les MRE",
    heroSub:
      "Entreprise française ou Marocain résidant en France : je crée votre site web depuis Casablanca, en français, à ±1h de Paris. Un budget 3 à 5 fois inférieur à une agence française, et vous ne payez qu'après la livraison. Devis gratuit sous 24h.",
    intro: [
      "Je suis développeur web freelance au Maroc, basé à Casablanca. Je crée des sites vitrine, e-commerce et applications web pour deux types de clients en France : des entrepreneurs et PME françaises qui veulent externaliser leur site sans passer par une agence, et des Marocains résidant en France (MRE) qui préfèrent travailler avec un développeur qui parle leur langue — au sens propre comme au figuré.",
      "Sous-traiter son développement web au Maroc n'est plus un pari : le français y est une langue de travail courante, les développeurs y utilisent les mêmes outils qu'en France (React, WordPress, WooCommerce) et le pays est sur le même fuseau horaire, à ±1h. La différence, c'est le coût : sans loyer parisien ni équipe commerciale à financer, mon devis est 3 à 5 fois moins élevé.",
      "Et contrairement aux plateformes de sous-traitance offshore, vous ne passez par aucun intermédiaire : vous parlez directement avec le développeur qui code votre site, sur WhatsApp ou en visio, aux heures françaises. Livraison en 7 à 10 jours, paiement uniquement après validation.",
    ],
    offshore: {
      title: "Pourquoi sous-traiter la création de votre site web au Maroc ?",
      lead: "Ce que mes clients en France cherchent en venant me voir :",
      bullets: [
        ["Un budget raisonnable", "Une agence parisienne facture un site vitrine 3 000 à 8 000 €. Le même site, avec la même stack, démarre chez moi à 199 €. Vous payez le travail, pas les bureaux ni les commerciaux."],
        ["La même langue, le même fuseau", "Le Maroc est francophone et à ±1h de la France. Pas d'appels à 6h du matin ni de cahier des charges à traduire en anglais, comme avec une sous-traitance lointaine."],
        ["Un seul interlocuteur", "Pas de plateforme, pas de chef de projet qui transmet. Vous parlez au développeur : les réponses sont techniques, immédiates et sans déformation."],
        ["Un délai court", "Un projet d'agence prend 2 à 4 mois. Je livre un site vitrine en 7 à 10 jours, parce qu'il n'y a personne entre vous et moi."],
      ],
      closing:
        "Les objections légitimes, traitées franchement : je facture en euros, vous payez par virement (IBAN), Wise ou PayPal, après livraison — zéro acompte. Le site vous appartient entièrement, code et accès compris, et il respecte les obligations françaises (mentions légales, bandeau cookies RGPD).",
    },
    cities:
      "Je travaille avec des clients partout en France — Paris, Lyon, Marseille, Bordeaux, Toulouse, Lille, Nantes — et avec la diaspora marocaine qui y vit. Tout se fait à distance et en français : votre ville ne change rien au délai ni au tarif.",
    budget: {
      title: "Prix d'un site web : freelance au Maroc ou agence en France",
      headers: ["Type de site", "MouDevPro — Freelance au Maroc", "Agence française"],
      rows: [
        ["Site vitrine (5–10 pages)", "dès 199 € — livré en 7 à 10 jours", "3 000 – 8 000 €"],
        ["Site e-commerce", "dès 299 € — livré en 2 à 3 semaines", "8 000 – 20 000 €"],
        ["Application web sur mesure", "sur devis — selon le cahier des charges", "15 000 € et +"],
      ],
      note: "Devis fixe sous 24h : le prix annoncé est le prix final, aucun supplément en cours de projet.",
    },
    valueProps: [
      ["💬", "Contact direct, en français", "Vous parlez directement avec le développeur qui code votre site. Pas de commercial, pas de plateforme — réponses claires et rapides."],
      ["💶", "Tarifs transparents en euros", "Site vitrine dès 199 €, e-commerce dès 299 €. 3 à 5 fois moins cher qu'une agence française, à qualité égale. Devis fixe avant de commencer."],
      ["🕐", "Même fuseau horaire", "Basé à Casablanca (±1h avec la France), je suis disponible aux heures françaises. Échanges fluides, suivi en temps réel."],
      ["🚀", "Livraison 7 à 10 jours", "Pas de process d'agence. Votre site en ligne en une à deux semaines, et vous ne réglez qu'une fois satisfait du résultat."],
    ],
    facts: [
      ["±1h", "de décalage horaire avec la France — disponible à vos heures, en direct sur WhatsApp et en visio."],
      ["3 à 5×", "moins cher qu'une agence française, à qualité technique égale (React, WordPress, WooCommerce)."],
      ["7-10 jours", "de délai pour un site vitrine professionnel complet — responsive et optimisé pour Google."],
      ["0 acompte", "vous ne payez qu'après livraison et validation du site. Virement, Wise ou PayPal."],
    ],
    faq: [
      ["Pourquoi faire créer son site web au Maroc plutôt qu'en France ?", "Pour le coût, sans sacrifier la communication : un développeur au Maroc travaille en français, sur le même fuseau horaire (±1h) et avec les mêmes outils qu'en France (React, WordPress, WooCommerce), mais sans les charges d'une agence française. Résultat : un site vitrine dès 199 €, contre 3 000 à 8 000 € en agence."],
      ["Quelle différence avec une plateforme de sous-traitance offshore ?", "Il n'y a pas d'intermédiaire. Sur une plateforme, vous publiez une annonce et le travail peut changer de mains. Ici, vous parlez dès le premier message au développeur qui code votre site, et c'est lui qui le livre et le maintient."],
      ["Comment se passe le travail à distance depuis le Maroc ?", "Nous échangeons par WhatsApp, e-mail et visio, aux heures françaises. Vous validez d'abord la maquette, puis le site complet avant la mise en ligne, et vous suivez l'avancement sur un lien de prévisualisation."],
      ["Je suis MRE en France : pouvez-vous créer un site pour mon activité en France ou au Maroc ?", "Oui, les deux. Je crée des sites pour des Marocains résidant en France qui lancent une activité en France, mais aussi pour ceux qui ouvrent un commerce, un riad ou un projet immobilier au Maroc. Le site peut être en français, en arabe et en anglais."],
      ["Comment puis-je vous payer depuis la France ?", "Par virement bancaire international (IBAN), Wise ou PayPal, en euros. Et vous ne payez qu'après la livraison et la validation du site — zéro acompte imposé."],
      ["Le site respectera-t-il les obligations françaises (RGPD, mentions légales) ?", "Oui. J'intègre les mentions légales, la politique de confidentialité et un bandeau de consentement aux cookies conforme au RGPD. Vous restez propriétaire du nom de domaine, de l'hébergement et du code."],
      ["Est-ce risqué de faire créer son site web à l'étranger ?", "Le risque habituel, c'est de payer d'avance et de ne pas être livré. Je fonctionne à l'inverse : vous validez la maquette, puis le site, et vous ne payez qu'après la mise en ligne. Le code et les accès vous appartiennent dès la livraison."],
      ["Combien coûte un site web pour une entreprise française ?", "Un site vitrine professionnel démarre à 199 € et un e-commerce à 299 €, contre 3 000 à 8 000 € en agence française pour un résultat équivalent. Vous recevez un devis fixe sous 24h."],
    ],
  },

  canada: {
    lang: "fr",
    dir: "ltr",
    country: "Canada",
    linkLabel: { fr: "le Canada", en: "Canada" },
    locale: "fr_CA",
    hreflang: "fr-CA",
    slug: "canada",
    canonical: `${BASE}/canada`,
    currency: "$ CA",
    currencyCode: "CAD",
    price: { vitrine: "290 $ CA", ecommerce: "430 $ CA" },
    priceNumeric: { vitrine: "290", ecommerce: "430" },
    keywords:
      "développement web Canada, développement web professionnel, développeur de site web pour e-commerce, création site e-commerce Québec, boutique en ligne Canada, développeur web freelance Québec à distance, création site web Québec pas cher, site web pas cher Québec, prix site web Québec, développeur web au Maroc pour le Canada, sous-traitance développement web Maroc Canada, développeur web marocain Canada, création site web diaspora marocaine Canada, site web bilingue français anglais Québec, développeur WordPress Québec freelance",
    metaTitle: "Création Site Web et E-commerce au Québec et au Canada — dès 290 $ CA",
    metaDescription:
      "Développement web professionnel pour le Québec et le Canada : site vitrine dès 290 $ CA, boutique e-commerce dès 430 $ CA. Freelance francophone, paiement après livraison.",
    h1: "Création de Site Web et E-commerce pour le Québec et le Canada — Développeur Freelance",
    heroSub:
      "Entrepreneur québécois, PME canadienne ou Marocain installé au Canada : je crée votre site web à distance depuis Casablanca, en français, bilingue français-anglais si besoin. Un budget bien inférieur à une agence de Montréal, et vous ne payez qu'après la livraison.",
    intro: [
      "Je suis développeur web freelance au Maroc et je fais du développement web professionnel pour des clients au Québec et dans le reste du Canada : sites vitrine, applications web et sites e-commerce — je suis aussi développeur de site web pour e-commerce, avec des boutiques WooCommerce qui encaissent en dollars canadiens (PayPal ou carte bancaire). Deux profils me contactent surtout : des entrepreneurs et PME québécoises qui veulent un site professionnel sans payer les tarifs d'une agence montréalaise, et des Marocains installés au Canada qui préfèrent travailler en français avec un développeur qui comprend leur projet.",
      "Le Maroc est francophone : on échange en français, sans traduction ni intermédiaire, et je livre un site bilingue français / anglais quand votre clientèle l'exige. Côté technique, j'utilise les mêmes outils qu'une agence canadienne (React, WordPress, WooCommerce) — seule la facture change.",
      "Le décalage horaire est réel, mais il se gère : Casablanca a 5 à 6 heures d'avance sur Montréal. Vos matinées correspondent à mes après-midis, ce qui laisse chaque jour plusieurs heures pour une visio ou des échanges sur WhatsApp. Le travail avance pendant votre nuit, et vous retrouvez les modifications le matin.",
    ],
    offshore: {
      title: "Pourquoi faire créer votre site web au Maroc depuis le Canada ?",
      lead: "Ce que mes clients au Québec et au Canada y gagnent :",
      bullets: [
        ["Le budget", "Une agence québécoise facture couramment plusieurs milliers de dollars pour un site vitrine. Le même site démarre chez moi à 290 $ CA, parce que je n'ai ni bureau à Montréal ni équipe commerciale à financer."],
        ["Le français, sans compromis", "Contrairement à la plupart des options de sous-traitance à l'étranger, tout se fait en français : brief, maquette, textes et support. Le site peut être livré en français et en anglais."],
        ["Un travail qui avance la nuit", "Avec 5 à 6 heures d'avance, je travaille pendant votre nuit. Vous envoyez vos retours le soir, vous les retrouvez intégrés le lendemain matin."],
        ["Un seul interlocuteur", "Pas de plateforme ni de chef de projet : vous parlez directement au développeur qui code, livre et maintient votre site."],
      ],
      closing:
        "Côté paiement : je facture en dollars canadiens, vous réglez par virement international, Wise ou PayPal, uniquement après la livraison et votre validation — aucun acompte. Le code, le nom de domaine et les accès vous appartiennent.",
    },
    cities:
      "Je travaille avec des clients à Montréal, Québec, Laval, Gatineau et Sherbrooke, mais aussi à Ottawa et Toronto pour les entreprises francophones. Tout se fait à distance : votre ville ne change rien au délai ni au tarif.",
    budget: {
      title: "Prix d'un site web : freelance au Maroc ou agence au Québec",
      headers: ["Type de site", "MouDevPro — Freelance au Maroc", "Agence au Québec (ordre de grandeur)"],
      rows: [
        ["Site vitrine (5–10 pages)", "dès 290 $ CA — livré en 7 à 10 jours", "3 000 – 10 000 $ CA"],
        ["Site e-commerce", "dès 430 $ CA — livré en 2 à 3 semaines", "10 000 $ CA et +"],
        ["Application web sur mesure", "sur devis — selon le cahier des charges", "20 000 $ CA et +"],
      ],
      note: "Devis fixe sous 24h : le prix annoncé est le prix final. La version bilingue français / anglais est chiffrée dans le devis.",
    },
    valueProps: [
      ["💬", "Contact direct, en français", "Vous parlez directement avec le développeur. Communication claire en français, du brief à la mise en ligne — idéal pour le Québec et la diaspora marocaine au Canada."],
      ["💵", "Tarifs transparents en dollars", "Site vitrine dès 290 $ CA, e-commerce dès 430 $ CA. Bien moins cher qu'une agence locale, pour une qualité identique. Devis fixe avant de démarrer."],
      ["🌐", "Site bilingue FR / EN", "Votre site en français et en anglais pour toucher toute votre clientèle canadienne, avec un référencement Google adapté à chaque langue."],
      ["🚀", "Livraison 7 à 10 jours", "Pas de lourdeur d'agence. Votre site livré en une à deux semaines, paiement seulement une fois le résultat validé."],
    ],
    facts: [
      ["5–6 h", "d'avance sur Montréal : vos matinées sont mes après-midis, et le travail avance pendant votre nuit."],
      ["3 à 5×", "moins cher qu'une agence québécoise, pour une qualité technique identique (React, WordPress, WooCommerce)."],
      ["7-10 jours", "de délai pour un site vitrine professionnel — responsive, bilingue FR/EN possible, SEO inclus."],
      ["0 acompte", "paiement uniquement après livraison et validation. Virement international, Wise ou PayPal."],
    ],
    faq: [
      ["Pourquoi faire créer son site web au Maroc quand on est au Québec ?", "Pour payer nettement moins cher sans renoncer au français. Le Maroc est francophone : vous travaillez en français avec le développeur, avec les mêmes outils qu'une agence québécoise (React, WordPress, WooCommerce), mais sans ses coûts de structure. Un site vitrine démarre à 290 $ CA."],
      ["Comment gérez-vous le décalage horaire avec le Canada ?", "Casablanca a 5 à 6 heures d'avance sur Montréal. Je garde chaque jour des plages libres pendant vos matinées pour les visios et WhatsApp. Le reste du travail avance pendant votre nuit : vous envoyez vos retours le soir et vous les retrouvez intégrés le matin."],
      ["Pouvez-vous livrer un site bilingue français et anglais ?", "Oui. Je livre des sites bilingues avec une version française et une version anglaise distinctes, chacune référencée sur Google dans sa langue. C'est souvent indispensable pour une entreprise qui vend hors du Québec."],
      ["Je suis Marocain installé au Canada : pouvez-vous m'aider pour un projet ici ou au Maroc ?", "Oui. Je crée des sites pour des membres de la diaspora marocaine qui lancent une activité au Canada, mais aussi pour ceux qui ouvrent un commerce, un riad ou un projet immobilier au Maroc — en français, en arabe et en anglais."],
      ["Comment se fait le paiement depuis le Canada ?", "En dollars canadiens, par virement international, Wise ou PayPal — et toujours après la livraison et votre validation. Aucun acompte imposé."],
      ["Créez-vous des sites e-commerce pour des entreprises au Canada ?", "Oui. Je développe des boutiques en ligne WooCommerce pour des commerçants au Québec et au Canada : catalogue, paiement en ligne en dollars canadiens (PayPal ou carte bancaire), calcul des frais de livraison et taxes (TPS/TVQ) configurés, version française et anglaise. Une boutique démarre à 430 $ CA, livrée en 2 à 3 semaines."],
      ["Combien coûte un site web pour une entreprise au Québec ?", "Avec moi, un site vitrine démarre à 290 $ CA et un e-commerce à 430 $ CA, devis fixe sous 24h. En agence au Québec, un site vitrine se chiffre généralement en milliers de dollars."],
    ],
  },

  usa: {
    lang: "en",
    dir: "ltr",
    country: "USA",
    linkLabel: { fr: "les USA", en: "the USA" },
    locale: "en_US",
    hreflang: "en-US",
    slug: "usa",
    canonical: `${BASE}/usa`,
    currency: "$",
    currencyCode: "USD",
    price: { vitrine: "$219", ecommerce: "$329" },
    priceNumeric: { vitrine: "219", ecommerce: "329" },
    keywords:
      "freelance web developer USA, website development for US business, offshore web developer Morocco, hire freelance web developer remote, custom website USA, ecommerce website USA, React WordPress developer USA, affordable web developer USA, Moroccan web developer diaspora USA, build a website for my business, create a website USA, hire a web developer remote",
    metaTitle:
      "Freelance Web Developer USA — Websites from $219 | MouDEV",
    metaDescription:
      "Professional website for US businesses from $219, e-commerce from $329. Freelance developer, 100% remote, US-hours overlap, pay after delivery. Free quote in 24h.",
    h1: "Build a Website for Your US Business — Freelance Web Developer, Remote",
    heroSub:
      "I build your professional website remotely from Morocco for your US clients. Work directly with the developer, transparent pricing, pay only after delivery. Agency quality, freelance price.",
    intro: [
      "Whether you're a US small business owner or part of the Moroccan community in the States, I build your custom website by working directly with you — no agency, no middleman, and none of the agency price tag.",
      "Remote is how I work every day. We communicate over WhatsApp, email and video calls, with daily availability windows that overlap US hours. You talk to the developer who actually writes your code.",
      "You get the same technical quality as a US agency (React, WordPress, WooCommerce), delivery in 7 to 10 days, and a budget a fraction of local rates. You pay only after the site is delivered and approved.",
    ],
    valueProps: [
      ["💬", "Direct contact, no middleman", "You talk straight to the developer building your site — no account managers, no project managers. Faster answers, clearer decisions."],
      ["💲", "Transparent pricing in dollars", "Business website from $219, e-commerce from $329. A fraction of US agency rates, same technical quality. Fixed quote before any work starts."],
      ["🌐", "100% remote, US-hours overlap", "The whole project runs online. I keep daily windows that overlap US time zones, with one point of contact reachable on WhatsApp."],
      ["🚀", "7–10 day delivery", "No bureaucratic process. Your site goes live in one to two weeks, and you only pay once you're happy with the result."],
    ],
    facts: [
      ["US-hours", "daily availability windows that overlap US time zones — direct chat on WhatsApp and video calls."],
      ["A fraction", "of US agency rates, for the same technical quality (React, WordPress, WooCommerce)."],
      ["7-10 days", "delivery time for a complete professional business website — responsive and SEO-optimized."],
      ["$0 upfront", "you pay only after delivery and approval. Bank transfer, Wise or PayPal."],
    ],
    faq: [
      ["How does working remotely from Morocco actually work?", "Just like hiring a US freelancer: we use WhatsApp, email and video calls. I keep daily availability windows that overlap US hours, and you approve the design and the finished site before it goes live."],
      ["Why is this cheaper than a US web agency?", "No office, no team, no sales staff to pay for. You pay for the work, not the overhead — with the same stack a US agency uses (React, WordPress, WooCommerce)."],
      ["How do I pay you from the US?", "International bank transfer (IBAN), Wise or PayPal — and always after delivery and your approval. No upfront deposit required."],
      ["Do you speak English and understand the US market?", "Yes. I work in English and build sites that fit US expectations — local payment gateways, mobile-first design, SEO — for both US businesses and the Moroccan diaspora in the States."],
      ["Can you build a website for my US business remotely?", "Yes — that's exactly what I do. We talk through your needs over a video call or WhatsApp during US hours, I send a fixed quote within 24h, then I build your website (business site or e-commerce) in 7 to 10 days, 100% remotely from Morocco. You approve the design and the finished site, and you only pay after delivery."],
    ],
  },
};

// English B2B page for European companies looking for a nearshore web / app
// developer in Morocco (GSC 2026-08 → 10: "web app development agency morocco",
// "software development agency casablanca"… ranking 13–23 from BE, CH, CA, UK
// on /en by accident). Standalone: not part of the homepage hreflang cluster,
// because hreflang has no "Europe" region.
marketConfig.europe = {
  lang: "en",
  dir: "ltr",
  country: "Europe",
  linkLabel: { fr: "l'Europe", en: "Europe" },
  locale: "en_GB",
  hreflang: "en",
  standalone: true,
  areaServed: ["Belgium", "Switzerland", "United Kingdom", "Netherlands", "Luxembourg", "Germany", "Ireland", "Spain"],
  slug: "europe",
  canonical: `${BASE}/europe`,
  currency: "€",
  currencyCode: "EUR",
  price: { vitrine: "€199", ecommerce: "€299" },
  priceNumeric: { vitrine: "199", ecommerce: "299" },
  keywords:
    "web development morocco, web app development morocco, software development morocco, nearshore web development morocco, outsource web development to morocco, offshore web developer morocco, app development casablanca, custom software development morocco, react developer morocco, freelance web developer morocco, web development agency alternative, white label web development morocco",
  // 2026-11-27: GSC (10-28 → 11-25) — position 5–10 for "nearshore / offshore
  // app development agency morocco" from BE/CH/CA, ~470 impr., 0 clicks.
  // Searchers say "agency": title answers it as the agency alternative (we stay
  // freelance — CLAUDE.md §2), description mirrors "nearshore or offshore".
  metaTitle: "Nearshore Web & App Development Morocco | Agency Alternative",
  metaDescription:
    "Nearshore or offshore app development agency in Morocco? Work directly with the developer: CET time zone, fixed € quote, pay after delivery. Quote in 24h.",
  h1: "Web & App Development in Morocco — Your Nearshore Developer for Europe",
  heroSub:
    "European companies, startups and agencies: I build your web applications, websites and online shops from Casablanca — in your time zone, in English or French, at a fraction of Western European rates. You work directly with the developer, and you pay after delivery.",
  intro: [
    "Most companies searching for a web or software development agency in Morocco want three things: reliable code, a partner who answers quickly, and a budget that makes outsourcing worth it. I'm a freelance full-stack developer based in Casablanca — not an agency — and that is exactly what working with me gives you, without account managers or agency overhead in between.",
    "I build custom web applications (React, Node.js), business websites and e-commerce stores (WordPress, WooCommerce), and I take on projects from Belgium, Switzerland, the UK, the Netherlands and the rest of Europe. You talk to the person who writes your code, from the first call to delivery and maintenance.",
    "Morocco is the closest offshore destination to Western Europe: zero to one hour of time difference with Brussels, Paris, Zurich or Amsterdam, and the same working hours as London most of the year. That means real-time calls, same-day answers and no overnight handovers.",
  ],
  offshore: {
    title: "Why nearshore web development in Morocco?",
    lead: "What European clients get compared with a local agency or a distant offshore team:",
    bullets: [
      ["Same time zone", "Casablanca is on GMT+1, 0–1 hour from Central European Time. We work the same hours, so meetings, reviews and fixes happen in your working day — not overnight."],
      ["English and French", "Briefs, specs, calls and documentation in English or French — useful for bilingual markets like Belgium, Switzerland and Luxembourg. Arabic too, if your product targets the Middle East or North Africa."],
      ["A fraction of Western European rates", "A business website starts at €199 and an online store at €299, where a European agency typically quotes several thousand euros. Custom web apps are quoted on scope, with a fixed price before any work starts."],
      ["One developer, end to end", "No sales team, no project manager, no handover between teams. The same developer scopes, builds, deploys and maintains your project. Agencies can also hand me overflow work under their own brand (white label)."],
    ],
    closing:
      "Payment in euros by SEPA bank transfer, Wise or PayPal — only after delivery and your approval, with no upfront deposit. Source code, domain and accounts belong to you, and I can host on European servers if your data needs to stay in the EU.",
  },
  cities:
    "Whether your company is in Brussels, Antwerp, Geneva, Zurich, Lausanne, London, Amsterdam, Luxembourg or Paris, everything runs remotely over video calls, WhatsApp and email — your location changes nothing to the timeline or the price.",
  budget: {
    title: "Nearshore freelance in Morocco vs. a Western European agency",
    headers: ["Project", "MouDevPro — freelance in Morocco", "Western European agency (typical range)"],
    rows: [
      ["Business website (5–10 pages)", "from €199 — delivered in 7–10 days", "€3,000 – €10,000"],
      ["E-commerce store", "from €299 — delivered in 2–3 weeks", "€8,000 and up"],
      ["Custom web application (React / Node.js)", "fixed quote based on scope", "€20,000 and up"],
    ],
    note: "Fixed quote within 24 hours: the quoted price is the final price. Ongoing maintenance and evolutions available monthly.",
  },
  valueProps: [
    ["🕐", "Your time zone", "GMT+1 in Casablanca — 0 to 1 hour from Brussels, Zurich, Amsterdam or Paris. Real-time collaboration during your working day."],
    ["💶", "Transparent pricing in euros", "Website from €199, e-commerce from €299, custom apps on a fixed quote. No hidden fees, no upfront deposit."],
    ["🧑‍💻", "Full-stack, one point of contact", "React, Node.js, WordPress, WooCommerce. The developer who builds your product is the one you talk to."],
    ["🔒", "You own everything", "Code, domain and accounts in your name. EU hosting on request for data that must stay in Europe."],
  ],
  facts: [
    ["0–1 h", "time difference with Central European Time — same working hours as Brussels, Zurich or Amsterdam."],
    ["EN · FR · AR", "working languages: English and French for European clients, Arabic for MENA-facing products."],
    ["7-10 days", "to deliver a complete business website; custom web apps on a fixed, scoped quote."],
    ["€0 upfront", "pay after delivery and approval — SEPA transfer, Wise or PayPal, invoiced in euros."],
  ],
  faq: [
    ["Are you a web development agency in Morocco?", "No — I'm a freelance full-stack developer based in Casablanca. For most website, e-commerce and web app projects that is an advantage: you talk directly to the person writing the code, decisions are faster, and you don't pay for an agency's sales and management layers."],
    ["Why outsource web development to Morocco rather than Eastern Europe or Asia?", "Time zone and language. Morocco is 0–1 hour from Central European Time and works in French and English, so collaboration feels local. Rates remain far below Western Europe, and the technical stack is the same (React, Node.js, WordPress, WooCommerce)."],
    ["What kind of projects do you take on for European companies?", "Custom web applications and dashboards (React, Node.js), business websites, e-commerce stores (WooCommerce), redesigns and ongoing maintenance. I also work white label for agencies that need extra development capacity."],
    ["How do contracts and payments work from Europe?", "You get a fixed written quote in euros before any work starts. Payment is by SEPA bank transfer, Wise or PayPal, after delivery and your approval — no upfront deposit."],
    ["Can you work with our existing team and tools?", "Yes. I'm used to working in Git, sharing progress on a staging link and joining your calls during European office hours. We can communicate through WhatsApp, email, Slack or Teams."],
    ["What about GDPR and data location?", "I can host your project on European servers and set up the basics your site needs — cookie consent, a privacy page, secure forms. Your legal compliance stays your responsibility, but the technical setup follows your requirements."],
  ],
};

export const marketRoutes = ["france", "canada", "usa", "europe"];

// One hreflang cluster for the homepage, its translations and the market
// pages: same service, regional variant (currency, angle). Tells Google to
// show /canada to French speakers in Canada, /france in France, /usa in the
// US, instead of the Moroccan homepage. Must be identical (reciprocal) on
// every page listed here — and in sitemap-generator.js.
export const homeHreflangCluster = [
  ["fr", `${BASE}/`],
  ["en", `${BASE}/en`],
  ["ar", `${BASE}/ar`],
  ["fr-FR", `${BASE}/france`],
  ["fr-CA", `${BASE}/canada`],
  ["en-US", `${BASE}/usa`],
  ["x-default", `${BASE}/`],
];
