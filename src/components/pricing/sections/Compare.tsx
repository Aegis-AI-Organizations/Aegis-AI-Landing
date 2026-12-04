"use client";
import { useLanguage } from "../../../i18n/Language";
import { Reveal, ScrollText } from "../../site/motion";
import { plans, pricingContent } from "../pricingContent";

/** Le tableau des fonctionnalités, offre par offre. */
export function Compare() {
  const { locale } = useLanguage();
  const c = pricingContent[locale];
  return (
    <section className="sec">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[c.compareTitle, { text: c.compareAccent, tone: "em" }]}
          />
          <div className="side">
            <span className="label">{c.compareLabel}</span>
            <p>{c.compareSide}</p>
          </div>
        </div>
        <Reveal className="compare-scroll">
          <table className="compare" aria-label={c.compareCaption}>
            <thead>
              <tr>
                <th scope="col" />
                {plans.map((plan) => (
                  <th
                    scope="col"
                    key={plan.id}
                    className={plan.id === "pilote" ? "lead-col" : ""}
                  >
                    {c.names[plan.id]}
                  </th>
                ))}
              </tr>
            </thead>
            {c.compare.map((g) => (
              <tbody key={g.group}>
                <tr className="compare-group">
                  <th scope="rowgroup" colSpan={plans.length + 1}>
                    <span>{g.group}</span>
                  </th>
                </tr>
                {g.rows.map(([name, values]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    {values.map((v, i) => (
                      <td
                        key={plans[i].id}
                        className={plans[i].id === "pilote" ? "lead-col" : ""}
                      >
                        {v === true ? (
                          <span className="yes" aria-label={c.yes} role="img">
                            ✓
                          </span>
                        ) : v === false ? (
                          <span className="no" aria-label={c.no} role="img">
                            —
                          </span>
                        ) : (
                          v
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </Reveal>
      </div>
    </section>
  );
}
