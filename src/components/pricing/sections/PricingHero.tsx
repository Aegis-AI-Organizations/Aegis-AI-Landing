"use client";
import { useLanguage } from "../../../i18n/Language";
import { PilotButton } from "../../site/Chrome";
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
        <Reveal className="actions" delay={0.45}>
          <PilotButton
            label={c.pilotCta}
            href={`/${locale}/candidature/pilot`}
          />
          <a className="btn ghost" href="#offres">
            {c.seePlans}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
