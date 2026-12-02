"use client";
import { useLanguage } from "../../../i18n/Language";
import { Reveal, ScrollText } from "../../site/motion";

export function Scope() {
  const { t } = useLanguage();
  const today = [
    ["Kubernetes", t("Pods, services, namespaces et ingress")],
    ["Docker", t("Conteneurs, ports et volumes")],
    [
      "PostgreSQL · MySQL · MariaDB",
      t("Le schéma en lecture seule, jamais le contenu"),
    ],
  ];
  return (
    <section className="sec">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[
              t("Ce qui est couvert"),
              { text: t("aujourd'hui."), tone: "em" },
            ]}
          />
          <div className="side">
            <span className="label">{t("Périmètre")}</span>
            <p>
              {t("Ce qu'Aegis prend en charge aujourd'hui, et ce qui arrive.")}
            </p>
          </div>
        </div>
        <div className="scope">
          <Reveal className="scope-col">
            <span className="label acc">{t("Aujourd'hui")}</span>
            <ul>
              {today.map(([name, detail]) => (
                <li key={name}>
                  <b>{name}</b>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="scope-col next" delay={0.06}>
            <span className="label">{t("Prévu")}</span>
            <ul>
              <li>
                <b>{t("VM et Linux classiques")}</b>
                <span>
                  {t("La même découverte, hors Kubernetes et Docker.")}
                </span>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
