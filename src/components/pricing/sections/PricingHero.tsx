"use client";
import { useLanguage } from "../../../i18n/Language";
import { Reveal, SplitTitle } from "../../site/motion";
import { pricingContent } from "../pricingContent";

export function PricingHero() {
  const { locale } = useLanguage();
  const c = pricingContent[locale];
  return (
    <section className="pricing-hero">
      <div className="wrap pricing-hero-copy">
        <Reveal as="span" className="label acc">
          {c.label}
        </Reveal>
        <SplitTitle
          as="h1"
          className="h1 display"
          lines
          parts={[c.title, { text: c.accent, tone: "em" }]}
        />
        <Reveal as="p" className="lead" delay={0.3}>
          {c.intro}
        </Reveal>
      </div>
    </section>
  );
}
