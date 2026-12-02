"use client";
import { useLanguage } from "../../../i18n/Language";
import { Reveal, ScrollText } from "../../site/motion";

export function Finding() {
  const { locale, t } = useLanguage();
  const steps = [
    [
      t("La preuve"),
      t(
        "La requête, la réponse et ce qu'elle a permis d'obtenir sur le clone. Vous qualifiez la faille sur des faits.",
      ),
    ],
    [
      t("Le correctif"),
      t("La ligne de code ou de configuration à changer, prête à relire."),
    ],
    [
      t("La validation"),
      t(
        "L'attaque est rejouée sur le clone avec le correctif : elle doit échouer avant de vous être livrée.",
      ),
    ],
  ];
  return (
    <section className="sec">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[
              t("Une faille, sa preuve,"),
              { text: t("son correctif déjà testé."), tone: "em" },
            ]}
          />
          <div className="side">
            <span className="label">{t("Chaque constat")}</span>
            <p>
              {t(
                "Seulement les failles réellement exploitables, preuve à l'appui.",
              )}
            </p>
          </div>
        </div>
        <Reveal className="zone tech-steps">
          <ol>
            {steps.map(([title, text], i) => (
              <li key={title}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h3">{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
        <div className="flow-links tech-link">
          <a href={`/${locale}#securite`}>
            {t("Voir comment nous protégeons votre production")} →
          </a>
        </div>
      </div>
    </section>
  );
}
