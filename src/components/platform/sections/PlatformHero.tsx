"use client";
import { useLanguage } from "../../../i18n/Language";
import { Reveal, SplitTitle } from "../../site/motion";

export function PlatformHero() {
  const { t } = useLanguage();
  return (
    <section className="wrap phero">
      <Reveal as="span" className="label acc">
        {t("La plateforme")}
      </Reveal>
      <SplitTitle
        as="h1"
        className="h1"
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
    </section>
  );
}
