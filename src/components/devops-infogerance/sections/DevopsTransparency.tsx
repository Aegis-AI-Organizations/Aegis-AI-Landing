"use client";
import Link from "next/link";
import { ArrowRight, Boxes, KeyRound, LayoutDashboard } from "lucide-react";
import { useLanguage } from "../../../i18n/Language";
import { apiDocsUrl, docsUrl } from "../../site/Chrome";
import { Reveal, ScrollText } from "../../site/motion";

export function DevopsTransparency() {
  const { locale, t } = useLanguage();
  const guarantees = [
    {
      icon: KeyRound,
      title: t("Agent et token dédiés"),
      text: t("Aucun identifiant partagé entre vos clients."),
    },
    {
      icon: Boxes,
      title: t("Scan isolé, par client"),
      text: t(
        "Chaque scan tourne dans son propre namespace, détruit après la session.",
      ),
    },
    {
      icon: LayoutDashboard,
      title: t("Un seul endroit pour tout voir"),
      text: t("Vous suivez tous vos clients depuis un tableau de bord unique."),
    },
  ];
  return (
    <section className="sec" id="securite">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[
              t("Un agent par client."),
              { text: t("Un scan isolé par client."), tone: "em" },
            ]}
          />
          <div className="side">
            <span className="label">{t("Sécurité")}</span>
            <p>
              {t(
                "Chaque client a son propre agent et son propre scan. Rien n’est mutualisé entre eux — seul le tableau de bord l’est.",
              )}
            </p>
          </div>
        </div>
        <Reveal className="persona-term">
          <pre>
            {[
              ["client-a", "agent:ag_7f2c1e", "scan:aegis-war-room-c8a1"],
              ["client-b", "agent:ag_93d08a", "scan:aegis-war-room-f03e"],
              ["client-c", "agent:ag_1b77aa", "scan:aegis-war-room-9c2d"],
            ]
              .map(
                ([client, agent, scan]) =>
                  `${client}   ${agent}   ${scan}   → ${t(
                    "détruit après session",
                  )}`,
              )
              .join("\n")}
          </pre>
        </Reveal>
        <p className="persona-term-cap">
          {t(
            "Exemple anonymisé — format des identifiants, pas de vrais clients.",
          )}
        </p>
        <div className="persona-term-roll">
          <LayoutDashboard size={16} aria-hidden="true" />
          {t("Résultats consolidés dans un seul tableau de bord.")}
        </div>
        <div className="persona-checks">
          {guarantees.map((g, i) => (
            <Reveal key={g.title} className="persona-check" delay={i * 0.08}>
              <g.icon className="ic" size={22} aria-hidden="true" />
              <h3 className="h3">{g.title}</h3>
              <p>{g.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="flow-cols">
          <Reveal className="flow-col">
            <h3 className="h3">{t("Ce qu’Aegis reçoit, par client")}</h3>
            <ul>
              <li>{t("Le nom et la version de leurs workloads")}</li>
              <li>{t("Les connexions entre leurs services")}</li>
            </ul>
          </Reveal>
          <Reveal className="flow-col" delay={0.06}>
            <h3 className="h3">
              {t("Ce qui ne quitte jamais l’infrastructure client")}
            </h3>
            <ul>
              <li>{t("Le contenu de leurs bases de données")}</li>
              <li>{t("Leurs secrets et identifiants")}</li>
              <li>{t("Le trafic de leurs utilisateurs")}</li>
            </ul>
          </Reveal>
        </div>
        <div className="flow-foot">
          <ul className="flow-chips">
            <li>{t("Révocation de l’agent en un clic, par client")}</li>
            <li>{t("Zero-trust de bout en bout")}</li>
            <li>{t("Hébergé en France")}</li>
          </ul>
          <div className="flow-links">
            <a href={docsUrl(locale)} target="_blank" rel="noreferrer">
              {t("Lire l'architecture")} ↗
            </a>
            <a href={apiDocsUrl(locale)} target="_blank" rel="noreferrer">
              {t("API publique")} ↗
            </a>
            <Link href={`/${locale}/technologie`}>
              {t("Découvrir la technologie")}{" "}
              <ArrowRight className="arr" size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
