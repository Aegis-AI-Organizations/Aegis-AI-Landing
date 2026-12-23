import type { Metadata } from "next";
import { AboutPage } from "../../../components/about/AboutPage";
import {
  PROJECT_START,
  monthsSince,
} from "../../../components/about/aboutContent";

/** Régénérée chaque jour : le nombre de mois de développement se met à jour seul. */
export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const title = lang === "en" ? "About — Aegis AI" : "À propos — Aegis AI";
  const description =
    lang === "en"
      ? "Aegis AI is a student project at Epitech Lyon, built to become a company. Meet the team and see what we are looking for."
      : "Aegis AI est un projet étudiant d'Epitech Lyon, construit pour devenir une entreprise. L'équipe et ce que nous cherchons.";
  const canonical = `/${lang}/a-propos`;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { fr: "/fr/a-propos", en: "/en/a-propos" },
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: canonical,
      locale: lang === "en" ? "en_US" : "fr_FR",
      images: [
        { url: "/logo.png", width: 1024, height: 1024, alt: "Aegis AI" },
      ],
    },
  };
}
export default function Page() {
  return <AboutPage months={monthsSince(PROJECT_START, new Date())} />;
}
