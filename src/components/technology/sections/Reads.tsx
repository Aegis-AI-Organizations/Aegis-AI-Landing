"use client";
import { useLanguage } from "../../../i18n/Language";
import { Term } from "../Term";
import { Reveal, ScrollText } from "../../site/motion";

/** Ce que l'agent lit, et ce qu'il masque avant tout envoi. */
export function Reads() {
  const { t } = useLanguage();
  // [nom, avant le secret, secret, après le secret, remplaçant]
  const lines: [string, string, string, string, string | null][] = [
    ["API_TOKEN", "", "sk_live_8f2c91d4", "", "[REDACTED]"],
    [
      "DATABASE_URL",
      "postgres://app:",
      "S3cr3t",
      "@db/shop",
      "aegis-mock-secret",
    ],
    ["LOG_LEVEL", "info", "", "", null],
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
                "Les secrets sont masqués sur votre machine, avant de partir vers Aegis par un",
              )}{" "}
              <strong>
                {t("canal")} <Term id="mtls">mTLS</Term> {t("sortant")}
              </strong>
              .
            </p>
          </div>
        </div>
        <figure className="mask" aria-label={t("Avant et après le masquage")}>
          <div className="mask-row mask-head">
            <span className="label">{t("Sur votre machine")}</span>
            <span className="label acc">{t("Envoyé à Aegis")}</span>
          </div>
          {lines.map(([key, pre, secret, post, out]) => (
            <Reveal key={key} className="mask-row">
              <div className="mask-cell">
                <span className="mask-k">{key}</span>
                <span className="mask-tag">{t("Sur votre machine")}</span>
                <div className="mask-val">
                  <code>
                    {pre}
                    {secret && <mark className="mask-secret">{secret}</mark>}
                    {post}
                  </code>
                  <span className="mask-arrow" aria-hidden="true" />
                </div>
              </div>
              <div className="mask-cell sent">
                <span className="mask-k">{key}</span>
                <span className="mask-tag acc">{t("Envoyé à Aegis")}</span>
                <code>
                  {out === null ? (
                    <>
                      {pre}
                      <span className="mask-same">{t("inchangé")}</span>
                    </>
                  ) : (
                    <>
                      {pre}
                      <mark className="mask-out">{out}</mark>
                      {post}
                    </>
                  )}
                </code>
              </div>
            </Reveal>
          ))}
          <figcaption className="src">{t("Exemple illustratif")}</figcaption>
        </figure>
        <div className="flow-cols mask-lists">
          <Reveal className="flow-col">
            <h3 className="h3">{t("Ce que l'agent lit")}</h3>
            <ul>
              <li>
                <>
                  <Term id="pods">Pods</Term>, services,{" "}
                  <Term id="namespaces">namespaces</Term> {t("et")}{" "}
                  <Term id="ingress">ingress</Term>
                </>
              </li>
              <li>{t("Conteneurs, ports et volumes")}</li>
              <li>{t("Le schéma de vos bases : tables et colonnes")}</li>
            </ul>
          </Reveal>
          <Reveal className="flow-col" delay={0.06}>
            <h3 className="h3">{t("Ce qu'il masque avant l'envoi")}</h3>
            <ul>
              <li>{t("Variables nommées PASS, SECRET, TOKEN, KEY ou AUTH")}</li>
              <li>{t("Les mots de passe dans les URL de connexion")}</li>
              <li>{t("Les secrets repérés dans les lignes de commande")}</li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
