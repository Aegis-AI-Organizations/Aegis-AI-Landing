"use client";
import { useLanguage } from "../../../i18n/Language";
import { Reveal, ScrollText } from "../../site/motion";
import { plans, pricingContent } from "../pricingContent";

export function Plans() {
  const { locale } = useLanguage();
  const c = pricingContent[locale];
  const fmt = (n: number) =>
    new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-GB")
      .format(n)
      .replace(/ | /g, " ");
  return (
    <section className="sec" id="offres">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[c.plansTitle, { text: c.plansAccent, tone: "em" }]}
          />
          <div className="side">
            <span className="label">{c.plansLabel}</span>
            <p>{c.plansSide}</p>
          </div>
        </div>
        <ol className="plans">
          {plans.map((plan, i) => (
            <Reveal
              key={plan.id}
              as="li"
              className={`plan ${plan.id === "pro" ? "hi" : ""}`}
              delay={i * 0.06}
            >
              <span className={`label ${plan.id === "pro" ? "acc" : ""}`}>
                {c.names[plan.id]}
              </span>
              <b className="plan-price">
                {plan.price === 0
                  ? c.prices.free
                  : plan.price === null
                    ? c.prices.quote
                    : `${plan.price} €`}
                {plan.price ? <small> {c.month}</small> : null}
              </b>
              <span className="plan-volume">
                {plan.tokens
                  ? c.tokensMonth(fmt(plan.tokens))
                  : c.volumes[plan.id as "pilote" | "entreprise"]}
              </span>
              <ul>
                {c.features[plan.id].map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
        <div className="plans-foot">
          <p className="plans-base">
            <b>{c.baseTitle}</b> {c.base.join(" · ")}
          </p>
          <p className="src">{c.planned}</p>
        </div>
      </div>
    </section>
  );
}
