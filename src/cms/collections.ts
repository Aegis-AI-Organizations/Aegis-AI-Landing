import type { CollectionConfig } from "payload";
import { articleEditor } from "./article-editor";
import {
  adminOnly,
  authenticated,
  ownAccountOrAdmin,
  publishedOrTeam,
} from "./access";

export const AttributionEvents: CollectionConfig = {
  slug: "attribution-events",
  labels: { singular: "Événement d’attribution", plural: "Attribution UTM" },
  admin: {
    group: "Mesure",
    useAsTitle: "utm_campaign",
    defaultColumns: [
      "eventType",
      "utm_source",
      "utm_campaign",
      "utm_content",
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
  fields: [
    {
      name: "eventType",
      label: "Événement",
      type: "select",
      required: true,
      index: true,
      options: [
        { label: "Visite attribuée", value: "attributed_page_view" },
        { label: "Clic pilote", value: "pilot_cta_click" },
        {
          label: "Clic pilote — Kubernetes",
          value: "pilot_cta_click_kubernetes",
        },
        {
          label: "Clic pilote — Infogérance",
          value: "pilot_cta_click_devops_infogerance",
        },
        {
          label: "Clic inscription — Kubernetes",
          value: "signup_cta_click_kubernetes",
        },
        {
          label: "Clic inscription — Infogérance",
          value: "signup_cta_click_devops_infogerance",
        },
        {
          label: "Clic audience — Kubernetes",
          value: "audience_click_kubernetes",
        },
        {
          label: "Clic audience — Infogérance",
          value: "audience_click_devops_infogerance",
        },
        { label: "Ouverture FAQ", value: "faq_item_open" },
        {
          label: "Formulaire de candidature démarré",
          value: "application_form_start",
        },
        {
          label: "Candidature envoyée",
          value: "application_form_submit",
        },
      ],
    },
    { name: "path", label: "Page", type: "text", required: true },
    { name: "target", label: "Cible", type: "text" },
    { name: "locale", label: "Langue", type: "select", options: ["fr", "en"] },
    { name: "utm_source", label: "Source", type: "text", index: true },
    { name: "utm_medium", label: "Support", type: "text" },
    { name: "utm_campaign", label: "Campagne", type: "text", index: true },
    { name: "utm_content", label: "Contenu", type: "text" },
    { name: "utm_term", label: "Terme", type: "text" },
    { name: "referrerHost", label: "Domaine référent", type: "text" },
  ],
};

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Membre", plural: "Équipe" },
  admin: { useAsTitle: "name", group: "Administration", hideAPIURL: true },
  auth: { maxLoginAttempts: 5, lockTime: 600000 },
  access: {
    create: adminOnly,
    read: ownAccountOrAdmin,
    update: ownAccountOrAdmin,
    delete: adminOnly,
  },
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        // Payload's first-user flow bypasses collection access. Only that first account becomes admin.
        if (operation === "create" && !req.user) {
          if (
            process.env.NODE_ENV === "production" &&
            !(req.payloadAPI === "local" && req.context?.bootstrapCMS === true)
          ) {
            throw new Error(
              "Public administrator bootstrap is disabled in production.",
            );
          }
          const { totalDocs } = await req.payload.count({
            collection: "users",
            req,
            overrideAccess: true,
          });
          if (totalDocs !== 0)
            throw new Error(
              "An administrator must create additional accounts.",
            );
          data.role = "admin";
        }
        return data;
      },
    ],
  },
  fields: [
    { name: "name", label: "Nom", type: "text", required: true },
    {
      name: "role",
      label: "Rôle",
      type: "select",
      admin: { condition: (_data, _siblings, { user }) => Boolean(user) },
      defaultValue: "editor",
      required: true,
      options: [
        { label: "Administrateur", value: "admin" },
        { label: "Rédacteur", value: "editor" },
      ],
      access: {
        create: ({ req }) => req.user?.role === "admin",
        update: ({ req }) => req.user?.role === "admin",
      },
    },
  ],
};

export const Media: CollectionConfig = {
  slug: "media",
  folders: true,
  labels: { singular: "Média", plural: "Médias" },
  admin: { group: "Publication", useAsTitle: "alt", hideAPIURL: true },
  access: {
    read: () => true,
    create: authenticated,
    update: authenticated,
    delete: adminOnly,
  },
  upload: {
    staticDir: process.env.MEDIA_DIR || "media",
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
    imageSizes: [{ name: "card", width: 960, height: 600, position: "centre" }],
    adminThumbnail: "card",
  },
  fields: [
    {
      name: "alt",
      label: "Description de l’image",
      type: "text",
      required: true,
    },
  ],
};

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "Article", plural: "Articles" },
  admin: {
    useAsTitle: "title",
    components: {
      beforeListTable: [
        "/src/components/cms/ArticleActions#ArticleActionColumn",
      ],
    },
    hideAPIURL: true,
    group: "Publication",
    defaultColumns: [
      "title",
      "language",
      "_status",
      "updatedAt",
      "articleActions",
    ],
    preview: (data) => (data.id ? `/preview/${data.id}` : null),
  },
  access: {
    read: publishedOrTeam,
    create: authenticated,
    update: authenticated,
    delete: adminOnly,
    readVersions: authenticated,
  },
  versions: { drafts: { autosave: { interval: 1500 } }, maxPerDoc: 30 },
  hooks: {
    beforeChange: [
      ({ data, originalDoc }) => {
        if (
          data._status === "published" &&
          !data.publishedAt &&
          !originalDoc?.publishedAt
        )
          data.publishedAt = new Date().toISOString();
        return data;
      },
    ],
  },
  fields: [
    {
      name: "articleActions",
      label: "Actions",
      type: "ui",
      admin: {
        condition: () => false,
        components: {
          Cell: "/src/components/cms/ArticleActions#ArticleActions",
        },
      },
    },
    {
      name: "title",
      label: "Titre de l’article",
      type: "text",
      required: true,
      admin: {
        className: "cms-article-title",
        placeholder: "Donnez un titre à votre article",
      },
    },
    {
      name: "excerpt",
      label: "Résumé",
      type: "textarea",
      required: true,
      maxLength: 320,
      admin: {
        position: "sidebar",
        description: "Le court texte affiché dans le journal.",
      },
    },
    {
      name: "cover",
      label: "Image de couverture",
      admin: { position: "sidebar" },
      type: "upload",
      relationTo: "media",
    },
    {
      name: "writingTools",
      type: "ui",
      admin: {
        components: { Field: "/src/components/cms/WritingTools#WritingTools" },
      },
    },
    {
      name: "content",
      label: "Votre article",
      type: "richText",
      required: true,
      editor: articleEditor,
      admin: {
        className: "cms-article-editor",
        description:
          "Sélectionnez du texte pour le mettre en forme. Tapez / pour ajouter un bloc. Vos brouillons sont enregistrés automatiquement.",
      },
    },
    {
      name: "language",
      label: "Langue",
      type: "select",
      required: true,
      defaultValue: "fr",
      options: [
        { label: "Français", value: "fr" },
        { label: "English", value: "en" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "slug",
      label: "Adresse de l’article",
      type: "text",
      required: true,
      unique: true,
      index: true,
      validate: (value: unknown) =>
        (typeof value === "string" &&
          /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) ||
        "Utilisez des lettres minuscules, chiffres et tirets.",
      admin: {
        position: "sidebar",
        description:
          "Ex. comprendre-le-pentest. Adresse unique, y compris entre les langues.",
      },
    },
    {
      name: "authorName",
      label: "Auteur affiché",
      type: "text",
      required: true,
      defaultValue: "Équipe Aegis AI",
      admin: { position: "sidebar" },
    },
    {
      name: "category",
      label: "Rubrique",
      type: "select",
      required: true,
      defaultValue: "research",
      options: [
        { label: "Recherche / Research", value: "research" },
        { label: "Produit / Product", value: "product" },
        { label: "Guides", value: "guides" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "publishedAt",
      label: "Date de publication",
      type: "date",
      admin: {
        position: "sidebar",
        description:
          "Date affichée ; ce champ ne programme pas la publication.",
      },
    },
    {
      name: "seo",
      label: "Référencement",
      type: "group",
      admin: { position: "sidebar" },
      fields: [
        { name: "title", label: "Titre SEO", type: "text", maxLength: 70 },
        {
          name: "description",
          label: "Description SEO",
          type: "textarea",
          maxLength: 170,
        },
      ],
    },
  ],
};
