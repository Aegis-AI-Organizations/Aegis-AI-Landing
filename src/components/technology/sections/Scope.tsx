"use client";
import { useLanguage } from "../../../i18n/Language";
import { Reveal, ScrollText } from "../../site/motion";

export function Scope() {
  const { t } = useLanguage();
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
        <div className="flow-cols">
          <Reveal className="flow-col">
            <h3 className="h3">{t("Pris en charge aujourd'hui")}</h3>
            <ul>
              <li>{t("Kubernetes : pods, services, namespaces et ingress")}</li>
              <li>{t("Docker : conteneurs, ports et volumes")}</li>
              <li>
                {t(
                  "PostgreSQL, MySQL et MariaDB : le schéma en lecture seule, jamais le contenu",
                )}
              </li>
            </ul>
          </Reveal>
          <Reveal className="flow-col" delay={0.06}>
            <h3 className="h3">{t("Prévu")}</h3>
            <ul>
              <li>{t("VM et Linux classiques")}</li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
