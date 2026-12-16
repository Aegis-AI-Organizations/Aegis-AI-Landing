"use client";
import { FileCheck, LayoutDashboard, ShieldCheck } from "lucide-react";
import { useLanguage } from "../../../i18n/Language";
import { Reveal } from "../../site/motion";

export function KubernetesBenefits() {
  const { t } = useLanguage();
  const benefits = [
    {
      icon: ShieldCheck,
      title: t("Zéro risque sur la prod"),
      text: t(
        "Les tests ne tournent que sur la copie clonée, jamais sur votre cluster de production.",
      ),
    },
    {
      icon: FileCheck,
      title: t("La preuve, pas une alerte"),
      text: t(
        "Vous recevez la faille avec la preuve technique exacte, pas un simple nom de CVE.",
      ),
    },
    {
      icon: LayoutDashboard,
      title: t("Vue unique sur le cluster"),
      text: t(
        "Qui tourne, qui a quels accès et quelles connexions : une seule vue, zéro angle mort.",
      ),
    },
  ];
  return (
    <section className="sec benefits">
      <div className="wrap">
        <div className="head">
          <h2 className="h2">{t("Ce que ça change pour vous.")}</h2>
        </div>
        <div className="benefits-grid">
          {benefits.map((b, i) => (
            <Reveal key={b.title} className="benefit-card" delay={i * 0.08}>
              <b.icon className="ic" size={22} aria-hidden="true" />
              <h3 className="h3">{b.title}</h3>
              <p>{b.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
