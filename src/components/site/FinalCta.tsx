"use client";
import { useLanguage } from "../../i18n/Language";
import { DASHBOARD_URL, Mark, PilotButton } from "./Chrome";
import { Reveal, ScrollText } from "./motion";

export function FinalCta() {
  const { locale, t } = useLanguage();
  return (
    <section className="sec">
      <div className="wrap">
        <Reveal className="surface cta">
          <div className="cta-copy">
            <span className="label acc">
              {t("Programme design partner · 3 places")}
            </span>
            <ScrollText
              className="h2"
              parts={[
                t("Les attaquants n'attendent pas votre prochain audit."),
              ]}
            />
            <p className="lead">
              {t(
                "90 jours gratuits sur votre infrastructure. Vos premières failles trouvées en 30 minutes.",
              )}
            </p>
            <div className="actions">
              <PilotButton
                label={t("Candidater")}
                href={`/${locale}/candidature/pilot`}
              />
              <PilotButton
                className="btn ghost"
                label={t("Parler à l'équipe")}
                href={DASHBOARD_URL}
              />
            </div>
          </div>
          <div className="orb" aria-hidden="true">
            <span className="ring" />
            <span className="ring r2" />
            <Mark size={68} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
