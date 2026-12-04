"use client";
import { useLanguage } from "../../../i18n/Language";
import { Reveal, ScrollText } from "../../site/motion";
import { TOKEN_COST, pricingContent } from "../pricingContent";

export function Tokens() {
  const { locale } = useLanguage();
  const c = pricingContent[locale];
  const kinds = ["ip", "api", "webapp"] as const;
  return (
    <section className="sec">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[c.tokensTitle, { text: c.tokensAccent, tone: "em" }]}
          />
          <div className="side">
            <span className="label">{c.tokensLabel}</span>
            <p>{c.tokensSide}</p>
          </div>
        </div>
        <ul className="token-rule">
          {kinds.map((k, i) => (
            <Reveal key={k} as="li" delay={i * 0.06}>
              <span className="token-kind">{c.targets[k]}</span>
              <b>{TOKEN_COST[k]}</b>
              <span className="token-unit">
                {c.tokenUnit(TOKEN_COST[k]).replace(/^\d+ /, "")}
              </span>
            </Reveal>
          ))}
        </ul>
        <div className="flow-cols token-notes">
          <Reveal className="flow-col">
            <h3 className="h3">{c.rolloverTitle}</h3>
            <p>{c.rolloverText}</p>
          </Reveal>
          <Reveal className="flow-col" delay={0.06}>
            <h3 className="h3">{c.exampleTitle}</h3>
            <p>{c.exampleLine}</p>
            <p className="token-math">
              <code>{c.exampleMath}</code>
              <span>{c.exampleMonth}</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
