"use client";
import { useRef } from "react";
import { useLanguage } from "../../../i18n/Language";
import { PilotButton } from "../../site/Chrome";
import { Reveal, SplitTitle, useInView } from "../../site/motion";

/** La vie d'une session, de la lecture à la destruction du clone. */
function SessionLine() {
  const { t } = useLanguage();
  const ref = useRef<HTMLOListElement>(null);
  const seen = useInView(ref, 0.3);
  const steps = [
    [t("Lecture"), t("noms · versions · connexions")],
    [t("Clone"), t("copie isolée chez Aegis")],
    [t("Attaques"), t("sur la copie uniquement")],
    [t("Preuve"), t("requête · réponse · résultat")],
    [t("Correctif"), t("proposé, vérifié sur le clone")],
    [t("Destruction"), t("après chaque session")],
  ];
  return (
    <div className="session-block">
      <div className="session-head">
        <span className="label acc">{t("La vie d'une session")}</span>
        <h2 className="h3 session-title">
          {t(
            "Six étapes, de la lecture de votre infrastructure à la destruction du clone.",
          )}
        </h2>
      </div>
      <ol
        ref={ref}
        className={`session ${seen ? "in" : ""}`}
        aria-label={t("La vie d'une session")}
      >
        {steps.map(([name, detail], i) => (
          <li key={name} style={{ "--i": i } as React.CSSProperties}>
            <span className="session-dot" aria-hidden="true" />
            <span className="session-n">{String(i + 1).padStart(2, "0")}</span>
            <b>{name}</b>
            <span className="session-detail">{detail}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function TechHero() {
  const { locale, t } = useLanguage();
  return (
    <section className="tech-hero">
      <div className="wrap tech-hero-copy">
        <Reveal as="span" className="label acc">
          {t("Technologie")}
        </Reveal>
        <SplitTitle
          as="h1"
          className="h1 display"
          lines
          parts={[
            t("Ce que vous recevez."),
            { text: t("Comment c'est construit."), tone: "em" },
          ]}
        />
        <Reveal as="p" className="lead" delay={0.3}>
          {t(
            "Chaque faille arrive avec sa preuve et un correctif proposé, vérifié dans un environnement isolé. Voici sur quoi le produit repose et ce qu'il couvre aujourd'hui.",
          )}
        </Reveal>
        <Reveal className="actions" delay={0.45}>
          <PilotButton
            label={t("Démarrer un pilote")}
            href={`/${locale}/candidature/pilot`}
          />
        </Reveal>
      </div>
      <div className="wrap">
        <SessionLine />
      </div>
    </section>
  );
}
