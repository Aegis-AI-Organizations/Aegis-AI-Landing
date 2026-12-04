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
export const plans: { id: PlanId; price: number | null }[] = [
  { id: "pilote", price: 0 },
  { id: "starter", price: 99 },
  { id: "pro", price: 249 },
  { id: "entreprise", price: null },
];

/** Offre payante adaptée au coût d'un test quotidien ; null si le périmètre est vide. */
export function recommend(perTest: number): Exclude<PlanId, "pilote"> | null {
  if (perTest <= 0) return null;
  if (perTest <= 30) return "starter";
  if (perTest <= 100) return "pro";
  return "entreprise";
}

export const pricingContent = {
  fr: {
    label: "Tarifs",
    title: "Simple.",
    accent: "Sans surprise.",
    intro:
      "Commencez gratuitement. Choisissez une offre quand vous êtes prêt\u00a0: votre infrastructure est testée chaque jour.",
    names: {
      pilote: "Pilote",
      starter: "Starter",
      pro: "Pro",
      entreprise: "Entreprise",
    },
    quote: "Sur devis",
    per: {
      pilote: "pendant 90 jours · 3 places",
      starter: "par mois, hors taxes",
      pro: "par mois, hors taxes",
      entreprise: "volume sur mesure",
    },
    descs: {
      pilote: "Découvrez Aegis sur votre propre infrastructure.",
      starter: "Une petite infrastructure, testée chaque jour.",
      pro: "Plusieurs applications et API, testées chaque jour.",
      entreprise: "Multi-cluster, interlocuteur dédié, revente MSP.",
    },
    features: {
      pilote: ["Sans engagement", "Sans carte bancaire", "Accès complet"],
      starter: [
        "900 tokens par mois",
        "Jusqu'à 30 tokens par test",
        "Accès complet",
      ],
      pro: [
        "3 000 tokens par mois",
        "Jusqu'à 100 tokens par test",
        "Accès complet",
      ],
      entreprise: [
        "Au-delà de 100 tokens",
        "Accompagnement dédié",
        "Accès complet",
      ],
    },
    pilotCta: "Démarrer un pilote",
    soon: "Ouverture prochaine",
    contact: "Nous contacter",
    quoteSubject: "Offre Entreprise Aegis AI",
    trust: [
      ["Sans engagement", "Arrêtez quand vous voulez."],
      ["Tokens reportés", "Un mois calme ne vous coûte rien."],
      ["Lecture seule", "L'agent ne modifie rien chez vous."],
      ["Hébergé en France", "Clone, attaques et rapports restent en France."],
    ] as [string, string][],

    simLabel: "Simulateur",
    simTitle: "Quelle offre",
    simAccent: "pour votre périmètre ?",
    simSide: "Indiquez ce que vous voulez faire tester chaque jour.",
    inputs: { ip: "Adresses IP", api: "API", webapp: "Applications web" },
    less: (what: string) => `Retirer : ${what}`,
    more: (what: string) => `Ajouter : ${what}`,
    fits: "Offre adaptée",
    month: "/ mois",
    usage: (test: string, month: string) =>
      `${test} tokens par test · ${month} par mois`,
    empty: "Indiquez votre périmètre pour voir l'offre adaptée.",
    simPilot: "Commencez par le pilote gratuit",
    limits: { starter: "≤ 30", pro: "≤ 100", entreprise: "> 100" },
    compareLabel: "Comparer",
    compareTitle: "Tout ce qui est inclus,",
    compareAccent: "offre par offre.",
    compareSide:
      "Le produit est le même partout. Seuls le volume et l'accompagnement changent.",
    compareCaption: "Comparer les offres",
    yes: "Inclus",
    no: "Non inclus",
    compare: [
      {
        group: "Volume",
        rows: [
          ["Prix", ["0 €", "99 € / mois", "249 € / mois", "Sur devis"]],
          ["Durée", ["90 jours", "Mensuel", "Mensuel", "Sur mesure"]],
          [
            "Tokens par mois",
            ["Définis avec vous", "900", "3 000", "Sur mesure"],
          ],
          [
            "Périmètre testé chaque jour",
            [
              "Défini avec vous",
              "Jusqu'à 30 tokens",
              "Jusqu'à 100 tokens",
              "Au-delà de 100 tokens",
            ],
          ],
          ["Tokens non utilisés reportés", [true, true, true, true]],
        ],
      },
      {
        group: "Produit",
        rows: [
          ["Agent Rust en lecture seule", [true, true, true, true]],
          ["Clone isolé automatique", [true, true, true, true]],
          ["Attaques IA quotidiennes", [true, true, true, true]],
          ["Preuve et correctif de chaque faille", [true, true, true, true]],
          ["Console et rapports Aegis", [true, true, true, true]],
          ["Hébergé en France", [true, true, true, true]],
        ],
      },
      {
        group: "Accompagnement",
        rows: [
          ["Multi-cluster", [false, false, false, true]],
          ["Accompagnement dédié", [false, false, false, true]],
          ["Revente MSP / MSSP", [false, false, false, true]],
        ],
      },
    ] as { group: string; rows: [string, (string | boolean)[]][] }[],
    faqLabel: "Questions",
    faqTitle: "Avant de",
    faqAccent: "choisir.",
    faqs: [
      // Règle des tokens : à garder synchronisée avec Aegis-AI-Brain (billing.py, PRICING_MATRIX).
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
        "Ce sont les tarifs prévus à l'ouverture des souscriptions, hors taxes. Les conditions définitives seront précisées à ce moment-là.",
      ],
      [
        "Puis-je déjà souscrire ?",
        "Pas encore. Aegis est en bêta privée : la seule offre ouverte est le pilote gratuit de 90 jours, pour 3 équipes.",
      ],
    ],
  },
  en: {
    label: "Pricing",
    title: "Simple.",
    accent: "No surprises.",
    intro:
      "Start for free. Pick a plan when you are ready: your infrastructure is tested every day.",
    names: {
      pilote: "Pilot",
      starter: "Starter",
      pro: "Pro",
      entreprise: "Enterprise",
    },
    quote: "On quote",
    per: {
      pilote: "for 90 days · 3 seats",
      starter: "per month, excl. tax",
      pro: "per month, excl. tax",
      entreprise: "tailored volume",
    },
    descs: {
      pilote: "Try Aegis on your own infrastructure.",
      starter: "A small infrastructure, tested every day.",
      pro: "Several applications and APIs, tested every day.",
      entreprise: "Multi-cluster, a dedicated contact, MSP resale.",
    },
    features: {
      pilote: ["No commitment", "No credit card", "Full access"],
      starter: [
        "900 tokens per month",
        "Up to 30 tokens per test",
        "Full access",
      ],
      pro: [
        "3,000 tokens per month",
        "Up to 100 tokens per test",
        "Full access",
      ],
      entreprise: ["Above 100 tokens", "Dedicated support", "Full access"],
    },
    pilotCta: "Start a pilot",
    soon: "Opening soon",
    contact: "Contact us",
    quoteSubject: "Aegis AI Enterprise plan",
    trust: [
      ["No commitment", "Stop whenever you want."],
      ["Tokens roll over", "A quiet month costs you nothing."],
      ["Read-only", "The agent changes nothing on your side."],
      ["Hosted in France", "Clone, attacks and reports stay in France."],
    ] as [string, string][],

    simLabel: "Simulator",
    simTitle: "Which plan",
    simAccent: "for your scope?",
    simSide: "Enter what you want tested every day.",
    inputs: { ip: "IP addresses", api: "APIs", webapp: "Web applications" },
    less: (what: string) => `Remove: ${what}`,
    more: (what: string) => `Add: ${what}`,
    fits: "Matching plan",
    month: "/ month",
    usage: (test: string, month: string) =>
      `${test} tokens per test · ${month} per month`,
    empty: "Enter your scope to see the matching plan.",
    simPilot: "Start with the free pilot",
    limits: { starter: "≤ 30", pro: "≤ 100", entreprise: "> 100" },
    compareLabel: "Compare",
    compareTitle: "Everything included,",
    compareAccent: "plan by plan.",
    compareSide:
      "The product is the same everywhere. Only volume and support change.",
    compareCaption: "Compare the plans",
    yes: "Included",
    no: "Not included",
    compare: [
      {
        group: "Volume",
        rows: [
          ["Price", ["€0", "€99 / month", "€249 / month", "On quote"]],
          ["Duration", ["90 days", "Monthly", "Monthly", "Tailored"]],
          ["Tokens per month", ["Set with you", "900", "3,000", "Tailored"]],
          [
            "Scope tested every day",
            [
              "Set with you",
              "Up to 30 tokens",
              "Up to 100 tokens",
              "Above 100 tokens",
            ],
          ],
          ["Unused tokens roll over", [true, true, true, true]],
        ],
      },
      {
        group: "Product",
        rows: [
          ["Read-only Rust agent", [true, true, true, true]],
          ["Automatic isolated clone", [true, true, true, true]],
          ["Daily AI attacks", [true, true, true, true]],
          ["Proof and fix for every finding", [true, true, true, true]],
          ["Aegis console and reports", [true, true, true, true]],
          ["Hosted in France", [true, true, true, true]],
        ],
      },
      {
        group: "Support",
        rows: [
          ["Multi-cluster", [false, false, false, true]],
          ["Dedicated support", [false, false, false, true]],
          ["MSP / MSSP resale", [false, false, false, true]],
        ],
      },
    ] as { group: string; rows: [string, (string | boolean)[]][] }[],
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
        "They are the prices planned for when subscriptions open, excluding tax. Final terms will be set at that point.",
      ],
      [
        "Can I subscribe now?",
        "Not yet. Aegis is in private beta: the only open offer is the free 90-day pilot, for 3 teams.",
      ],
    ],
  },
} satisfies Record<Locale, unknown>;
