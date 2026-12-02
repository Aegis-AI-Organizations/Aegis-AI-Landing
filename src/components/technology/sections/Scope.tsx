"use client";
import { useLanguage } from "../../../i18n/Language";
import { ScrollText } from "../../site/motion";

export function Scope() {
  const { t } = useLanguage();
  const rows: [string, string, string | null, boolean][] = [
    [
      t("Infrastructure découverte"),
      "Kubernetes · Docker",
      t(
        "Pods, services, namespaces et ingress ; conteneurs, ports et volumes.",
      ),
      true,
    ],
    [
      t("Bases de données, en lecture seule"),
      "PostgreSQL · MySQL · MariaDB",
      t("Le schéma : tables et colonnes, jamais le contenu."),
      true,
    ],
    [t("Prévu"), t("VM et Linux classiques"), null, false],
  ];
  return (
    <section className="sec">
      <div className="wrap">
        <div className="phead">
          <span className="label">{t("Périmètre")}</span>
          <ScrollText
            className="h2 two-tone"
            parts={[
              t("Ce qui est couvert"),
              { text: t("aujourd'hui."), tone: "em" },
            ]}
          />
        </div>
        <dl className="scope">
          {rows.map(([label, value, note, live]) => (
            <div key={label} className={live ? "live" : "next"}>
              <dt>{label}</dt>
              <dd>
                <b>{value}</b>
                {note && <span>{note}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
