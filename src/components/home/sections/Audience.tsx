"use client";
import { ArrowRight, Boxes, Network } from "lucide-react";
import { trackAttributionEvent } from "@/lib/attribution";
import { useLanguage } from "../../../i18n/Language";
import { Reveal } from "../../site/motion";

export function Audience() {
  const { locale, t } = useLanguage();
  const segments = [
    {
      icon: Boxes,
      title: t("Équipes Kubernetes"),
      text: t(
        "Identifiez les configurations à risque, les services exposés et les vulnérabilités de vos clusters.",
      ),
      label: t("Sécuriser mes clusters"),
      href: `/${locale}/kubernetes`,
      eventType: "audience_click_kubernetes",
    },
    {
      icon: Network,
      title: t("Prestataires Cloud, DevOps et infogérance"),
      text: t(
        "Centralisez et prouvez la posture de sécurité de tous les clusters que vous gérez.",
      ),
      label: t("Sécuriser mon parc client"),
      href: `/${locale}/devops-infogerance`,
      eventType: "audience_click_devops_infogerance",
    },
  ] as const;
  return (
    <section className="sec audience">
      <div className="wrap">
        <span className="label audience-eyebrow">{t("Vous êtes ?")}</span>
        <div className="audience-grid">
          {segments.map((s, i) => (
            <Reveal
              key={s.href}
              as="a"
              href={s.href}
              className="audience-entry"
              delay={i * 0.08}
              onClick={() => trackAttributionEvent(s.eventType, s.href)}
            >
              <s.icon className="ic" size={22} aria-hidden="true" />
              <h2 className="h3">{s.title}</h2>
              <p>{s.text}</p>
              <span className="audience-link">
                {s.label}
                <ArrowRight className="arr" size={15} />
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
