"use client";
import { useLanguage } from "../../../i18n/Language";
import { Reveal, ScrollText } from "../../site/motion";

/** Ce que l'agent lit, et ce qu'il masque avant tout envoi. */
export function Reads() {
  const { t } = useLanguage();
  const lines: [string, string, string][] = [
    ["API_TOKEN", "sk_live_8f2c91d4", "[REDACTED]"],
    [
      "DATABASE_URL",
      "postgres://app:S3cr3t@db:5432/shop",
      "postgres://app:aegis-mock-secret@db:5432/shop",
    ],
    ["LOG_LEVEL", "info", "info"],
  ];
  return (
    <section className="sec">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[
              t("Il lit la structure."),
              { text: t("Il masque les secrets."), tone: "em" },
            ]}
          />
          <div className="side">
            <span className="label">{t("Ce que l'agent voit")}</span>
            <p>
              {t(
                "Les secrets sont masqués sur votre machine, avant de partir vers Aegis par un canal mTLS sortant.",
              )}
            </p>
          </div>
        </div>
        <figure className="mask" aria-label={t("Avant et après le masquage")}>
          <div className="mask-col">
            <span className="label">{t("Sur votre machine")}</span>
            {lines.map(([k, v]) => (
              <code key={k}>
                <span className="mask-k">{k}=</span>
                {v}
              </code>
            ))}
          </div>
          <span className="mask-arrow" aria-hidden="true" />
          <div className="mask-col sent">
            <span className="label acc">{t("Envoyé à Aegis")}</span>
            {lines.map(([k, v, out]) => (
              <code key={k} className={v !== out ? "changed" : ""}>
                <span className="mask-k">{k}=</span>
                {out}
              </code>
            ))}
          </div>
          <figcaption className="src">{t("Exemple illustratif")}</figcaption>
        </figure>
        <div className="flow-cols">
          <Reveal className="flow-col">
            <h3 className="h3">{t("Ce que l'agent lit")}</h3>
            <ul>
              <li>{t("Pods, services, namespaces et ingress")}</li>
              <li>{t("Conteneurs, ports et volumes")}</li>
              <li>{t("Le schéma de vos bases : tables et colonnes")}</li>
            </ul>
          </Reveal>
          <Reveal className="flow-col" delay={0.06}>
            <h3 className="h3">{t("Ce qu'il masque avant l'envoi")}</h3>
            <ul>
              <li>
                {t(
                  "Les variables dont le nom contient PASS, SECRET, TOKEN, KEY ou AUTH",
                )}
              </li>
              <li>{t("Les mots de passe dans les URL de connexion")}</li>
              <li>{t("Les secrets repérés dans les lignes de commande")}</li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
