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
    intro:
      "Voici les tarifs prévus à l'ouverture des souscriptions. Aujourd'hui, Aegis se découvre avec un pilote gratuit de 90 jours.",
    pilotCta: "Démarrer un pilote",
    seePlans: "Voir les offres",

    tokensLabel: "Le token",
    tokensTitle: "Un token,",
    tokensAccent: "une cible testée une fois.",
    tokensSide:
      "C'est la règle que la plateforme applique avant chaque test : vous savez toujours ce qu'un test va consommer.",
    targets: { ip: "Adresse IP", api: "API", webapp: "Application web" },
    tokenUnit: (n: number) => (n > 1 ? `${n} tokens` : `${n} token`),
    rolloverTitle: "Les tokens non utilisés sont reportés.",
    rolloverText:
      "Un mois calme ne vous fait rien perdre : le solde passe au mois suivant.",
    exampleTitle: "Exemple",
    exampleLine: "1 application web, 5 API et 10 adresses IP",
    exampleMath: "5 + 15 + 10 = 30 tokens par test",
    exampleMonth: "× 30 jours = 900 tokens par mois, soit l'offre Starter.",

    calcLabel: "Estimer",
    calcTitle: "Quelle offre",
    calcAccent: "pour votre périmètre ?",
    calcSide:
      "Indiquez ce que vous voulez faire tester chaque jour. Le calcul suit la règle des tokens.",
    inputs: {
      ip: "Adresses IP",
      api: "API",
      webapp: "Applications web",
    },
    each: (n: number) => (n > 1 ? `${n} tokens chacune` : `${n} token chacune`),
    less: (what: string) => `Retirer : ${what}`,
    more: (what: string) => `Ajouter : ${what}`,
    total: "Tokens par test",
    perTest: (n: string) => `${n} tokens par test`,
    perMonth: (n: string) => `${n} tokens par mois en test quotidien`,
    fits: "Offre adaptée",
    empty: "Indiquez votre périmètre pour voir l'offre adaptée.",
    beyond:
      "Au-delà de 100 tokens par test, nous construisons l'offre avec vous.",

    plansLabel: "Les offres",
    plansTitle: "Quatre offres,",
    plansAccent: "un même produit.",
    plansSide:
      "Toutes les offres donnent accès au produit complet. Seul le périmètre testé chaque jour change.",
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
    intro:
      "These are the prices planned for when subscriptions open. Today, Aegis starts with a free 90-day pilot.",
    pilotCta: "Start a pilot",
    seePlans: "See the plans",

    tokensLabel: "The token",
    tokensTitle: "One token,",
    tokensAccent: "one target tested once.",
    tokensSide:
      "This is the rule the platform applies before every test: you always know what a test will consume.",
    targets: { ip: "IP address", api: "API", webapp: "Web application" },
    tokenUnit: (n: number) => (n > 1 ? `${n} tokens` : `${n} token`),
    rolloverTitle: "Unused tokens roll over.",
    rolloverText:
      "A quiet month costs you nothing: the balance carries over to the next one.",
    exampleTitle: "Example",
    exampleLine: "1 web application, 5 APIs and 10 IP addresses",
    exampleMath: "5 + 15 + 10 = 30 tokens per test",
    exampleMonth: "× 30 days = 900 tokens per month: the Starter plan.",

    calcLabel: "Estimate",
    calcTitle: "Which plan",
    calcAccent: "for your scope?",
    calcSide:
      "Enter what you want tested every day. The estimate follows the token rule.",
    inputs: {
      ip: "IP addresses",
      api: "APIs",
      webapp: "Web applications",
    },
    each: (n: number) => (n > 1 ? `${n} tokens each` : `${n} token each`),
    less: (what: string) => `Remove: ${what}`,
    more: (what: string) => `Add: ${what}`,
    total: "Tokens per test",
    perTest: (n: string) => `${n} tokens per test`,
    perMonth: (n: string) => `${n} tokens per month with daily tests`,
    fits: "Matching plan",
    empty: "Enter your scope to see the matching plan.",
    beyond: "Above 100 tokens per test, we build the plan with you.",

    plansLabel: "Plans",
    plansTitle: "Four plans,",
    plansAccent: "one product.",
    plansSide:
      "Every plan gives access to the full product. Only the scope tested each day changes.",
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
