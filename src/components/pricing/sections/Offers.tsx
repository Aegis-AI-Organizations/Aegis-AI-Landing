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
              <b className={`plan-price ${plan.price === null ? "quote" : ""}`}>
                {plan.price === null ? c.quote : `${plan.price} €`}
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
                ) : plan.id === "entreprise" ? (
                  <a className="plan-link" href={contactHref(c.quoteSubject)}>
                    {c.contact} →
                  </a>
                ) : (
                  <span className="plan-soon">{c.soon}</span>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
        <div className="plan-foot">
          <ul className="flow-chips plan-trust">
            {c.trust.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className="plan-unsure">
            {c.unsure}{" "}
            <a href={`/${locale}/candidature/pilot`}>{c.pilotCta} →</a>
          </p>
        </div>
      </div>
    </section>
  );
}
