"use client";
import type { ReactNode } from "react";
import { useLanguage } from "../../../i18n/Language";
import { Term } from "../Term";
import { Reveal, ScrollText } from "../../site/motion";

type Layer = { name: string; tech: ReactNode; text: string };

/** L'architecture en couches, de chez vous jusqu'au clone. */
export function Architecture() {
  const { t } = useLanguage();
  const you: Layer[] = [
    {
      name: t("Votre infrastructure"),
      tech: (
        <>
          <Term id="kubernetes">Kubernetes</Term> ·{" "}
          <Term id="docker">Docker</Term>
        </>
      ),
      text: t("Les attaques visent le clone, pas votre production."),
    },
    {
      name: t("Agent Rust"),
      tech: t("collecte de structure"),
      text: t(
        "Un agent Rust chez vous, avec des accès adaptés au mode de déploiement.",
      ),
    },
  ];
  const aegis: Layer[] = [
    {
      name: t("Orchestration Temporal"),
      tech: <Term id="temporal">Temporal</Term>,
      text: t(
        "L'état de chaque analyse est sauvegardé en continu : après une panne, elle reprend là où elle s'est arrêtée.",
      ),
    },
    {
      name: t("Isolation gVisor"),
      tech: <Term id="gvisor">gVisor</Term>,
      text: t(
        "gVisor fournit un noyau en espace utilisateur aux charges isolées pour réduire leur exposition au noyau de l'hôte.",
      ),
    },
    {
      name: t("Clone isolé"),
      tech: t("détruit après chaque session"),
      text: t("La seule cible des attaques."),
    },
  ];
  const row = (l: Layer, i: number) => (
    <Reveal key={l.name} as="li" className="layer" delay={i * 0.06}>
      <div className="layer-name">
        <b>{l.name}</b>
        {l.tech && <span className="layer-tech">{l.tech}</span>}
      </div>
      <p>{l.text}</p>
    </Reveal>
  );
  return (
    <section className="sec">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[
              t("De chez vous au clone,"),
              { text: t("couche par couche."), tone: "em" },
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
        <figure className="layers" aria-label={t("Architecture d'Aegis")}>
          <span className="label layers-zone">{t("Chez vous")}</span>
          <ol>{you.map(row)}</ol>
          <div className="layers-edge">
            <span className="label acc">{t("Frontière")}</span>
            <span className="layers-edge-tech">
              <Term id="zerotrust">{t("Zero-trust de bout en bout")}</Term> ·{" "}
              <Term id="mtls">mTLS</Term> · <Term id="cilium">Cilium</Term>
            </span>
          </div>
          <span className="label acc layers-zone">
            {t("Chez Aegis · France")}
          </span>
          <ol>{aegis.map((l, i) => row(l, i + you.length))}</ol>
        </figure>
      </div>
    </section>
  );
}
