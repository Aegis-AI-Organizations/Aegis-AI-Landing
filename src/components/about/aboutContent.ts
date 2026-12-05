import type { Locale } from "../../i18n/Language";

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
      fr: "Pilotage, DevOps et infrastructure",
      en: "Project lead, DevOps and infrastructure",
    },
    link: "https://fr.linkedin.com/in/enzo-gaggiotti-867a0229a",
    photo: "/team/enzo-gaggiotti.jpg",
  },
  {
    name: "Antoine Béal",
    role: {
      fr: "Intelligence artificielle, backend et orchestration",
      en: "Artificial intelligence, backend and orchestration",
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
    role: {
      fr: "Intelligence artificielle et évaluation",
      en: "Artificial intelligence and evaluation",
    },
    bio: {
      fr: "Avec Antoine, les modèles, les prompts, les métriques et la qualité des résultats.",
      en: "With Antoine, the models, prompts, metrics and quality of results.",
    },
    link: "https://fr.linkedin.com/in/axel-deliaud-69858a2a1",
    photo: null,
  },
  {
    name: "Charly Palliere",
    role: {
      fr: "Sécurité offensive et pentest",
      en: "Offensive security and pentesting",
    },
    link: "https://fr.linkedin.com/in/charly-palliere-4b2b59297",
    photo: null,
  },
  {
    name: "Noé Merle",
    role: {
      fr: "Produit, UX et développement full-stack",
      en: "Product, UX and full-stack development",
    },
    link: "https://fr.linkedin.com/in/no%C3%A9-merle-506bb62a8",
    photo: null,
  },
];

type Column = { title: string; text: string };
type Ask = Column & { cta: string; href: string };

export const aboutContent: Record<
  Locale,
  {
    label: string;
    title: string;
    accent: string;
    intro: string;
    whyLabel: string;
    whyTitle: string;
    whyAccent: string;
    why: string[];
    teamLabel: string;
    teamTitle: string;
    teamAccent: string;
    teamSide: string;
    profile: string;
    statusLabel: string;
    statusTitle: string;
    statusAccent: string;
    statusSide: string;
    status: Column[];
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
    whyLabel: "Pourquoi Aegis",
    whyTitle: "Un audit par an.",
    whyAccent: "Des attaques tous les jours.",
    why: [
      "Un audit photographie votre infrastructure un jour par an. Les 364 autres, vous avancez sans filet.",
      "Aegis crée une copie de votre infrastructure. Des agents IA l'attaquent, jour et nuit. Vous recevez la faille et sa correction, déjà testée, sans aucun impact sur votre production.",
    ],
    teamLabel: "L'équipe",
    teamTitle: "Ceux qui",
    teamAccent: "construisent Aegis.",
    teamSide:
      "Cinq étudiants d'Epitech Lyon, de l'agent Rust aux agents d'attaque.",
    profile: "LinkedIn",
    statusLabel: "Aujourd'hui",
    statusTitle: "Où nous",
    statusAccent: "en sommes.",
    statusSide:
      "Un projet étudiant en bêta privée, avec un objectif\u00a0: devenir une entreprise.",
    status: [
      {
        title: "Projet EIP",
        text: "Construit dans le programme d'innovation d'Epitech Lyon, pour devenir une entreprise.",
      },
      {
        title: "Bêta privée",
        text: "Trois places de pilote gratuit, pendant 90 jours.",
      },
      {
        title: "Hébergé en France",
        text: "Notre serveur est au campus Epitech Lyon.",
      },
    ],
    askLabel: "Nous rejoindre",
    askTitle: "Ce que",
    askAccent: "nous cherchons.",
    askSide:
      "Vos retours façonnent le produit. Trois façons de construire Aegis avec nous.",
    asks: [
      {
        title: "Des pilotes",
        text: "Des équipes qui font tester leur infrastructure gratuitement pendant 90 jours.",
        cta: "Candidater au pilote",
        href: "/candidature/pilot",
      },
      {
        title: "Des partenaires",
        text: "Intégrateurs, MSP/MSSP, acteurs de la cybersécurité : parlons-en.",
        cta: "Nous écrire",
        href: "mailto:Partenariat Aegis AI",
      },
      {
        title: "Des testeurs",
        text: "45 minutes pour tester nos parcours et nous faire un retour direct.",
        cta: "Participer aux tests UX",
        href: "/candidature/ux",
      },
    ],
  },
  en: {
    label: "About",
    title: "Students,",
    accent: "a real product.",
    intro:
      "Aegis AI is a student project at Epitech Lyon, built within the EIP programme, with one goal: becoming a company.",
    whyLabel: "Why Aegis",
    whyTitle: "One audit a year.",
    whyAccent: "Attacks every day.",
    why: [
      "An audit takes a snapshot of your infrastructure one day a year. The other 364, you move without a safety net.",
      "Aegis creates a copy of your infrastructure. AI agents attack it, day and night. You get the finding and its fix, already tested, with no impact on your production.",
    ],
    teamLabel: "The team",
    teamTitle: "The people",
    teamAccent: "building Aegis.",
    teamSide:
      "Five Epitech Lyon students, from the Rust agent to the attack agents.",
    profile: "LinkedIn",
    statusLabel: "Today",
    statusTitle: "Where",
    statusAccent: "we are.",
    statusSide:
      "A student project in private beta, with one goal: becoming a company.",
    status: [
      {
        title: "EIP project",
        text: "Built within Epitech Lyon's innovation programme, to become a company.",
      },
      {
        title: "Private beta",
        text: "Three free pilot seats, for 90 days.",
      },
      {
        title: "Hosted in France",
        text: "Our server is on the Epitech Lyon campus.",
      },
    ],
    askLabel: "Join us",
    askTitle: "What",
    askAccent: "we are looking for.",
    askSide:
      "Your feedback shapes the product. Three ways to build Aegis with us.",
    asks: [
      {
        title: "Pilots",
        text: "Teams who get their infrastructure tested for free for 90 days.",
        cta: "Apply for the pilot",
        href: "/candidature/pilot",
      },
      {
        title: "Partners",
        text: "Integrators, MSPs/MSSPs, cybersecurity players: let's talk.",
        cta: "Write to us",
        href: "mailto:Aegis AI partnership",
      },
      {
        title: "Testers",
        text: "45 minutes to try our flows and give us direct feedback.",
        cta: "Join the UX tests",
        href: "/candidature/ux",
      },
    ],
  },
};
