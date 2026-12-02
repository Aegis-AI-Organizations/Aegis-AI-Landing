"use client";
import { useLanguage } from "../../../i18n/Language";
import { Reveal, ScrollText } from "../../site/motion";

/** Pourquoi l'agent ne peut rien casser chez vous. */
export function Harmless() {
  const { t } = useLanguage();
  const facts = [
    [
      "non-root",
      t("Il tourne sous un utilisateur sans droits d'administration."),
    ],
    ["read-only", t("Son système de fichiers est en lecture seule.")],
    ["cap-drop=ALL", t("Aucun privilège système, aucune capacité Linux.")],
    ["1 binaire", t("Un seul binaire statique, sans dépendance à installer.")],
  ];
  return (
    <section className="sec">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[
              t("Un agent qui observe."),
              { text: t("Et qui ne peut rien casser."), tone: "em" },
            ]}
          />
          <div className="side">
            <span className="label">{t("Chez vous")}</span>
            <p>
              {t(
                "Écrit en Rust, pensé pour la plus petite surface d'attaque possible.",
              )}
            </p>
          </div>
        </div>
        <ul className="harmless">
          {facts.map(([k, text], i) => (
            <Reveal key={k} as="li" delay={i * 0.06}>
              <b>{k}</b>
              <p>{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
