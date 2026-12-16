"use client";
import type { AttributionEventType } from "@/lib/attribution";
import { useLanguage } from "../../../i18n/Language";
import {
  CONTACT_EMAIL,
  PilotButton,
  contactHref,
  signupHref,
} from "../../site/Chrome";
import { ScrollText } from "../../site/motion";

/**
 * CTA de conversion pour les pages personas (/kubernetes, /devops-infogerance) :
 * inscription directe plutôt que candidature pilote. Reprend l'habillage
 * visuel de Pilot.tsx (.pilot-sec/.offer/.offer-copy) sans sa copie, qui est
 * spécifique au programme pilote.
 */
export function Signup({
  ctaLabel,
  eventType,
  lead,
}: {
  ctaLabel: string;
  eventType: AttributionEventType;
  lead: string;
}) {
  const { locale, t } = useLanguage();
  return (
    <section className="sec pilot-sec">
      <div className="wrap">
        <div className="offer" id="inscription">
          <div className="offer-copy">
            <span className="label acc">{t("Inscription gratuite")}</span>
            <ScrollText
              className="h2 two-tone"
              parts={[
                t("Créez votre compte,"),
                { text: t("lancez votre premier scan."), tone: "em" },
              ]}
            />
            <p className="lead">{t(lead)}</p>
            <div className="pilot-cta">
              <PilotButton
                className="btn primary xl"
                label={t(ctaLabel)}
                href={signupHref(locale)}
                eventType={eventType}
              />
            </div>
            <ul className="terms">
              <li>{t("100 tokens offerts")}</li>
              <li>{t("Sans engagement")}</li>
              <li>{t("Sans carte bancaire")}</li>
            </ul>
            <p className="mailto">
              {t("ou écrivez-nous à")}{" "}
              <a href={contactHref(t("Inscription Aegis AI"))}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
