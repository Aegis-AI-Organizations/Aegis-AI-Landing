"use client";
import { useLanguage } from "../../../i18n/Language";
import { PilotButton, contactHref } from "../../site/Chrome";
import { Reveal } from "../../site/motion";
import { plans, pricingContent } from "../pricingContent";

/** Les quatre offres en colonnes ouvertes ; seul le pilote est mis en avant. */
export function Offers() {
  const { locale } = useLanguage();
  const c = pricingContent[locale];
  return (
    <section className="sec offers" id="offres">
      <div className="wrap">
        <ol className="plans">
          {plans.map((plan, i) => (
            <Reveal
              key={plan.id}
              as="li"
              className={`plan ${plan.id === "pilote" ? "lead-plan" : ""}`}
              data-plan={plan.id}
              delay={i * 0.06}
            >
              <span className={`label ${plan.id === "pilote" ? "acc" : ""}`}>
                {c.names[plan.id]}
              </span>
              <b className="plan-price">
                {plan.price === 0 ? c.free : `${plan.price} €`}
              </b>
              <span className="plan-per">{c.per[plan.id]}</span>
              <p className="plan-desc">{c.descs[plan.id]}</p>
              <ul className="plan-feat">
                {c.features[plan.id].map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="plan-cta">
                {plan.id === "pilote" ? (
                  <PilotButton
                    label={c.pilotCta}
                    href={`/${locale}/candidature/pilot`}
                  />
                ) : plan.id === "business" ? (
                  <a className="plan-link" href={contactHref(c.quoteSubject)}>
                    {c.contact} →
                  </a>
                ) : (
                  <a
                    className="plan-link soon"
                    href={contactHref(c.soonSubject)}
                  >
                    {c.soon} →
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
        <ul className="plan-trust">
          {c.trust.map(([title, text], i) => (
            <Reveal key={title} as="li" delay={i * 0.06}>
              <b>{title}</b>
              <span>{text}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
