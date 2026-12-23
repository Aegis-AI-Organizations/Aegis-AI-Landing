import type { Metadata } from "next";
import LandingPage from "../../components/home/LandingPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const title =
    lang === "en"
      ? "Aegis AI — Kubernetes security, tested continuously. Never on your production."
      : "Aegis AI — La sécurité Kubernetes, testée en continu. Jamais sur votre production.";
  const description =
    lang === "en"
      ? "Aegis reproduces your environments daily in an isolated space, where AI agents detect flaws, verify fixes, and generate actionable proof."
      : "Aegis reproduit quotidiennement vos environnements dans un espace isolé, où des agents IA détectent les failles, vérifient les corrections et génèrent des preuves exploitables.";
  const canonical = `/${lang}`;
  return {
    alternates: {
      canonical,
      languages: { fr: "/fr", en: "/en" },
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
  return <LandingPage />;
}
