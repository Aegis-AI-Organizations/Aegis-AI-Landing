import type { Metadata } from "next";
import "../globals.css";
import {
  Inter,
  JetBrains_Mono,
  Orbitron,
  Space_Grotesk,
} from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

import { notFound } from "next/navigation";
import { AttributionTracker } from "../../components/analytics/AttributionTracker";
import { LanguageProvider, type Locale } from "../../i18n/Language";
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ lang: "fr" }, { lang: "en" }];
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return {
    metadataBase: new URL(process.env.SITE_URL || "http://localhost:3001"),
    title:
      lang === "en"
        ? "Aegis AI — Kubernetes security, tested continuously. Never on your production."
        : "Aegis AI — La sécurité Kubernetes, testée en continu. Jamais sur votre production.",
    description:
      lang === "en"
        ? "Aegis reproduces your environments daily in an isolated space, where AI agents detect flaws, verify fixes, and generate actionable proof."
        : "Aegis reproduit quotidiennement vos environnements dans un espace isolé, où des agents IA détectent les failles, vérifient les corrections et génèrent des preuves exploitables.",
    alternates: { languages: { fr: "/fr", en: "/en" } },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== "fr" && lang !== "en") notFound();
  return (
    <html
      lang={lang}
      className={`${inter.variable} ${orbitron.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <LanguageProvider key={lang} locale={lang as Locale}>
          <AttributionTracker />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
