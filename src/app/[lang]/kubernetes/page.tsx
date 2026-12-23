import type { Metadata } from "next";
import KubernetesPage from "../../../components/kubernetes/KubernetesPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const title =
    lang === "en"
      ? "Aegis for Kubernetes — Continuously tested security"
      : "Aegis pour Kubernetes — Sécurité testée en continu";
  const description =
    lang === "en"
      ? "AI agents test an isolated clone of your Kubernetes cluster every day and hand you the technical proof, without ever touching your production."
      : "Des agents IA testent chaque jour un clone isolé de votre cluster Kubernetes et vous livrent la preuve technique, sans jamais toucher à votre production.";
  const canonical = `/${lang}/kubernetes`;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { fr: "/fr/kubernetes", en: "/en/kubernetes" },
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
  return <KubernetesPage />;
}
