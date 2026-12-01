import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ApplicationForm from "@/components/landing/ApplicationForm";
import {
  APPLICATION_TYPES,
  type ApplicationType,
} from "@/lib/application-forms";

export const dynamicParams = false;

export function generateStaticParams() {
  return APPLICATION_TYPES.map((type) => ({ type }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; type: string }>;
}): Promise<Metadata> {
  const { lang, type } = await params;
  const titles = {
    beta:
      lang === "en"
        ? "Register for the Aegis beta"
        : "Intérêt pour la bêta Aegis",
    ux: lang === "en" ? "Aegis UX research" : "Tests UX Aegis",
    pilot:
      lang === "en"
        ? "Apply for an Aegis pilot"
        : "Candidature au pilote Aegis",
  } as const;
  if (!APPLICATION_TYPES.includes(type as ApplicationType)) return {};
  return { title: titles[type as ApplicationType] };
}

export default async function Page({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  if (!APPLICATION_TYPES.includes(type as ApplicationType)) notFound();
  return <ApplicationForm type={type as ApplicationType} />;
}
