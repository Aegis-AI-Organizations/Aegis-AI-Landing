"use client";
import { SiteFooter, SiteNav } from "../site/Chrome";
import { SmoothScroll } from "../site/motion";
import "../home/home.css";
import { Pilot } from "../home/sections/Pilot";
import "./pricing.css";
import { Calculator } from "./sections/Calculator";
import { Plans } from "./sections/Plans";
import { PricingFaq } from "./sections/PricingFaq";
import { PricingHero } from "./sections/PricingHero";
import { Tokens } from "./sections/Tokens";

export default function Pricing() {
  return (
    <SmoothScroll>
      <div className="lp tech pricing">
        <SiteNav page="pricing" />
        <main>
          <PricingHero />
          <Tokens />
          <Calculator />
          <Plans />
          <PricingFaq />
          <Pilot />
        </main>
        <SiteFooter />
      </div>
    </SmoothScroll>
  );
}
