"use client";
import { useLanguage } from "../../../i18n/Language";
import { ConsoleDemo } from "../../home/ConsoleDemo";
import { PilotButton } from "../../site/Chrome";
import { Reveal, SplitTitle } from "../../site/motion";

export function TechHero() {
  const { locale, t } = useLanguage();
  return (
    <section className="hero tech-hero">
      <div className="wrap hero-copy">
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
            "Chaque faille arrive avec sa preuve et son correctif. Voici sur quoi le produit repose et ce qu'il couvre aujourd'hui.",
          )}
        </Reveal>
        <Reveal className="actions" delay={0.45}>
          <PilotButton
            label={t("Démarrer un pilote")}
            href={`/${locale}/candidature/pilot`}
          />
        </Reveal>
      </div>
      <Reveal className="wrap tech-console" delay={0.4}>
        <div className="tour-stage">
          <div className="tour-dash">
            <ConsoleDemo view="findings" />
          </div>
        </div>
        <p className="tour-caption">
          {t(
            "Données de démonstration : une faille, sa preuve, son correctif.",
          )}
        </p>
      </Reveal>
    </section>
  );
}
