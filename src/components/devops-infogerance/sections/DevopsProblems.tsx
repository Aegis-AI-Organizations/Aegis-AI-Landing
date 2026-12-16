"use client";
import { Bug, EyeOff, Globe, ShieldAlert } from "lucide-react";
import { useLanguage } from "../../../i18n/Language";
import { Reveal } from "../../site/motion";

export function DevopsProblems() {
  const { t } = useLanguage();
  const problems = [
    {
      icon: ShieldAlert,
      title: t("Configurations à risque"),
      text: t(
        "Chaque client dérive à sa façon : impossible d’auditer dix ou cinquante clusters à la main.",
      ),
    },
    {
      icon: Globe,
      title: t("Services exposés"),
      text: t(
        "Une erreur chez un seul client expose son infra et engage votre réputation d’infogérant.",
      ),
    },
    {
      icon: Bug,
      title: t("CVE non corrigées"),
      text: t(
        "Difficile de garantir que chaque client patche à temps sur plusieurs environnements.",
      ),
    },
    {
      icon: EyeOff,
      title: t("Visibilité fragmentée"),
      text: t(
        "Pas de vue consolidée sur la sécurité globale du parc, rien à montrer en cas d’audit.",
      ),
    },
  ];
  return (
    <section className="sec problems">
      <div className="wrap">
        <div className="head">
          <h2 className="h2">
            {t("Ce que vous gérez aujourd’hui, client par client.")}
          </h2>
        </div>
        <div className="problems-grid">
          {problems.map((p, i) => (
            <Reveal key={p.title} className="problem-card" delay={i * 0.08}>
              <p.icon className="ic" size={22} aria-hidden="true" />
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="h3">{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
