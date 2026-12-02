"use client";
import { useLanguage } from "../../../i18n/Language";
import { Reveal, ScrollText } from "../../site/motion";
import { FixVisual, ReplayVisual } from "./visuals";

export function ProofFix() {
  const { locale, t } = useLanguage();
  const title = `${t("Constat")} · ${t("Injection SQL · api-users")}`;
  return (
    <section className="sec proof">
      <div className="wrap">
        <div className="phead">
          <span className="label">{t("La preuve et le correctif")}</span>
          <ScrollText
            className="h2 two-tone"
            parts={[
              t("Une faille, sa preuve,"),
              { text: t("son correctif déjà testé."), tone: "em" },
            ]}
          />
        </div>
        <Reveal as="figure" className="pwin" aria-label={title}>
          <div className="pwin-bar">
            <span className="pwin-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="pwin-title">{title}</span>
            <span className="sev crit">CVSS 9.8</span>
          </div>
          <div className="pwin-body">
            <div className="pwin-pane">
              <span className="pwin-step">
                <b>1</b>
                <span>{t("La preuve")}</span>
              </span>
              <p>
                {t(
                  "La requête, la réponse et ce qu'elle a permis d'obtenir sur le clone. Vous qualifiez la faille sur des faits.",
                )}
              </p>
              <ReplayVisual />
            </div>
            <div className="pwin-pane">
              <span className="pwin-step">
                <b>2</b>
                <span>{t("Le correctif")}</span>
              </span>
              <p>
                {t(
                  "Le correctif est proposé, puis l'attaque est rejouée pour vérifier qu'elle échoue.",
                )}
              </p>
              <FixVisual />
            </div>
          </div>
        </Reveal>
        <div className="proof-foot">
          <span className="src">{t("Exemple illustratif")}</span>
          <a className="proof-link" href={`/${locale}#securite`}>
            {t("Voir comment nous protégeons votre production")} →
          </a>
        </div>
      </div>
    </section>
  );
}
