"use client";
import { useLanguage } from "../../../i18n/Language";
import { Reveal, ScrollText } from "../../site/motion";
import { FixVisual, ReplayVisual } from "./visuals";

export function ProofFix() {
  const { locale, t } = useLanguage();
  return (
    <section className="sec proof">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[
              t("Une faille, sa preuve,"),
              { text: t("son correctif déjà testé."), tone: "em" },
            ]}
          />
          <div className="side">
            <span className="label">{t("La preuve et le correctif")}</span>
          </div>
        </div>
        <div className="proof-steps">
          <Reveal as="figure" className="proof-step">
            <span className="proof-n">1</span>
            <p>
              {t(
                "La requête, la réponse et ce qu'elle a permis d'obtenir sur le clone. Vous qualifiez la faille sur des faits.",
              )}
            </p>
            <ReplayVisual />
            <figcaption className="src">{t("Exemple illustratif")}</figcaption>
          </Reveal>
          <Reveal as="figure" className="proof-step" delay={0.08}>
            <span className="proof-n">2</span>
            <p>
              {t(
                "Le correctif est proposé, puis l'attaque est rejouée pour vérifier qu'elle échoue.",
              )}
            </p>
            <FixVisual />
            <figcaption className="src">{t("Exemple illustratif")}</figcaption>
          </Reveal>
        </div>
        <a className="proof-link" href={`/${locale}#securite`}>
          {t("Voir comment nous protégeons votre production")} →
        </a>
      </div>
    </section>
  );
}
