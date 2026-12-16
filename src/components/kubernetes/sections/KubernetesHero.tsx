"use client";
import { useLanguage } from "../../../i18n/Language";
import { PilotButton, signupEventType, signupHref } from "../../site/Chrome";
import { Reveal, SplitTitle } from "../../site/motion";

export function KubernetesHero() {
  const { locale, t } = useLanguage();
  return (
    <section className="tech-hero">
      <div className="wrap tech-hero-copy">
        <Reveal as="span" className="label acc">
          {t("Pour les équipes Kubernetes")}
        </Reveal>
        <SplitTitle
          as="h1"
          className="h1 display"
          parts={[
            t(
              "Votre cluster Kubernetes a des failles que personne ne corrige.",
            ),
          ]}
        />
        <Reveal as="p" className="lead" delay={0.3}>
          {t(
            "Chaque jour, Aegis clone votre environnement dans un espace isolé. Des agents IA y recherchent les mauvaises configurations, les expositions et les vulnérabilités, puis valident les corrections — sans jamais attaquer votre production.",
          )}
        </Reveal>
        <Reveal className="actions" delay={0.45}>
          <PilotButton
            label={t("Scanner mon cluster gratuitement")}
            href={signupHref(locale)}
            eventType={signupEventType(locale, "kubernetes")}
          />
        </Reveal>
      </div>
    </section>
  );
}
