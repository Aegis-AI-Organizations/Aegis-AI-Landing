"use client";
import { useLanguage } from "../../../i18n/Language";
import { ScrollText } from "../../site/motion";

export function Architecture() {
  const { t } = useLanguage();
  const blocks = [
    [t("Agent Rust"), t("Un agent en lecture seule chez vous, écrit en Rust.")],
    [
      t("Isolation gVisor"),
      t(
        "Chaque attaque tourne dans son propre noyau en espace utilisateur. Rien n'atteint l'hôte.",
      ),
    ],
    [
      t("Orchestration Temporal"),
      t(
        "L'état de chaque analyse est sauvegardé en continu : après une panne, elle reprend là où elle s'est arrêtée.",
      ),
    ],
    [
      t("Zero-trust de bout en bout"),
      t(
        "mTLS entre composants, politiques réseau Cilium, aucun accès permanent à la production.",
      ),
    ],
  ];
  return (
    <section className="sec arch-sec">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[
              t("Quatre briques,"),
              { text: t("une isolation stricte."), tone: "em" },
            ]}
          />
          <div className="side">
            <span className="label">{t("Architecture")}</span>
          </div>
        </div>
        <ol className="blocks">
          {blocks.map(([title, text], i) => (
            <li key={title}>
              <span className="proof-n">{i + 1}</span>
              <h3 className="h3">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
