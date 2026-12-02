"use client";
import { useLanguage } from "../../../i18n/Language";
import { TransparencyDiagram } from "../../home/TransparencyDiagram";
import { Reveal, ScrollText } from "../../site/motion";

export function Architecture() {
  const { t } = useLanguage();
  const zones = [
    {
      label: t("Chez vous"),
      start: 1,
      steps: [
        [
          t("Agent Rust"),
          t("Un agent en lecture seule chez vous, écrit en Rust."),
        ],
      ],
    },
    {
      label: t("Chez Aegis · France"),
      start: 2,
      isAegis: true,
      steps: [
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
      ],
    },
    {
      label: t("Entre les deux"),
      start: 4,
      steps: [
        [
          t("Zero-trust de bout en bout"),
          t(
            "mTLS entre composants, politiques réseau Cilium, aucun accès permanent à la production.",
          ),
        ],
      ],
    },
  ];
  return (
    <section className="sec tech-arch">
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
            <p>
              {t(
                "Une empreinte minimale chez vous, tout le travail offensif chez Aegis.",
              )}
            </p>
          </div>
        </div>
        <div className="td-grid">
          <TransparencyDiagram
            ariaLabel={t("Architecture d'Aegis")}
            labels={{
              aegis: `${t("Chez Aegis · France")} · 3 · Temporal`,
              agent: `1 · ${t("Agent Rust")}`,
              top: `2 · ${t("Clone isolé")} · gVisor`,
              wire: "4 · mTLS · Cilium",
            }}
          />
          <div className="zones">
            {zones.map((z, g) => (
              <Reveal
                key={g}
                className={`zone ${z.isAegis ? "aegis" : ""}`}
                role="group"
                aria-label={z.label}
                delay={g * 0.08}
              >
                <span className={`label ${z.isAegis ? "acc" : ""}`}>
                  {z.label}
                </span>
                <ol start={z.start}>
                  {z.steps.map(([title, text], i) => (
                    <li key={title}>
                      <span className="n">{z.start + i}</span>
                      <h3 className="h3">{title}</h3>
                      <p>{text}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
