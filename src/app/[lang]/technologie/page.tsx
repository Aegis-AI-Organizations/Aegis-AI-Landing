import type { Metadata } from "next";
import TechnologyPage from "../../../components/technology/TechnologyPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const title =
    lang === "en" ? "Technology — Aegis AI" : "Technologie — Aegis AI";
  const description =
    lang === "en"
      ? "Proof for every finding, a proposed and verified fix, the architecture and what Aegis AI supports today."
      : "La preuve de chaque faille, un correctif proposé et vérifié, l’architecture et ce qu’Aegis AI prend en charge aujourd’hui.";
  const canonical = `/${lang}/technologie`;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { fr: "/fr/technologie", en: "/en/technologie" },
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
  return <TechnologyPage />;
}
