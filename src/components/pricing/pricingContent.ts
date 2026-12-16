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

export type PlanId = "pilote" | "starter" | "pro" | "business";

/** Source unique des montants : la slide « Modèle commercial » validée. */
export const plans: { id: PlanId; price: number; from?: boolean }[] = [
  { id: "pilote", price: 0 },
  { id: "starter", price: 99 },
  { id: "pro", price: 249 },
  { id: "business", price: 699, from: true },
];

/** Offre payante adaptée au coût d'un test quotidien ; null si le périmètre est vide. */
export function recommend(perTest: number): Exclude<PlanId, "pilote"> | null {
  if (perTest <= 0) return null;
  if (perTest <= 30) return "starter";
  if (perTest <= 100) return "pro";
  return "business";
}

export const pricingContent = {
  fr: {
    label: "Tarifs",
    title: "Simple.",
    accent: "Sans surprise.",
    intro:
      "Commencez par un pilote gratuit. Les offres ouvrent bientôt\u00a0: votre infrastructure sera testée chaque jour.",
    free: "Gratuit",
    names: {
      pilote: "Pilote",
      starter: "Starter",
      pro: "Pro",
      business: "Business",
    },
    from: "dès",
    per: {
      pilote: "pendant 90 jours · 3 places",
      starter: "par mois, hors taxes",
      pro: "par mois, hors taxes",
      business: "par mois minimum, hors taxes",
    },
    descs: {
      pilote: "Découvrez Aegis sur votre propre infrastructure.",
      starter: "Une petite infrastructure, testée chaque jour.",
      pro: "Plusieurs environnements et une équipe, testés chaque jour.",
      business: "Une grande infrastructure, multi\u2011cluster ou revendue.",
    },
    features: {
      pilote: [
        "Accompagné par l'équipe Aegis",
        "Sans carte bancaire",
        "Accès complet",
      ],
      starter: [
        "900 tokens par mois",
        "Test quotidien ≤ 30 tokens",
        "1 environnement",
        "3 utilisateurs",
        "Support e-mail",
      ],
      pro: [
        "3 000 tokens par mois",
        "Test quotidien ≤ 100 tokens",
        "3 environnements",
        "10 utilisateurs",
        "Support prioritaire",
      ],
      business: [
        "Dès 9 000 tokens par mois",
        "Test quotidien > 100 tokens",
        "Environnements illimités",
        "Utilisateurs illimités",
        "Accompagnement dédié",
      ],
    },
    pilotCta: "Démarrer un pilote",
    soon: "Être prévenu à l'ouverture",
    soonSubject: "Ouverture des offres Aegis AI",
    contact: "Nous contacter",
    quoteSubject: "Offre Business Aegis AI",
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
    perTest: "Un test",
    tokens: (n: string) => `${n} tokens`,
    usage: (month: string) => `${month} tokens par mois, en test quotidien`,
    empty: "Indiquez votre périmètre pour voir l'offre adaptée.",
    simPilot: "Aujourd'hui\u00a0: commencez par le pilote gratuit",
    atOpening: "à l'ouverture des souscriptions",
    limits: { starter: "≤ 30", pro: "≤ 100", business: "> 100" },
    compareLabel: "Comparer",
    compareTitle: "Tout ce qui est inclus,",
    compareAccent: "offre par offre.",
    compareSide:
      "Le produit est le même partout. Le volume, les environnements, l'équipe et le support changent.",
    compareCaption: "Comparer les offres",
    yes: "Inclus",
    no: "Non inclus",
    na: "Non applicable",
    compare: [
      ["Durée", ["90 jours", "Mensuel", "Mensuel", "Mensuel"]],
      ["Tokens par mois", ["Sur mesure", "900", "3 000", "Dès 9 000"]],
      [
        "Périmètre testé chaque jour",
        ["—", "≤ 30 tokens", "≤ 100 tokens", "> 100 tokens"],
      ],
      ["Environnements", ["—", "1", "3", "Illimités"]],
      ["Utilisateurs", ["—", "3", "10", "Illimités"]],
      ["Support", ["Équipe Aegis", "E-mail", "Prioritaire", "Dédié"]],
      ["Produit complet", [true, true, true, true]],
      ["Multi-cluster", [false, false, false, true]],
      ["Revente MSP / MSSP", [false, false, false, true]],
    ] as [string, (string | boolean)[]][],
    productNote:
      "Produit complet : agent Rust en lecture seule, clone isolé, attaques IA quotidiennes, preuve et correctif proposé pour chaque faille, console et rapports.",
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
      [
        "Qui est derrière Aegis\u00a0?",
        "Une équipe d'étudiants d'Epitech Lyon qui construit Aegis pour en faire une entreprise. C'est pour ça que nous cherchons nos premiers pilotes\u00a0: vous testez gratuitement, et vos retours façonnent le produit.",
      ],
    ],
  },
  en: {
    label: "Pricing",
    title: "Simple.",
    accent: "No surprises.",
    intro:
      "Start with a free pilot. Plans open soon: your infrastructure will be tested every day.",
    free: "Free",
    names: {
      pilote: "Pilot",
      starter: "Starter",
      pro: "Pro",
      business: "Business",
    },
    from: "from",
    per: {
      pilote: "for 90 days · 3 seats",
      starter: "per month, excl. tax",
      pro: "per month, excl. tax",
      business: "per month minimum, excl. tax",
    },
    descs: {
      pilote: "Try Aegis on your own infrastructure.",
      starter: "A small infrastructure, tested every day.",
      pro: "Several environments and a team, tested every day.",
      business: "A large infrastructure, multi\u2011cluster or resold.",
    },
    features: {
      pilote: ["Guided by the Aegis team", "No credit card", "Full access"],
      starter: [
        "900 tokens per month",
        "Daily test ≤ 30 tokens",
        "1 environment",
        "3 users",
        "Email support",
      ],
      pro: [
        "3,000 tokens per month",
        "Daily test ≤ 100 tokens",
        "3 environments",
        "10 users",
        "Priority support",
      ],
      business: [
        "From 9,000 tokens per month",
        "Daily test > 100 tokens",
        "Unlimited environments",
        "Unlimited users",
        "Dedicated support",
      ],
    },
    pilotCta: "Start a pilot",
    soon: "Get notified at launch",
    soonSubject: "Aegis AI plans launch",
    contact: "Contact us",
    quoteSubject: "Aegis AI Business plan",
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
    perTest: "One test",
    tokens: (n: string) => `${n} tokens`,
    usage: (month: string) => `${month} tokens per month, tested daily`,
    empty: "Enter your scope to see the matching plan.",
    simPilot: "Today: start with the free pilot",
    atOpening: "when subscriptions open",
    limits: { starter: "≤ 30", pro: "≤ 100", business: "> 100" },
    compareLabel: "Compare",
    compareTitle: "Everything included,",
    compareAccent: "plan by plan.",
    compareSide:
      "The product is the same everywhere. Volume, environments, team and support change.",
    compareCaption: "Compare the plans",
    yes: "Included",
    no: "Not included",
    na: "Not applicable",
    compare: [
      ["Duration", ["90 days", "Monthly", "Monthly", "Monthly"]],
      ["Tokens per month", ["Tailored", "900", "3,000", "From 9,000"]],
      [
        "Scope tested every day",
        ["—", "≤ 30 tokens", "≤ 100 tokens", "> 100 tokens"],
      ],
      ["Environments", ["—", "1", "3", "Unlimited"]],
      ["Users", ["—", "3", "10", "Unlimited"]],
      ["Support", ["Aegis team", "Email", "Priority", "Dedicated"]],
      ["Full product", [true, true, true, true]],
      ["Multi-cluster", [false, false, false, true]],
      ["MSP / MSSP resale", [false, false, false, true]],
    ] as [string, (string | boolean)[]][],
    productNote:
      "Full product: read-only Rust agent, isolated clone, daily AI attacks, proof and a proposed fix for every finding, console and reports.",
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
      [
        "Who is behind Aegis?",
        "A team of Epitech Lyon students building Aegis to turn it into a company. That is why we are looking for our first pilots: you test for free, and your feedback shapes the product.",
      ],
    ],
  },
} satisfies Record<Locale, unknown>;
