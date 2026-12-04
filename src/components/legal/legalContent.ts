import type { Locale } from "../../i18n/Language";
import { CONTACT_EMAIL } from "../site/Chrome";

/**
 * Informations d'identification exigées par la loi (LCEN, art. 6 ; RGPD, art. 13).
 * Aegis AI est un projet étudiant, sans société immatriculée : l'éditeur est l'équipe
 * projet. Une valeur `null` s'affiche comme un emplacement « à compléter » : ne jamais
 * inventer ces informations. À la création de la société, ajouter raison sociale,
 * forme juridique, SIREN et siège.
 */
export const LEGAL_INFO: Record<
  "director" | "hostName" | "hostAddress",
  string | null
> = {
  director: "Enzo Gaggiotti",
  hostName: "Enzo Gaggiotti",
  hostAddress: "2 rue du Professeur Charles Appleton, 69007 Lyon",
};

export type LegalKey = keyof typeof LEGAL_INFO;

export const LAST_UPDATE = { fr: "4 décembre 2026", en: "4 December 2026" };

/** Un paragraphe, ou une liste à tirets. `{clé}` insère une valeur de LEGAL_INFO. */
export type Block = string | { list: string[] };
export type LegalSection = { title: string; blocks: Block[] };
export type LegalPage = {
  label: string;
  title: string;
  accent: string;
  intro: string;
  sections: LegalSection[];
};

const mail = CONTACT_EMAIL;

export const legalContent: Record<
  Locale,
  {
    updated: string;
    todo: string;
    keys: Record<LegalKey, string>;
    notice: LegalPage;
    privacy: LegalPage;
  }
> = {
  fr: {
    updated: "Dernière mise à jour",
    todo: "À compléter",
    keys: {
      director: "prénom et nom du directeur de la publication",
      hostName: "nom de l'hébergeur",
      hostAddress: "adresse de l'hébergeur",
    },
    notice: {
      label: "Mentions légales",
      title: "Mentions",
      accent: "légales.",
      intro:
        "Qui édite ce site, qui l'héberge et comment nous joindre, conformément à la loi pour la confiance dans l'économie numérique.",
      sections: [
        {
          title: "Éditeur",
          blocks: [
            "Le site aegis-ai.fr est édité par l'équipe du projet Aegis AI, un projet étudiant mené dans le cadre du programme EIP d'Epitech Lyon.",
            "Aegis AI n'est pas encore une société : aucun abonnement ne peut être souscrit ni facturé avant sa création. Ces mentions seront complétées à ce moment-là.",
            `Contact : ${mail}.`,
          ],
        },
        {
          title: "Directeur de la publication",
          blocks: ["{director}."],
        },
        {
          title: "Hébergement",
          blocks: [
            `Le site est auto-hébergé en France par {hostName}, sur un serveur situé au campus Epitech Lyon, {hostAddress}. Contact : ${mail}.`,
          ],
        },
        {
          title: "Propriété intellectuelle",
          blocks: [
            "Les textes, visuels, logos et éléments graphiques de ce site appartiennent à l'éditeur, sauf mention contraire. Toute reproduction sans autorisation écrite est interdite.",
            "Les noms et marques de tiers cités (Kubernetes, Rust…) appartiennent à leurs propriétaires respectifs.",
          ],
        },
        {
          title: "Contenu du site",
          blocks: [
            "Les tarifs présentés sont ceux prévus à l'ouverture des souscriptions ; ils peuvent évoluer d'ici là. Les démonstrations affichées sur le site utilisent des données fictives : aucun test n'est lancé depuis ces pages.",
          ],
        },
        {
          title: "Données personnelles",
          blocks: [
            "Le traitement des informations envoyées par les formulaires est décrit dans la politique de confidentialité.",
          ],
        },
      ],
    },
    privacy: {
      label: "Confidentialité",
      title: "Vos données,",
      accent: "simplement.",
      intro:
        "Ce que ce site collecte, pourquoi, combien de temps et comment exercer vos droits. Cette politique couvre le site aegis-ai.fr, pas la plateforme Aegis.",
      sections: [
        {
          title: "Responsable du traitement",
          blocks: [
            `L'équipe du projet étudiant Aegis AI (Epitech Lyon), représentée par {director}. Pour toute question sur vos données : ${mail}.`,
          ],
        },
        {
          title: "Ce que nous collectons",
          blocks: [
            "Uniquement ce que vous envoyez par les formulaires de candidature (programme pilote, intérêt bêta, tests UX) :",
            {
              list: [
                "identité : prénom, nom, fonction et entreprise ;",
                "contact : adresse e-mail professionnelle ;",
                "contexte : taille de l'entreprise, usage de Kubernetes, rôle dans la sécurité, disponibilités et motivation ;",
                "la langue du formulaire et la provenance de votre visite (paramètres de campagne UTM), si elle est connue.",
              ],
            },
          ],
        },
        {
          title: "Pourquoi",
          blocks: [
            "Pour étudier votre candidature et vous recontacter à son sujet, sur la base de votre consentement, donné en cochant les deux cases du formulaire. Aucune prospection automatique, aucune revente, aucun profilage.",
          ],
        },
        {
          title: "Mesure de provenance",
          blocks: [
            "Quand vous arrivez par un lien de campagne, le site enregistre la campagne (paramètres UTM), la page visitée et la langue. Ces données ne contiennent ni adresse IP ni identifiant : elles ne permettent pas de vous identifier.",
            "La campagne est gardée dans le stockage de session de votre navigateur, effacé à la fermeture de l'onglet.",
          ],
        },
        {
          title: "Cookies",
          blocks: [
            "Ce site ne dépose aucun cookie publicitaire ni de mesure d'audience, et n'utilise aucun outil d'analyse tiers. Il n'y a donc pas de bandeau de consentement.",
          ],
        },
        {
          title: "Qui y a accès",
          blocks: [
            "Seule l'équipe Aegis, depuis son espace d'administration. Les données sont stockées sur notre propre serveur, au campus Epitech Lyon, en France ; elles ne sortent pas de l'Union européenne.",
          ],
        },
        {
          title: "Combien de temps",
          blocks: [
            "Trois ans après notre dernier échange, puis elles sont supprimées. Vous pouvez demander leur suppression à tout moment.",
          ],
        },
        {
          title: "Vos droits",
          blocks: [
            "Vous pouvez accéder à vos données, les corriger, les supprimer, en limiter l'usage, vous opposer à leur traitement, les récupérer ou retirer votre consentement.",
            `Écrivez-nous à ${mail} : nous répondons sous un mois. Si notre réponse ne vous convient pas, vous pouvez saisir la CNIL (cnil.fr).`,
          ],
        },
      ],
    },
  },
  en: {
    updated: "Last updated",
    todo: "To be completed",
    keys: {
      director: "publication director's full name",
      hostName: "hosting provider",
      hostAddress: "hosting provider's address",
    },
    notice: {
      label: "Legal notice",
      title: "Legal",
      accent: "notice.",
      intro:
        "Who publishes this site, who hosts it and how to reach us, as required by French law.",
      sections: [
        {
          title: "Publisher",
          blocks: [
            "The aegis-ai.fr website is published by the Aegis AI project team, a student project run within the EIP programme at Epitech Lyon.",
            "Aegis AI is not a company yet: no subscription can be taken out or invoiced until it is incorporated. This notice will be completed then.",
            `Contact: ${mail}.`,
          ],
        },
        {
          title: "Publication director",
          blocks: ["{director}."],
        },
        {
          title: "Hosting",
          blocks: [
            `The site is self-hosted in France by {hostName}, on a server located at the Epitech Lyon campus, {hostAddress}. Contact: ${mail}.`,
          ],
        },
        {
          title: "Intellectual property",
          blocks: [
            "Unless stated otherwise, the texts, visuals, logos and graphics on this site belong to the publisher. Any reproduction without written permission is prohibited.",
            "Third-party names and trademarks mentioned (Kubernetes, Rust…) belong to their respective owners.",
          ],
        },
        {
          title: "Site content",
          blocks: [
            "The prices shown are those planned for when subscriptions open; they may change until then. The demos on this site use fictitious data: no test is launched from these pages.",
          ],
        },
        {
          title: "Personal data",
          blocks: [
            "How we handle the information sent through our forms is described in the privacy policy.",
          ],
        },
      ],
    },
    privacy: {
      label: "Privacy",
      title: "Your data,",
      accent: "simply.",
      intro:
        "What this site collects, why, for how long and how to exercise your rights. This policy covers the aegis-ai.fr website, not the Aegis platform.",
      sections: [
        {
          title: "Data controller",
          blocks: [
            `The Aegis AI student project team (Epitech Lyon), represented by {director}. For any question about your data: ${mail}.`,
          ],
        },
        {
          title: "What we collect",
          blocks: [
            "Only what you send through the application forms (pilot programme, beta interest, UX tests):",
            {
              list: [
                "identity: first name, last name, job title and company;",
                "contact: work email address;",
                "context: company size, Kubernetes usage, security role, availability and motivation;",
                "the form language and where your visit came from (UTM campaign parameters), if known.",
              ],
            },
          ],
        },
        {
          title: "Why",
          blocks: [
            "To review your application and get back to you about it, based on your consent, given by ticking the two boxes of the form. No automated marketing, no resale, no profiling.",
          ],
        },
        {
          title: "Campaign tracking",
          blocks: [
            "When you arrive through a campaign link, the site records the campaign (UTM parameters), the page visited and the language. This data contains no IP address or identifier: it cannot identify you.",
            "The campaign is kept in your browser's session storage, cleared when you close the tab.",
          ],
        },
        {
          title: "Cookies",
          blocks: [
            "This site sets no advertising or analytics cookies and uses no third-party analytics tool, so there is no consent banner.",
          ],
        },
        {
          title: "Who can access it",
          blocks: [
            "Only the Aegis team, from its admin area. The data is stored on our own server, at the Epitech Lyon campus, in France; it does not leave the European Union.",
          ],
        },
        {
          title: "How long",
          blocks: [
            "Three years after our last exchange, then it is deleted. You can ask us to delete it at any time.",
          ],
        },
        {
          title: "Your rights",
          blocks: [
            "You can access, correct or delete your data, restrict or object to its use, get a copy of it or withdraw your consent.",
            `Write to us at ${mail}: we reply within one month. If you are not satisfied with our answer, you can contact the CNIL, the French data protection authority (cnil.fr).`,
          ],
        },
      ],
    },
  },
};
