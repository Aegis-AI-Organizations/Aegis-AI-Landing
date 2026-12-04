"use client";
import { SiteFooter, SiteNav } from "../site/Chrome";
import { SmoothScroll } from "../site/motion";
import "../home/home.css";
import { Pilot } from "../home/sections/Pilot";
import "./pricing.css";
import { Compare } from "./sections/Compare";
import { Offers } from "./sections/Offers";
import { PricingFaq } from "./sections/PricingFaq";
import { PricingHero } from "./sections/PricingHero";
import { Simulator } from "./sections/Simulator";

export default function Pricing() {
  return (
    <SmoothScroll>
      <div className="lp tech pricing">
        <SiteNav page="pricing" />
        <main>
          <PricingHero />
          <Offers />
          <Simulator />
          <Compare />
          <PricingFaq />
          <Pilot />
        </main>
        <SiteFooter />
      </div>
    </SmoothScroll>
  );
}
