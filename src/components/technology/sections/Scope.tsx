"use client";
import { useLanguage } from "../../../i18n/Language";
import { Term } from "../Term";
import { Reveal, ScrollText } from "../../site/motion";

export function Scope() {
  const { t } = useLanguage();
  const today = [
    [
      <Term key="k" id="kubernetes">
        Kubernetes
      </Term>,
      t("Pods, services, namespaces et ingress"),
    ],
    [
      <Term key="d" id="docker">
        Docker
      </Term>,
      t("Conteneurs, ports et volumes"),
    ],
    [
      <>
        <Term id="postgresql">PostgreSQL</Term> · <Term id="mysql">MySQL</Term>{" "}
        · <Term id="mariadb">MariaDB</Term>
      </>,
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
              {today.map(([name, detail], i) => (
                <li key={i}>
                  <b>{name}</b>
                  <span className="scope-detail">{detail}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="scope-col next" delay={0.06}>
            <span className="label">{t("Prévu")}</span>
            <ul>
              <li>
                <b>{t("VM et Linux classiques")}</b>
                <span className="scope-detail">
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
