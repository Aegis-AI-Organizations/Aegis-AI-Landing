"use client";
import { useId, useState } from "react";
import { useLanguage } from "../../../i18n/Language";
import { contactHref } from "../../site/Chrome";
import { Reveal } from "../../site/motion";
import {
  DAYS_PER_MONTH,
  TOKEN_COST,
  plans,
  pricingContent,
  recommend,
  tokensPerTest,
  type Perimeter,
} from "../pricingContent";

const MAX = 999;
const clamp = (raw: string) => {
  const n = Math.floor(Number(raw));
  return Number.isFinite(n) ? Math.min(MAX, Math.max(0, n)) : 0;
};
const KINDS = ["ip", "api", "webapp"] as const;

/** Les offres, avec le périmètre au-dessus : l'offre adaptée s'allume dans la grille. */
export function Offers() {
  const { locale } = useLanguage();
  const c = pricingContent[locale];
  const id = useId();
  const [p, setP] = useState<Perimeter>({ ip: 10, api: 5, webapp: 1 });
  const fmt = (n: number) =>
    new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-GB")
      .format(n)
      .replace(/ | /g, " ");
  const perTest = tokensPerTest(p);
  const fit = recommend(perTest);
  const step = (k: (typeof KINDS)[number], d: number) =>
    setP((prev) => ({ ...prev, [k]: Math.min(MAX, Math.max(0, prev[k] + d)) }));

  return (
    <section className="sec offers" id="offres">
      <div className="wrap">
        <div className="scope-bar">
          <span className="label">{c.scopeLabel}</span>
          <div className="scope-fields">
            {KINDS.map((k) => (
              <div className="scope-field" key={k}>
                <label htmlFor={`${id}-${k}`}>{c.inputs[k]}</label>
                <div className="calc-step">
                  <button
                    type="button"
                    aria-label={c.less(c.inputs[k])}
                    disabled={p[k] === 0}
                    onClick={() => step(k, -1)}
                  >
                    −
                  </button>
                  <input
                    id={`${id}-${k}`}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={MAX}
                    value={p[k]}
                    onChange={(e) =>
                      setP((prev) => ({ ...prev, [k]: clamp(e.target.value) }))
                    }
                  />
                  <button
                    type="button"
                    aria-label={c.more(c.inputs[k])}
                    disabled={p[k] === MAX}
                    onClick={() => step(k, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
          <p className="scope-result" role="status" aria-live="polite">
            {fit
              ? c.usage(fmt(perTest), fmt(perTest * DAYS_PER_MONTH))
              : c.empty}
          </p>
        </div>

        <ol className="plans">
          {plans.map((plan, i) => {
            const isFit = plan.id === fit;
            return (
              <Reveal
                key={plan.id}
                as="li"
                className={`plan ${isFit ? "fit" : ""}`}
                data-plan={plan.id}
                delay={i * 0.06}
              >
                <span className="plan-flag" aria-hidden={!isFit}>
                  {isFit ? c.fits : " "}
                </span>
                <span className="label">{c.names[plan.id]}</span>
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
                <div className="plan-cta">
                  {plan.id === "pilote" ? (
                    <a
                      className="btn primary"
                      href={`/${locale}/candidature/pilot`}
                    >
                      {c.pilotCta}
                    </a>
                  ) : plan.id === "entreprise" ? (
                    <a className="btn ghost" href={contactHref(c.quoteSubject)}>
                      {c.contact}
                    </a>
                  ) : (
                    <span className="plan-soon">{c.soon}</span>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ol>

        <ul className="token-rule" aria-label={c.tokensLabel}>
          <li className="token-def">{c.tokenDef}</li>
          {KINDS.map((k) => (
            <li key={k}>
              {c.targets[k]} <b>{TOKEN_COST[k]}</b>
            </li>
          ))}
          <li className="token-roll">{c.rolloverTitle}</li>
        </ul>
        <p className="plans-base">
          <b>{c.baseTitle}</b> {c.base.join(" · ")}
        </p>
        <p className="src">{c.planned}</p>
      </div>
    </section>
  );
}
