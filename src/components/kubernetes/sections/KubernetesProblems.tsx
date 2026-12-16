"use client";
import { Bug, EyeOff, Globe, ShieldAlert } from "lucide-react";
import { useLanguage } from "../../../i18n/Language";
import { Reveal } from "../../site/motion";

export function KubernetesProblems() {
  const { t } = useLanguage();
  const problems = [
    {
      icon: ShieldAlert,
      title: t("Configurations à risque"),
      text: t(
        "RBAC trop permissifs, network policies absentes, secrets en clair dans les manifests.",
      ),
    },
    {
      icon: Globe,
      title: t("Services exposés"),
      text: t(
        "Ingress, API ou dashboard exposés publiquement sans que personne ne le sache.",
      ),
    },
    {
      icon: Bug,
      title: t("CVE non corrigées"),
      text: t(
        "Images de base obsolètes, CVE connues dans les images, dépendances non patchées.",
      ),
    },
    {
      icon: EyeOff,
      title: t("Visibilité fragmentée"),
      text: t(
        "Personne ne sait vraiment ce qui tourne dans votre cluster, ni qui a quelles permissions.",
      ),
    },
  ];
  return (
    <section className="sec problems">
      <div className="wrap">
        <div className="head">
          <h2 className="h2">{t("Ce qui vous expose aujourd’hui.")}</h2>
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
