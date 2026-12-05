"use client";
import { useId, useState } from "react";
import { useLanguage } from "../../../i18n/Language";
import { contactHref } from "../../site/Chrome";
import { Reveal, ScrollText } from "../../site/motion";
import {
  DAYS_PER_MONTH,
  plans,
  pricingContent,
  recommend,
  tokensPerTest,
  type Perimeter,
} from "../pricingContent";

const MAX = 999;
const KINDS = ["ip", "api", "webapp"] as const;
/** Position sur la jauge : trois segments égaux, 0–30, 30–100 et 100–200 tokens par test. */
export const meterPosition = (perTest: number) => {
  if (perTest <= 30) return perTest / 30 / 3;
  if (perTest <= 100) return 1 / 3 + (perTest - 30) / 70 / 3;
  return 2 / 3 + Math.min(perTest - 100, 100) / 100 / 3;
};

const clamp = (raw: string) => {
  const n = Math.floor(Number(raw));
  return Number.isFinite(n) ? Math.min(MAX, Math.max(0, n)) : 0;
};

/** Simulateur : trois réglages à gauche, l'offre adaptée à droite, sur la grille de l'en-tête. */
export function Simulator() {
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
  const plan = plans.find((x) => x.id === fit);
  const set = (k: (typeof KINDS)[number], v: number) =>
    setP((prev) => ({ ...prev, [k]: Math.min(MAX, Math.max(0, v)) }));

  return (
    <section className="sec simulator">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[c.simTitle, { text: c.simAccent, tone: "em" }]}
          />
          <div className="side">
            <span className="label">{c.simLabel}</span>
            <p>{c.simSide}</p>
          </div>
        </div>
        <div className="sim">
          <div className="sim-inputs">
            {KINDS.map((k) => (
              <div className="sim-row" key={k}>
                <label htmlFor={`${id}-${k}`}>{c.inputs[k]}</label>
                <div className="sim-step">
                  <button
                    type="button"
                    aria-label={c.less(c.inputs[k])}
                    disabled={p[k] === 0}
                    onClick={() => set(k, p[k] - 1)}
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
                    onChange={(e) => set(k, clamp(e.target.value))}
                  />
                  <button
                    type="button"
                    aria-label={c.more(c.inputs[k])}
                    disabled={p[k] === MAX}
                    onClick={() => set(k, p[k] + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
            <div className="sim-row sim-total">
              <span>{c.perTest}</span>
              <b>{c.tokens(fmt(perTest))}</b>
            </div>
          </div>
          <Reveal className="sim-result" role="status" aria-live="polite">
            {fit && plan ? (
              <>
                <span className="label acc">{c.fits}</span>
                <b className="sim-plan">{c.names[fit]}</b>
                <span className="sim-price">
                  {plan.from ? `${c.from} ` : ""}
                  {plan.price} € {c.month} <small>{c.atOpening}</small>
                </span>
                <span className="sim-usage">
                  {c.usage(fmt(perTest * DAYS_PER_MONTH))}
                </span>
                <div className="sim-meter" aria-hidden="true">
                  <div className="sim-track">
                    <span
                      className="sim-fill"
                      style={{ width: `${meterPosition(perTest) * 100}%` }}
                    />
                  </div>
                  <div className="sim-scale">
                    {(["starter", "pro", "business"] as const).map((id) => (
                      <span key={id} className={id === fit ? "on" : ""}>
                        {c.names[id]} <em>{c.limits[id]}</em>
                      </span>
                    ))}
                  </div>
                </div>
                {fit === "business" ? (
                  <a className="sim-link" href={contactHref(c.quoteSubject)}>
                    {c.contact} →
                  </a>
                ) : (
                  <a className="sim-link" href={`/${locale}/candidature/pilot`}>
                    {c.simPilot} →
                  </a>
                )}
              </>
            ) : (
              <span className="sim-usage">{c.empty}</span>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
