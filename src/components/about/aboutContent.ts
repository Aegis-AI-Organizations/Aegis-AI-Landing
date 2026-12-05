import type { Locale } from "../../i18n/Language";

/** Premier commit du projet : point de départ du compteur de mois. */
export const PROJECT_START = new Date("2026-02-17T00:00:00Z");

/** Mois écoulés depuis le début du projet, arrondis au plus proche (au moins 1). */
export function monthsSince(start: Date, now: Date) {
  const days = (now.getTime() - start.getTime()) / 86_400_000;
  return Math.max(1, Math.round(days / 30.44));
}

/** Valeur remplacée à l'affichage par le nombre de mois depuis PROJECT_START. */
export const MONTHS = "{months}";

/**
 * Membres de l'équipe, dans l'ordre d'affichage. `photo` : chemin sous /public
 * (ex. "/team/enzo.jpg") ; à `null`, les initiales s'affichent à la place.
 */
export const TEAM: {
  name: string;
  role: Record<Locale, string>;
  bio?: Record<Locale, string>;
  link: string;
  photo: string | null;
}[] = [
  {
    name: "Enzo Gaggiotti",
    role: {
      fr: "Pilotage, DevOps, infrastructure",
      en: "Lead, DevOps, infrastructure",
    },
    bio: {
      fr: "Fait tourner la plateforme\u00a0: cluster Kubernetes, déploiements, serveur du campus.",
      en: "Keeps the platform running: Kubernetes cluster, deployments, campus server.",
    },
    link: "https://fr.linkedin.com/in/enzo-gaggiotti-867a0229a",
    photo: "/team/enzo-gaggiotti.jpg",
  },
  {
    name: "Antoine Béal",
    role: {
      fr: "IA, backend, orchestration",
      en: "AI, backend, orchestration",
    },
    bio: {
      fr: "Avec Axel, les modèles et leur intégration dans les workflows Aegis.",
      en: "With Axel, the models and their integration into Aegis workflows.",
    },
    link: "https://www.linkedin.com/in/antoine-b%C3%A9al-7b1565296",
    photo: null,
  },
  {
    name: "Axel Deliaud",
    role: { fr: "IA et évaluation", en: "AI and evaluation" },
    bio: {
      fr: "Avec Antoine, les prompts, les métriques et la qualité des résultats.",
      en: "With Antoine, the prompts, metrics and quality of the results.",
    },
    link: "https://fr.linkedin.com/in/axel-deliaud-69858a2a1",
    photo: null,
  },
  {
    name: "Charly Palliere",
    role: {
      fr: "Sécurité offensive, pentest",
      en: "Offensive security, pentest",
    },
    bio: {
      fr: "Les outils d'attaque\u00a0: reconnaissance, injections SQL et de commandes.",
      en: "The attack tooling: reconnaissance, SQL and command injection.",
    },
    link: "https://fr.linkedin.com/in/charly-palliere-4b2b59297",
    photo: null,
  },
  {
    name: "Noé Merle",
    role: { fr: "Produit, UX, full-stack", en: "Product, UX, full-stack" },
    bio: {
      fr: "La console Aegis\u00a0: navigation, utilisateurs et réglages d'entreprise.",
      en: "The Aegis console: navigation, users and company settings.",
    },
    link: "https://fr.linkedin.com/in/no%C3%A9-merle-506bb62a8",
    photo: null,
  },
];

type Ask = {
  tag: string;
  title: string;
  points: string[];
  cta: string;
  href: string;
};

export const aboutContent: Record<
  Locale,
  {
    label: string;
    title: string;
    accent: string;
    intro: string;
    originLabel: string;
    originTitle: string;
    originAccent: string;
    originSide: string;
    origin: { title: string; text: string; src?: string }[];
    teamLabel: string;
    teamTitle: string;
    teamAccent: string;
    teamSide: string;
    profile: string;
    youTitle: string;
    youText: string;
    youCta: string;
    statusLabel: string;
    statusTitle: string;
    statusAccent: string;
    statusSide: string;
    figures: { n: string; unit: string; text: string }[];
    roadmap: { state: "done" | "now" | "next"; label: string; text: string }[];
    askLabel: string;
    askTitle: string;
    askAccent: string;
    askSide: string;
    asks: Ask[];
  }
> = {
  fr: {
    label: "À propos",
    title: "Des étudiants,",
    accent: "un vrai produit.",
    intro:
      "Aegis AI est un projet étudiant d'Epitech Lyon, mené dans le cadre du programme EIP, avec un objectif : devenir une entreprise.",
    originLabel: "L'origine",
    originTitle: "D'où vient",
    originAccent: "l'idée.",
    originSide:
      "Donner aux équipes sans service sécurité la même arme que les attaquants\u00a0: une IA qui attaque, mais une copie de leur infrastructure.",
    origin: [
      {
        title: "L'IA arrive partout",
        text: "Y compris chez les attaquants\u00a0: hameçonnage, reconnaissance, code malveillant.",
        src: "ANSSI, CERTFR-2026-CTI-001",
      },
      {
        title: "Un combat inégal",
        text: "L'attaquant n'a besoin de réussir qu'une fois. Le défenseur, lui, doit avoir bon à chaque fois.",
      },
      {
        title: "Les PME exposées",
        text: "Peu de moyens pour la sécurité, et 48\u00a0% des victimes de rançongiciels en 2025, contre 37\u00a0% en 2024.",
        src: "ANSSI, Panorama 2025",
      },
      {
        title: "NIS2 arrive",
        text: "En cours de transposition, la directive va imposer des mesures de cybersécurité à des milliers d'entreprises dès 50 salariés.",
        src: "Projet de loi Résilience, 2026",
      },
    ],
    teamLabel: "L'équipe",
    teamTitle: "Ceux qui",
    teamAccent: "construisent Aegis.",
    teamSide:
      "Cinq étudiants d'Epitech Lyon, de l'agent Rust aux agents d'attaque.",
    profile: "LinkedIn",
    youTitle: "Et vous\u00a0?",
    youText:
      "Pilotes, partenaires, testeurs\u00a0: construisez Aegis avec nous.",
    youCta: "Nous rejoindre",
    statusLabel: "Aujourd'hui",
    statusTitle: "Où nous",
    statusAccent: "en sommes.",
    statusSide: "Un produit qui tourne déjà, construit depuis février 2026.",
    figures: [
      { n: MONTHS, unit: "mois", text: "De développement continu." },
      { n: "14", unit: "dépôts", text: "Agent, cerveau, workers, console." },
      {
        n: "2\u00a0600+",
        unit: "commits",
        text: "À cinq, sur tous les dépôts.",
      },
    ],
    roadmap: [
      {
        state: "done",
        label: "Fait",
        text: "L'agent Rust, le clone isolé, les attaques IA, les correctifs et les rapports PDF.",
      },
      {
        state: "now",
        label: "En cours",
        text: "La bêta privée\u00a0: trois places de pilote gratuit, pendant 90 jours.",
      },
      {
        state: "next",
        label: "Ensuite",
        text: "La création de la société et l'ouverture des souscriptions.",
      },
    ],
    askLabel: "Nous rejoindre",
    askTitle: "Construisons",
    askAccent: "Aegis ensemble.",
    askSide:
      "Des équipes prêtes à essayer, critiquer et nous aider à faire mieux.",
    asks: [
      {
        tag: "3 places · 90 jours",
        title: "Des pilotes",
        points: [
          "Vos failles dès le 1er jour",
          "Gratuit, sans engagement",
          "En échange\u00a0: vos retours",
        ],
        cta: "Candidater au pilote",
        href: "/candidature/pilot",
      },
      {
        tag: "Intégrateurs · MSP/MSSP",
        title: "Des partenaires",
        points: [
          "Proposer Aegis à vos clients",
          "Une offre revente dédiée",
          "Construire l'offre avec nous",
        ],
        cta: "Nous écrire",
        href: "mailto:Partenariat Aegis AI",
      },
      {
        tag: "45 min · 5 par session",
        title: "Des testeurs",
        points: ["La console en avant-première", "Un retour direct à l'équipe"],
        cta: "Participer aux tests UX",
        href: "/candidature/ux",
      },
      {
        tag: "Bientôt",
        title: "La bêta",
        points: ["Un accès dès son ouverture", "Adapté à votre contexte"],
        cta: "Être prévenu",
        href: "/candidature/beta",
      },
    ],
  },
  en: {
    label: "About",
    title: "Students,",
    accent: "a real product.",
    intro:
      "Aegis AI is a student project at Epitech Lyon, built within the EIP programme, with one goal: becoming a company.",
    originLabel: "The origin",
    originTitle: "Where the idea",
    originAccent: "came from.",
    originSide:
      "Give teams without a security department the same weapon attackers have: an AI that attacks, but a copy of their infrastructure.",
    origin: [
      {
        title: "AI is everywhere",
        text: "Including among attackers: phishing, reconnaissance, malicious code.",
        src: "ANSSI, CERTFR-2026-CTI-001",
      },
      {
        title: "An unfair fight",
        text: "An attacker only needs to succeed once. A defender has to get it right every time.",
      },
      {
        title: "SMEs exposed",
        text: "Little to spend on security, and 48% of ransomware victims in 2025, up from 37% in 2024.",
        src: "ANSSI, Threat Overview 2025",
      },
      {
        title: "NIS2 is coming",
        text: "Being transposed into French law, the directive will require security measures from thousands of companies with 50+ employees.",
        src: "French Resilience bill, 2026",
      },
    ],
    teamLabel: "The team",
    teamTitle: "The people",
    teamAccent: "building Aegis.",
    teamSide:
      "Five Epitech Lyon students, from the Rust agent to the attack agents.",
    profile: "LinkedIn",
    youTitle: "And you?",
    youText: "Pilots, partners, testers: build Aegis with us.",
    youCta: "Join us",
    statusLabel: "Today",
    statusTitle: "Where",
    statusAccent: "we are.",
    statusSide: "A product that already runs, built since February 2026.",
    figures: [
      { n: MONTHS, unit: "months", text: "Of continuous development." },
      {
        n: "14",
        unit: "repositories",
        text: "Agent, brain, workers, console.",
      },
      {
        n: "2,600+",
        unit: "commits",
        text: "By five people, across every repository.",
      },
    ],
    roadmap: [
      {
        state: "done",
        label: "Done",
        text: "The Rust agent, the isolated clone, AI attacks, fixes and PDF reports.",
      },
      {
        state: "now",
        label: "In progress",
        text: "The private beta: three free pilot seats, for 90 days.",
      },
      {
        state: "next",
        label: "Next",
        text: "Incorporating the company and opening subscriptions.",
      },
    ],
    askLabel: "Join us",
    askTitle: "Let's build",
    askAccent: "Aegis together.",
    askSide: "Teams ready to try, challenge and help us do better.",
    asks: [
      {
        tag: "3 seats · 90 days",
        title: "Pilots",
        points: [
          "Findings from day one",
          "Free, no commitment",
          "In return: your feedback",
        ],
        cta: "Apply for the pilot",
        href: "/candidature/pilot",
      },
      {
        tag: "Integrators · MSP/MSSP",
        title: "Partners",
        points: [
          "Offer Aegis to your clients",
          "A dedicated resale offer",
          "Shape the offer with us",
        ],
        cta: "Write to us",
        href: "mailto:Aegis AI partnership",
      },
      {
        tag: "45 min · 5 per session",
        title: "Testers",
        points: ["Early console access", "Direct feedback to the team"],
        cta: "Join the UX tests",
        href: "/candidature/ux",
      },
      {
        tag: "Soon",
        title: "The beta",
        points: ["Access as soon as it opens", "Fitted to your context"],
        cta: "Get notified",
        href: "/candidature/beta",
      },
    ],
  },
};
