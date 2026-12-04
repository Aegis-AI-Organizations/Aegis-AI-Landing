"use client";
import { SiteFooter, SiteNav } from "../site/Chrome";
import { SmoothScroll } from "../site/motion";
import "../home/home.css";
import { Pilot } from "../home/sections/Pilot";
import "./pricing.css";
import { Offers } from "./sections/Offers";
import { PricingFaq } from "./sections/PricingFaq";
import { PricingHero } from "./sections/PricingHero";

export default function Pricing() {
  return (
    <SmoothScroll>
      <div className="lp tech pricing">
        <SiteNav page="pricing" />
        <main>
          <PricingHero />
          <Offers />
          <PricingFaq />
          <Pilot />
        </main>
        <SiteFooter />
      </div>
    </SmoothScroll>
  );
}
