"use client";
import { useId, useState } from "react";
import { useLanguage } from "../../../i18n/Language";
import { ScrollText } from "../../site/motion";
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

/** Estime l'offre adaptée à partir du périmètre testé chaque jour. */
export function Calculator() {
  const { locale } = useLanguage();
  const c = pricingContent[locale];
  const id = useId();
  const [p, setP] = useState<Perimeter>({ ip: 10, api: 5, webapp: 1 });
  const fmt = (n: number) =>
    new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-GB")
      .format(n)
      .replace(/ | /g, " ");
  const perTest = tokensPerTest(p);
  const plan = recommend(perTest);
  const kinds = ["ip", "api", "webapp"] as const;
  const priceOf = (id: string) => {
    const found = plans.find((x) => x.id === id);
    return found?.price ? `${found.price} € ${c.month}` : c.prices.quote;
  };
  return (
    <section className="sec">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[c.calcTitle, { text: c.calcAccent, tone: "em" }]}
          />
          <div className="side">
            <span className="label">{c.calcLabel}</span>
            <p>{c.calcSide}</p>
          </div>
        </div>
        <div className="calc">
          <div className="calc-inputs">
            {kinds.map((k) => (
              <div className="calc-field" key={k}>
                <div className="calc-name">
                  <label htmlFor={`${id}-${k}`}>{c.inputs[k]}</label>
                  <span>{c.each(TOKEN_COST[k])}</span>
                </div>
                <div className="calc-step">
                  <button
                    type="button"
                    aria-label={c.less(c.inputs[k])}
                    disabled={p[k] === 0}
                    onClick={() =>
                      setP((prev) => ({
                        ...prev,
                        [k]: Math.max(0, prev[k] - 1),
                      }))
                    }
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
                    onClick={() =>
                      setP((prev) => ({
                        ...prev,
                        [k]: Math.min(MAX, prev[k] + 1),
                      }))
                    }
                  >
                    +
                  </button>
                </div>
                <span className="calc-sum">= {fmt(p[k] * TOKEN_COST[k])}</span>
              </div>
            ))}
            <div className="calc-total">
              <span>{c.total}</span>
              <b>{fmt(perTest)}</b>
            </div>
          </div>
          <div className="calc-result" role="status" aria-live="polite">
            {plan ? (
              <>
                <span className="label acc">{c.fits}</span>
                <b className="calc-plan">{c.names[plan]}</b>
                <span className="calc-price">{priceOf(plan)}</span>
                <span className="calc-line">{c.perTest(fmt(perTest))}</span>
                <span className="calc-line">
                  {c.perMonth(fmt(perTest * DAYS_PER_MONTH))}
                </span>
                {plan === "entreprise" && (
                  <span className="calc-note">{c.beyond}</span>
                )}
              </>
            ) : (
              <span className="calc-note">{c.empty}</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
