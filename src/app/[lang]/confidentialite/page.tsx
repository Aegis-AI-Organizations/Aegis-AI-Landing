import type { Metadata } from "next";
import { LegalPage } from "../../../components/legal/LegalPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: lang === "en" ? "Privacy — Aegis AI" : "Confidentialité — Aegis AI",
    description:
      lang === "en"
        ? "What the Aegis AI website collects, why, for how long and how to exercise your rights."
        : "Ce que le site Aegis AI collecte, pourquoi, combien de temps et comment exercer vos droits.",
    alternates: {
      languages: { fr: "/fr/confidentialite", en: "/en/confidentialite" },
    },
  };
}
export default function Page() {
  return <LegalPage kind="privacy" />;
}
