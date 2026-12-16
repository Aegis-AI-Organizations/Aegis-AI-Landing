"use client";
import type { AttributionEventType } from "@/lib/attribution";
import { useLanguage } from "../../../i18n/Language";
import { CONTACT_EMAIL, PilotButton, contactHref } from "../../site/Chrome";
import { ScrollText } from "../../site/motion";

export function Pilot({
  ctaLabel = "Démarrer un pilote",
  eventType,
}: {
  ctaLabel?: string;
  eventType?: AttributionEventType;
}) {
  const { locale, t } = useLanguage();
  return (
    <section className="sec pilot-sec">
      <div className="wrap">
        <div className="offer" id="pilote">
          <div className="offer-copy">
            <span className="label acc">
              {t("Programme pilote · 3 places")}
            </span>
            <ScrollText
              className="h2 two-tone"
              parts={[
                t("Vos premières failles,"),
                { text: t("le jour même."), tone: "em" },
              ]}
            />
            <p className="lead">{t("Vos rapports restent à vous.")}</p>
            <div className="pilot-cta">
              <PilotButton
                className="btn primary xl"
                label={t(ctaLabel)}
                href={`/${locale}/candidature/pilot`}
                eventType={eventType}
              />
            </div>
            <ul className="terms">
              <li>{t("90 jours gratuits")}</li>
              <li>{t("Sans engagement")}</li>
              <li>{t("Sans carte bancaire")}</li>
            </ul>
            <p className="mailto">
              {t("ou écrivez-nous à")}{" "}
              <a href={contactHref(t("Pilote Aegis AI"))}>{CONTACT_EMAIL}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
