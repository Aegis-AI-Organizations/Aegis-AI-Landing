"use client";
import { FileCheck, LayoutDashboard, ShieldCheck } from "lucide-react";
import { useLanguage } from "../../../i18n/Language";
import { Reveal } from "../../site/motion";

export function DevopsBenefits() {
  const { t } = useLanguage();
  const benefits = [
    {
      icon: LayoutDashboard,
      title: t("Un tableau, pas 50 audits manuels"),
      text: t(
        "Résultats de tous vos clients consolidés au même endroit, pas audités un par un.",
      ),
    },
    {
      icon: ShieldCheck,
      title: t("Réputation protégée, infra intacte"),
      text: t(
        "Les tests ne touchent jamais l’infra de vos clients, seulement leur copie isolée.",
      ),
    },
    {
      icon: FileCheck,
      title: t("De quoi prouver enfin votre sérieux"),
      text: t(
        "Une preuve technique à montrer à vos clients, plutôt qu’une simple promesse.",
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
