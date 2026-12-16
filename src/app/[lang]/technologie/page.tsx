import type { Metadata } from "next";
import TechnologyPage from "../../../components/technology/TechnologyPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: lang === "en" ? "Technology — Aegis AI" : "Technologie — Aegis AI",
    description:
      lang === "en"
        ? "Proof for every finding, a proposed and verified fix, the architecture and what Aegis AI supports today."
        : "La preuve de chaque faille, un correctif proposé et vérifié, l’architecture et ce qu’Aegis AI prend en charge aujourd’hui.",
    alternates: {
      languages: { fr: "/fr/technologie", en: "/en/technologie" },
    },
  };
}
export default function Page() {
  return <TechnologyPage />;
}
