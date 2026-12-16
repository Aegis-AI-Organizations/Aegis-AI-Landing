"use client";
import { useLanguage } from "../../../i18n/Language";
import { PilotButton, signupEventType, signupHref } from "../../site/Chrome";
import { Reveal, SplitTitle } from "../../site/motion";

export function DevopsHero() {
  const { locale, t } = useLanguage();
  return (
    <section className="tech-hero">
      <div className="wrap tech-hero-copy">
        <Reveal as="span" className="label acc">
          {t("Pour les prestataires Cloud, DevOps et infogérance")}
        </Reveal>
        <SplitTitle
          as="h1"
          className="h1 display"
          parts={[
            t(
              "Prouvez la sécurité de chaque cluster client, sans auditer tout votre parc à la main.",
            ),
          ]}
        />
        <Reveal as="p" className="lead" delay={0.3}>
          {t(
            "Aegis analyse quotidiennement des clones isolés de vos environnements et consolide les résultats de tous vos clients — sans exécuter de tests offensifs sur leur production.",
          )}
        </Reveal>
        <Reveal className="actions" delay={0.45}>
          <PilotButton
            label={t("Déployer un pilote sur mon parc")}
            href={signupHref(locale)}
            eventType={signupEventType(locale, "devops_infogerance")}
          />
        </Reveal>
      </div>
    </section>
  );
}
