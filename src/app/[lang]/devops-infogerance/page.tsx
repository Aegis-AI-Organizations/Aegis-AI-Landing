import type { Metadata } from "next";
import DevopsPage from "../../../components/devops-infogerance/DevopsPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const title =
    lang === "en"
      ? "Aegis for Cloud, DevOps and managed service providers"
      : "Aegis pour les prestataires Cloud, DevOps et infogérance";
  const description =
    lang === "en"
      ? "Prove the security of every client cluster with daily-tested isolated clones, consolidated into a single view."
      : "Prouvez la sécurité de chaque cluster client grâce à des clones isolés testés chaque jour, consolidés dans une vue unique.";
  const canonical = `/${lang}/devops-infogerance`;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        fr: "/fr/devops-infogerance",
        en: "/en/devops-infogerance",
      },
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
  return <DevopsPage />;
}
