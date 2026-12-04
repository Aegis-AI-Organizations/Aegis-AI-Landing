import type { Locale } from "../../i18n/Language";

/**
 * Coût d'un test, en tokens, par type de cible. Reflète la règle de la plateforme
 * (Aegis-AI-Brain, grpc_services/billing.py, PRICING_MATRIX) : à garder synchronisé.
 */
export const TOKEN_COST = { ip: 1, api: 3, webapp: 5 } as const;

/** Les offres promettent un test du périmètre chaque jour. */
export const DAYS_PER_MONTH = 30;

export type Perimeter = { ip: number; api: number; webapp: number };

export const tokensPerTest = ({ ip, api, webapp }: Perimeter) =>
  ip * TOKEN_COST.ip + api * TOKEN_COST.api + webapp * TOKEN_COST.webapp;

export type PlanId = "pilote" | "starter" | "pro" | "entreprise";

/** Source unique des montants : la slide « Modèle commercial » validée. */
export const plans: {
  id: PlanId;
  price: number | null;
  tokens: number | null;
  perTest: number | null;
}[] = [
  { id: "pilote", price: 0, tokens: null, perTest: null },
  { id: "starter", price: 99, tokens: 900, perTest: 30 },
  { id: "pro", price: 249, tokens: 3000, perTest: 100 },
  { id: "entreprise", price: null, tokens: null, perTest: null },
];

/** Offre adaptée au coût d'un test quotidien ; null si le périmètre est vide. */
export function recommend(perTest: number): Exclude<PlanId, "pilote"> | null {
  if (perTest <= 0) return null;
  if (perTest <= 30) return "starter";
  if (perTest <= 100) return "pro";
  return "entreprise";
}

export const pricingContent = {
  fr: {
    label: "Tarifs",
    title: "Votre infrastructure,",
    accent: "attaquée chaque jour.",
    intro: "Tarifs prévus à l'ouverture des souscriptions.",
    pilotCta: "Démarrer un pilote",
    contact: "Nous contacter",
    quoteSubject: "Offre Entreprise Aegis AI",
    startWithPilot: "Commencer par le pilote",
    pilotBannerTitle: "Aujourd'hui : pilote gratuit de 90 jours.",
    pilotBannerText: "3 places, sans engagement, accès complet au produit.",
    scopeLabel: "Estimer pour mon périmètre",
    tokenDef: "1 token = 1 cible testée une fois",

    tokensLabel: "Le token",
    targets: { ip: "Adresse IP", api: "API", webapp: "Application web" },
    rolloverTitle: "Les tokens non utilisés sont reportés.",

    inputs: {
      ip: "Adresses IP",
      api: "API",
      webapp: "Applications web",
    },
    less: (what: string) => `Retirer : ${what}`,
    more: (what: string) => `Ajouter : ${what}`,
    usage: (test: string, month: string) =>
      `= ${test} tokens par test · ${month} par mois`,
    fits: "Adaptée à vous",
    empty: "Indiquez votre périmètre pour voir l'offre adaptée.",

    month: "/ mois",
    tokensMonth: (n: string) => `${n} tokens / mois`,
    names: {
      pilote: "Pilote",
      starter: "Starter",
      pro: "Pro",
      entreprise: "Entreprise",
    },
    prices: { free: "Gratuit", quote: "Sur devis" },
    volumes: {
      pilote: "90 jours · 3 places",
      entreprise: "Au-delà de 100 tokens par test",
    },
    features: {
      pilote: [
        "Sans engagement",
        "Volume défini avec vous",
        "Accès complet au produit",
      ],
      starter: [
        "Test quotidien jusqu'à 30 tokens",
        "Ex. 1 app · 5 API · 10 IP",
        "Socle complet inclus",
      ],
      pro: [
        "Test quotidien jusqu'à 100 tokens",
        "Ex. 3 apps · 20 API · 25 IP",
        "Socle complet inclus",
      ],
      entreprise: [
        "Multi-cluster",
        "Accompagnement dédié",
        "Revente MSP / MSSP",
      ],
    },
    planned: "Tarifs prévus à l'ouverture des souscriptions, hors taxes.",
    baseTitle: "Inclus dans toutes les offres",
    base: [
      "Agent Rust en lecture seule",
      "Clone automatique",
      "Attaques IA",
      "Rapports de failles et correctifs",
      "Console Aegis",
    ],

    faqLabel: "Questions",
    faqTitle: "Avant de",
    faqAccent: "choisir.",
    faqs: [
      [
        "Qu'est-ce qu'un token ?",
        "L'unité de consommation d'Aegis. Tester une cible une fois coûte 1 token pour une adresse IP, 3 pour une API et 5 pour une application web. La plateforme calcule le coût avant chaque test.",
      ],
      [
        "Que deviennent les tokens non utilisés ?",
        "Ils sont reportés sur le mois suivant. Vous ne perdez rien si votre infrastructure change moins que prévu.",
      ],
      [
        "Que se passe-t-il si je manque de tokens ?",
        "La plateforme vérifie votre solde avant chaque test et ne lance pas un test que vous ne pouvez pas couvrir. Les modalités de recharge seront précisées à l'ouverture des souscriptions.",
      ],
      [
        "Ces prix sont-ils définitifs ?",
        "Ce sont les tarifs prévus à l'ouverture des souscriptions. Les conditions définitives, dont la fiscalité, seront précisées à ce moment-là.",
      ],
      [
        "Puis-je déjà souscrire ?",
        "Pas encore. Aegis est en bêta privée : la seule offre ouverte est le pilote gratuit de 90 jours, pour 3 équipes.",
      ],
    ],
  },
  en: {
    label: "Pricing",
    title: "Your infrastructure,",
    accent: "attacked every day.",
    intro: "Prices planned for when subscriptions open.",
    pilotCta: "Start a pilot",
    contact: "Contact us",
    quoteSubject: "Aegis AI Enterprise plan",
    startWithPilot: "Start with the pilot",
    pilotBannerTitle: "Today: a free 90-day pilot.",
    pilotBannerText: "3 seats, no commitment, full product access.",
    scopeLabel: "Estimate for my scope",
    tokenDef: "1 token = 1 target tested once",

    tokensLabel: "The token",
    targets: { ip: "IP address", api: "API", webapp: "Web application" },
    rolloverTitle: "Unused tokens roll over.",

    inputs: {
      ip: "IP addresses",
      api: "APIs",
      webapp: "Web applications",
    },
    less: (what: string) => `Remove: ${what}`,
    more: (what: string) => `Add: ${what}`,
    usage: (test: string, month: string) =>
      `= ${test} tokens per test · ${month} per month`,
    fits: "Fits you",
    empty: "Enter your scope to see the matching plan.",

    month: "/ month",
    tokensMonth: (n: string) => `${n} tokens / month`,
    names: {
      pilote: "Pilot",
      starter: "Starter",
      pro: "Pro",
      entreprise: "Enterprise",
    },
    prices: { free: "Free", quote: "On quote" },
    volumes: {
      pilote: "90 days · 3 seats",
      entreprise: "Above 100 tokens per test",
    },
    features: {
      pilote: ["No commitment", "Volume set with you", "Full product access"],
      starter: [
        "Daily test up to 30 tokens",
        "E.g. 1 app · 5 APIs · 10 IPs",
        "Full product included",
      ],
      pro: [
        "Daily test up to 100 tokens",
        "E.g. 3 apps · 20 APIs · 25 IPs",
        "Full product included",
      ],
      entreprise: ["Multi-cluster", "Dedicated support", "MSP / MSSP resale"],
    },
    planned: "Prices planned for when subscriptions open, excluding tax.",
    baseTitle: "Included in every plan",
    base: [
      "Read-only Rust agent",
      "Automatic clone",
      "AI attacks",
      "Findings and fixes",
      "Aegis console",
    ],

    faqLabel: "Questions",
    faqTitle: "Before you",
    faqAccent: "choose.",
    faqs: [
      [
        "What is a token?",
        "The unit Aegis consumes. Testing a target once costs 1 token for an IP address, 3 for an API and 5 for a web application. The platform computes the cost before every test.",
      ],
      [
        "What happens to unused tokens?",
        "They roll over to the next month. You lose nothing if your infrastructure changes less than expected.",
      ],
      [
        "What if I run out of tokens?",
        "The platform checks your balance before every test and does not start a test you cannot cover. Top-up terms will be set when subscriptions open.",
      ],
      [
        "Are these prices final?",
        "They are the prices planned for when subscriptions open. Final terms, including tax, will be set at that point.",
      ],
      [
        "Can I subscribe now?",
        "Not yet. Aegis is in private beta: the only open offer is the free 90-day pilot, for 3 teams.",
      ],
    ],
  },
} satisfies Record<Locale, unknown>;

export type PricingCopy = (typeof pricingContent)[Locale];
