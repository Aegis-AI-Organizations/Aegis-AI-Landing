"use client";
import { useLanguage } from "../../../i18n/Language";
import { ScrollText } from "../../site/motion";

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
          </div>
        </div>
        <dl className="scope">
          <div>
            <dt>{t("Pris en charge aujourd'hui")}</dt>
            <dd>
              <b>Kubernetes · Docker · PostgreSQL · MySQL · MariaDB</b>
              <span>
                {t(
                  "Découverte de l'infrastructure et lecture seule du schéma des bases.",
                )}
              </span>
            </dd>
          </div>
          <div>
            <dt>{t("Prévu")}</dt>
            <dd>
              <b>{t("VM et Linux classiques")}</b>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
