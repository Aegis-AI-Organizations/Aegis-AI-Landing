import type { Metadata } from "next";
import Pricing from "../../../components/pricing/Pricing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const title = lang === "fr" ? "Tarifs — Aegis AI" : "Pricing — Aegis AI";
  const description =
    lang === "fr"
      ? "Offres Aegis AI : votre infrastructure testée chaque jour, à partir de 99 € par mois. Pilote gratuit de 90 jours."
      : "Aegis AI plans: your infrastructure tested every day, from €99 per month. Free 90-day pilot.";
  const canonical = `/${lang}/pricing`;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { fr: "/fr/pricing", en: "/en/pricing" },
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
export default function PricingPage() {
  return <Pricing />;
}
