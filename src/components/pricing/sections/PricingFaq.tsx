"use client";
import { useState } from "react";
import { useLanguage } from "../../../i18n/Language";
import { ScrollText } from "../../site/motion";
import { pricingContent } from "../pricingContent";

export function PricingFaq() {
  const { locale } = useLanguage();
  const c = pricingContent[locale];
  const [open, setOpen] = useState(0);
  return (
    <section className="sec">
      <div className="wrap faq-wrap">
        <div className="faq-side">
          <span className="label">{c.faqLabel}</span>
          <ScrollText
            className="h2 two-tone"
            parts={[c.faqTitle, { text: c.faqAccent, tone: "em" }]}
          />
        </div>
        <div>
          {c.faqs.map(([q, a], i) => (
            <div key={q} className={`qa ${open === i ? "open" : ""}`}>
              <button
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                {q}
                <span className="ic" />
              </button>
              <div className="ans">
                <div>
                  <p>{a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
