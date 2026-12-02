"use client";
import { useLanguage } from "../../../i18n/Language";
import { Reveal, ScrollText } from "../../site/motion";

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
        <div className="phead">
          <span className="label">{t("Architecture")}</span>
          <ScrollText
            className="h2 two-tone"
            parts={[
              t("Quatre briques,"),
              { text: t("une isolation stricte."), tone: "em" },
            ]}
          />
        </div>
        <Reveal as="figure" className="amap" aria-label={t("Architecture")}>
          <div className="amap-zone you">
            <span className="amap-z">{t("Chez vous")}</span>
            <div className="amap-node">
              <b>1</b>
              <span>{t("Agent Rust")}</span>
              <small>{t("lecture seule")}</small>
            </div>
          </div>
          <div className="amap-link">
            <span className="amap-tag">
              <b>4</b>
              <span>mTLS</span>
            </span>
            <span className="amap-line" aria-hidden="true" />
            <span className="amap-b">{t("Frontière")}</span>
          </div>
          <div className="amap-zone aegis">
            <span className="amap-z">{t("Chez Aegis · France")}</span>
            <div className="amap-node">
              <b>3</b>
              <span>Temporal</span>
              <small>{t("orchestration")}</small>
            </div>
            <span className="amap-down" aria-hidden="true" />
            <div className="amap-sandboxes">
              {[0, 1, 2].map((i) => (
                <div className="amap-node sm" key={i}>
                  {i === 0 && <b>2</b>}
                  <span>gVisor</span>
                </div>
              ))}
            </div>
            <span className="amap-down" aria-hidden="true" />
            <div className="amap-node clone">
              <span>{t("Clone isolé")}</span>
              <small>
                <b>4</b>
                <span>Cilium</span>
                <span aria-hidden="true">·</span>
                <span>{t("aucun accès à la production")}</span>
              </small>
            </div>
          </div>
        </Reveal>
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
