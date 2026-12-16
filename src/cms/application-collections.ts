import type {
  CollectionAfterChangeHook,
  CollectionConfig,
  Field,
} from "payload";
import { adminOnly } from "./access";

const commonFields: Field[] = [
  { name: "firstName", label: "Prénom", type: "text", required: true },
  { name: "lastName", label: "Nom", type: "text", required: true },
  {
    name: "workEmail",
    label: "E-mail professionnel",
    type: "email",
    required: true,
  },
  { name: "role", label: "Fonction", type: "text", required: true },
  { name: "company", label: "Entreprise", type: "text", required: true },
  {
    name: "companySize",
    label: "Taille de l’entreprise",
    type: "text",
    required: true,
  },
  {
    name: "kubernetesUsage",
    label: "Usage de Kubernetes",
    type: "textarea",
    required: true,
  },
  {
    name: "responsibility",
    label: "Responsabilité sur l’infrastructure",
    admin: { description: "Non demandé par le formulaire pilote." },
    type: "textarea",
  },
  {
    name: "availability",
    label: "Disponibilité",
    admin: { description: "Non demandé par le formulaire pilote." },
    type: "textarea",
  },
  {
    name: "motivation",
    label: "Besoin et motivation",
    type: "textarea",
    required: true,
  },
  { name: "locale", label: "Langue", type: "select", options: ["fr", "en"] },
  {
    name: "acceptedContact",
    label: "Consentement à être recontacté",
    type: "checkbox",
    required: true,
  },
  {
    name: "acceptedPrivacy",
    label: "Information de confidentialité acceptée",
    type: "checkbox",
    required: true,
  },
  { name: "utm_source", label: "Source UTM", type: "text" },
  { name: "utm_medium", label: "Support UTM", type: "text" },
  { name: "utm_campaign", label: "Campagne UTM", type: "text" },
  { name: "utm_content", label: "Contenu UTM", type: "text" },
  { name: "utm_term", label: "Terme UTM", type: "text" },
];

const notifyTeam: CollectionAfterChangeHook = async ({
  doc,
  operation,
  req,
}) => {
  if (operation !== "create" || !process.env.SMTP_HOST) return doc;
  const destination = process.env.APPLICATIONS_NOTIFICATION_EMAIL;
  const owner = process.env.APPLICATIONS_OWNER_NAME || "l’équipe Aegis";
  const subject = `[Aegis] Nouvelle candidature — ${doc.company}`;
  const summary = [
    `Contact : ${doc.firstName} ${doc.lastName} <${doc.workEmail}>`,
    `Entreprise : ${doc.company}`,
    `Fonction : ${doc.role}`,
    doc.availability ? `Disponibilité : ${doc.availability}` : null,
  ]
    .filter(Boolean)
    .join("\n");
  const sends: Promise<unknown>[] = [];
  if (destination) {
    sends.push(
      req.payload.sendEmail({ to: destination, subject, text: summary }),
    );
  }
  sends.push(
    req.payload.sendEmail({
      to: doc.workEmail,
      subject:
        doc.locale === "en"
          ? "Aegis — request received"
          : "Aegis — demande reçue",
      text:
        doc.locale === "en"
          ? `Hello ${doc.firstName},\n\nYour request has been received. ${owner} will reply within 5 business days.\n\nAegis AI`
          : `Bonjour ${doc.firstName},\n\nTa demande a bien été reçue. ${owner} te répondra sous 5 jours ouvrés.\n\nAegis AI`,
    }),
  );
  const results = await Promise.allSettled(sends);
  for (const result of results) {
    if (result.status === "rejected") req.payload.logger.error(result.reason);
  }
  return doc;
};

function collection({
  slug,
  singular,
  plural,
  statuses,
}: {
  slug: "beta-interests" | "ux-participants" | "pilot-applications";
  singular: string;
  plural: string;
  statuses: { label: string; value: string }[];
}): CollectionConfig {
  return {
    slug,
    labels: { singular, plural },
    admin: {
      group: "Candidatures",
      useAsTitle: "workEmail",
      defaultColumns: [
        "firstName",
        "lastName",
        "company",
        "status",
        "createdAt",
      ],
      hideAPIURL: true,
    },
    access: {
      create: adminOnly,
      read: adminOnly,
      update: adminOnly,
      delete: adminOnly,
    },
    hooks: { afterChange: [notifyTeam] },
    fields: [
      {
        name: "status",
        label: "Statut",
        type: "select",
        required: true,
        defaultValue: "new",
        index: true,
        options: statuses,
      },
      ...commonFields,
    ],
  };
}

export const BetaInterests = collection({
  slug: "beta-interests",
  singular: "Manifestation d’intérêt bêta",
  plural: "Intérêt bêta",
  statuses: [
    { label: "Nouveau", value: "new" },
    { label: "À contacter", value: "contact" },
    { label: "Qualifié", value: "qualified" },
    { label: "Liste d’attente", value: "waitlisted" },
    { label: "Clôturé", value: "closed" },
  ],
});

export const UxParticipants = collection({
  slug: "ux-participants",
  singular: "Candidat test UX",
  plural: "Tests UX",
  statuses: [
    { label: "Nouveau", value: "new" },
    { label: "Présélection", value: "screening" },
    { label: "Sélectionné", value: "selected" },
    { label: "Planifié", value: "scheduled" },
    { label: "Terminé", value: "completed" },
    { label: "Non retenu", value: "not_selected" },
  ],
});

export const PilotApplications = collection({
  slug: "pilot-applications",
  singular: "Candidature pilote",
  plural: "Programme pilote",
  statuses: [
    { label: "Nouveau", value: "new" },
    { label: "En revue", value: "reviewing" },
    { label: "Entretien", value: "interview" },
    { label: "Accepté", value: "accepted" },
    { label: "Refusé", value: "rejected" },
    { label: "Clôturé", value: "closed" },
  ],
});
