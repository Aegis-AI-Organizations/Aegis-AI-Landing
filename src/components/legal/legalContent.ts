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

export const LAST_UPDATE = { fr: "5 décembre 2026", en: "5 December 2026" };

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
            "Les formulaires de candidature (programme pilote, intérêt bêta, tests UX) recueillent les informations suivantes :",
            {
              list: [
                "identité : prénom, nom, fonction et entreprise ;",
                "contact : adresse e-mail professionnelle ;",
                "contexte : taille de l'entreprise, usage de Kubernetes, rôle dans la sécurité, disponibilités et motivation ;",
                "la langue du formulaire et la provenance de votre visite (paramètres de campagne UTM), si elle est connue.",
                "votre accord pour être recontacté et votre acceptation de l'information de confidentialité, ainsi que les dates de création et de mise à jour de la candidature.",
              ],
            },
          ],
        },
        {
          title: "Pourquoi",
          blocks: [
            "Pour étudier votre candidature et vous recontacter à son sujet, sur la base de votre consentement à être recontacté. La seconde case atteste que vous avez pris connaissance de la politique de confidentialité. Vous pouvez retirer votre consentement en nous écrivant. Aucune prospection automatique ni revente de vos données.",
          ],
        },
        {
          title: "Mesure de provenance",
          blocks: [
            "Quand des paramètres de campagne UTM sont présents, le site enregistre des événements de visite et de clic sur les appels à candidater au pilote, avec l'adresse de la page (paramètres URL compris), la date, la langue, la destination du clic et le domaine de provenance lorsqu'il est disponible. L'objectif est de comprendre quelles campagnes conduisent à des visites et à des candidatures.",
            "Ces événements n'enregistrent pas explicitement votre adresse IP ni d'identifiant de visiteur dans la base de provenance. Cela ne garantit pas leur anonymat : des paramètres de campagne peuvent contenir des informations identifiantes et sont également associés à votre candidature si vous envoyez un formulaire.",
            "La campagne est conservée dans le stockage de session de votre navigateur pendant la session de l'onglet. Les événements et les informations joints à une candidature sont aussi enregistrés côté serveur : fermer l'onglet ne les supprime pas.",
          ],
        },
        {
          title: "Cookies",
          blocks: [
            "Le site n'utilise pas d'outil d'analyse tiers ni de cookie publicitaire. La mesure de provenance utilise le stockage de session du navigateur et notre propre base de données. Le stockage de session est un traceur, même s'il ne s'agit pas d'un cookie.",
          ],
        },
        {
          title: "Qui y a accès",
          blocks: [
            "Les candidatures sont accessibles aux membres de l'équipe disposant des droits d'administration nécessaires. La base du site est hébergée sur notre serveur au campus Epitech Lyon, en France.",
            "Lorsque l'envoi d'e-mails est configuré, le site vous adresse un accusé de réception et peut envoyer à l'équipe une notification contenant vos coordonnées et des éléments de votre candidature. Des copies sont donc également traitées par les services de messagerie concernés, et pas uniquement dans l'administration du site.",
            "L'hébergement de la base en France ne garantit pas à lui seul l'absence de transfert hors de l'Union européenne : les services de messagerie et les sauvegardes doivent aussi être pris en compte. Contactez-nous pour connaître les modalités applicables à votre demande.",
          ],
        },
        {
          title: "Combien de temps",
          blocks: [
            "La durée maximale prévue pour les candidatures est de trois ans après le dernier échange lié à la demande. La suppression doit également prendre en compte les copies de suivi par e-mail ; la fermeture de votre onglet n'efface pas votre candidature. Vous pouvez demander la suppression de vos données ou retirer votre consentement à tout moment.",
            "Les événements de provenance enregistrés séparément des candidatures nécessitent une durée de conservation distincte. Leur durée, celle des journaux techniques éventuels et le cycle d'effacement des sauvegardes restent à préciser ; la durée de trois ans ne doit pas être interprétée comme une suppression automatique de toutes ces données.",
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
            "The application forms (pilot programme, beta interest, UX tests) collect the following information:",
            {
              list: [
                "identity: first name, last name, job title and company;",
                "contact: work email address;",
                "context: company size, Kubernetes usage, security role, availability and motivation;",
                "the form language and where your visit came from (UTM campaign parameters), if known.",
                "your consent to be contacted and acknowledgement of the privacy information, along with the application's creation and update dates.",
              ],
            },
          ],
        },
        {
          title: "Why",
          blocks: [
            "To review your application and contact you about it, based on your consent to be contacted. The second checkbox acknowledges that you have read the privacy policy. You can withdraw your consent by writing to us. No automated marketing or resale of your data.",
          ],
        },
        {
          title: "Campaign tracking",
          blocks: [
            "When UTM campaign parameters are present, the site records page visits and clicks on pilot application calls to action, including the page address (URL parameters included), date, language, click destination and referring domain when available. The purpose is to understand which campaigns lead to visits and applications.",
            "These events do not explicitly store your IP address or a visitor identifier in the attribution database. This does not guarantee anonymity: campaign parameters may contain identifying information and are also attached to your application if you submit a form.",
            "The campaign is kept in your browser's session storage for the tab's session. Events and information attached to an application are also stored on the server: closing the tab does not delete them.",
          ],
        },
        {
          title: "Cookies",
          blocks: [
            "The site uses no third-party analytics tool or advertising cookie. Campaign attribution uses browser session storage and our own database. Session storage is a tracker even though it is not a cookie.",
          ],
        },
        {
          title: "Who can access it",
          blocks: [
            "Applications are accessible to team members with the necessary administration permissions. The site's database is hosted on our server at the Epitech Lyon campus in France.",
            "When email delivery is configured, the site sends you a receipt and may send the team a notification containing your contact details and information from your application. Copies are therefore also processed by the email services involved, not just in the site administration.",
            "Hosting the database in France does not by itself guarantee the absence of transfers outside the European Union: email services and backups must also be considered. Contact us for the arrangements applicable to your request.",
          ],
        },
        {
          title: "How long",
          blocks: [
            "The planned maximum retention period for applications is three years after the last exchange about the request. Deletion must also cover email follow-up copies; closing your tab does not delete your application. You can request deletion of your data or withdraw your consent at any time.",
            "Campaign events stored separately from applications need their own retention period. This period, the retention of any technical logs and backup deletion cycles remain to be specified; the three-year period must not be interpreted as automatic deletion of all this data.",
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
