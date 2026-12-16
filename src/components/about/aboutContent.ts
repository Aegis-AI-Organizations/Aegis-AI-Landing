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
    photo: "/team/antoine-beal.jpg",
  },
  {
    name: "Axel Deliaud",
    role: { fr: "IA et évaluation", en: "AI and evaluation" },
    bio: {
      fr: "Avec Antoine, les prompts, les métriques et la qualité des résultats.",
      en: "With Antoine, the prompts, metrics and quality of the results.",
    },
    link: "https://fr.linkedin.com/in/axel-deliaud-69858a2a1",
    photo: "/team/axel-deliaud.jpg",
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
    photo: "/team/charly-palliere.jpg",
  },
  {
    name: "Noé Merle",
    role: { fr: "Produit, UX, full-stack", en: "Product, UX, full-stack" },
    bio: {
      fr: "La console Aegis\u00a0: navigation, utilisateurs et réglages d'entreprise.",
      en: "The Aegis console: navigation, users and company settings.",
    },
    link: "https://fr.linkedin.com/in/no%C3%A9-merle-506bb62a8",
    photo: "/team/noe-merle.jpg",
  },
];

type Link = { label: string; href: string };

export const aboutContent: Record<
  Locale,
  {
    label: string;
    title: string;
    accent: string;
    intro: string;
    demo: string;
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
    youLinks: Link[];
    statusLabel: string;
    statusTitle: string;
    statusAccent: string;
    statusSide: string;
    figures: { n: string; unit: string; text: string }[];
    roadmap: { state: "done" | "now" | "next"; label: string; text: string }[];
  }
> = {
  fr: {
    label: "À propos",
    title: "Rendre l'attaque continue",
    accent: "accessible à tous.",
    intro:
      "Aegis AI est un projet étudiant d'Epitech Lyon, mené dans le cadre du programme EIP, avec un objectif : devenir une entreprise.",
    demo: "Voir la console en démonstration",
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
        title: "NIS2 élargit le périmètre",
        text: "La directive européenne étend les obligations de cybersécurité à des milliers d'entreprises dès 50 salariés.",
        src: "Directive (UE) 2022/2555",
      },
    ],
    teamLabel: "L'équipe",
    teamTitle: "Ceux qui",
    teamAccent: "construisent Aegis.",
    teamSide:
      "Cinq étudiants d'Epitech Lyon, de l'agent Rust aux agents d'attaque.",
    profile: "LinkedIn",
    youTitle: "Et vous\u00a0?",
    youText: "Construisez Aegis avec nous.",
    youLinks: [
      { label: "Partenariat", href: "mailto:Partenariat Aegis AI" },
      { label: "Tests UX", href: "/candidature/ux" },
      { label: "Bêta", href: "/candidature/beta" },
    ],
    statusLabel: "Aujourd'hui",
    statusTitle: "Où nous",
    statusAccent: "en sommes.",
    statusSide: "Un produit qui tourne déjà, construit depuis février 2026.",
    figures: [
      { n: MONTHS, unit: "mois", text: "De développement continu." },
      {
        n: "0",
        unit: "écriture",
        text: "Chez vous\u00a0: l'agent est en lecture seule.",
      },
      {
        n: "1",
        unit: "jour",
        text: "Pour vos premières failles, dès le pilote.",
      },
    ],
    roadmap: [
      {
        state: "done",
        label: "Fait",
        text: "L'agent Rust, le clone isolé, les attaques IA et les rapports PDF.",
      },
      {
        state: "now",
        label: "En cours",
        text: "Les correctifs proposés en pull request, et la bêta privée avec nos premiers pilotes.",
      },
      {
        state: "next",
        label: "Ensuite",
        text: "La création de la société et l'ouverture des souscriptions.",
      },
    ],
  },
  en: {
    label: "About",
    title: "Continuous attacks,",
    accent: "for every team.",
    intro:
      "Aegis AI is a student project at Epitech Lyon, built within the EIP programme, with one goal: becoming a company.",
    demo: "See the console in demo mode",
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
        title: "NIS2 widens the net",
        text: "The European directive extends cybersecurity obligations to thousands of companies with 50+ employees.",
        src: "Directive (EU) 2022/2555",
      },
    ],
    teamLabel: "The team",
    teamTitle: "The people",
    teamAccent: "building Aegis.",
    teamSide:
      "Five Epitech Lyon students, from the Rust agent to the attack agents.",
    profile: "LinkedIn",
    youTitle: "And you?",
    youText: "Build Aegis with us.",
    youLinks: [
      { label: "Partnership", href: "mailto:Aegis AI partnership" },
      { label: "UX tests", href: "/candidature/ux" },
      { label: "Beta", href: "/candidature/beta" },
    ],
    statusLabel: "Today",
    statusTitle: "Where",
    statusAccent: "we are.",
    statusSide: "A product that already runs, built since February 2026.",
    figures: [
      { n: MONTHS, unit: "months", text: "Of continuous development." },
      {
        n: "0",
        unit: "writes",
        text: "On your side: the agent is read-only.",
      },
      {
        n: "1",
        unit: "day",
        text: "To your first findings, from the pilot.",
      },
    ],
    roadmap: [
      {
        state: "done",
        label: "Done",
        text: "The Rust agent, the isolated clone, AI attacks and PDF reports.",
      },
      {
        state: "now",
        label: "In progress",
        text: "Proposed fixes as pull requests, and the private beta with our first pilots.",
      },
      {
        state: "next",
        label: "Next",
        text: "Incorporating the company and opening subscriptions.",
      },
    ],
  },
};
