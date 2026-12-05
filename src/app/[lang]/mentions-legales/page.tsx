import type { Metadata } from "next";
import { LegalPage } from "../../../components/legal/LegalPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return {
    title:
      lang === "en" ? "Legal notice — Aegis AI" : "Mentions légales — Aegis AI",
    description:
      lang === "en"
        ? "Publisher, publication director and host of the Aegis AI website."
        : "Éditeur, directeur de la publication et hébergeur du site Aegis AI.",
    alternates: {
      languages: { fr: "/fr/mentions-legales", en: "/en/mentions-legales" },
    },
  };
}
export default function Page() {
  return <LegalPage kind="notice" />;
}
