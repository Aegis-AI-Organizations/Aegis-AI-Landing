import type { Metadata } from "next";
import Pricing from "../../../components/pricing/Pricing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: lang === "fr" ? "Tarifs — Aegis AI" : "Pricing — Aegis AI",
    description:
      lang === "fr"
        ? "Offres Aegis AI : votre infrastructure testée chaque jour, à partir de 99 € par mois. Pilote gratuit de 90 jours."
        : "Aegis AI plans: your infrastructure tested every day, from €99 per month. Free 90-day pilot.",
    alternates: { languages: { fr: "/fr/pricing", en: "/en/pricing" } },
  };
}
export default function PricingPage() {
  return <Pricing />;
}
