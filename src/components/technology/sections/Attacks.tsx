"use client";
import { useLanguage } from "../../../i18n/Language";
import { Term } from "../Term";
import { Reveal, ScrollText } from "../../site/motion";

/** Comment les attaques sont menées : trois rôles d'agents IA. */
export function Attacks() {
  const { t } = useLanguage();
  const roles = [
    [
      t("L'orchestrateur"),
      t(
        "Il planifie l'analyse de la cible et coordonne les deux autres agents.",
      ),
    ],
    [
      t("L'expert en cybersécurité"),
      t(
        "Il évalue les risques, formule des hypothèses d'exploitation et interprète les résultats.",
      ),
    ],
    [
      t("L'exécutant"),
      t(
        "Il lance uniquement les outils autorisés et rédige la correction, sans jamais l'appliquer.",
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
              t("Trois agents IA,"),
              { text: t("une seule cible : le clone."), tone: "em" },
            ]}
          />
          <div className="side">
            <span className="label">{t("Les attaques")}</span>
            <p>
              {t("Chaque agent a un rôle précis.")}{" "}
              <Term id="temporal">Temporal</Term> {t("enchaîne leurs étapes,")}{" "}
              <Term id="gvisor">gVisor</Term> {t("isole chacune d'elles.")}
            </p>
          </div>
        </div>
        <ol className="crew">
          {roles.map(([name, text], i) => (
            <Reveal key={name} as="li" delay={i * 0.08}>
              <span className="crew-n">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="h3">{name}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ol>
        <p className="crew-target">
          <span className="label acc">{t("Cible")}</span>
          {t(
            "Le clone isolé, détruit après chaque session. Jamais votre production.",
          )}
        </p>
      </div>
    </section>
  );
}
