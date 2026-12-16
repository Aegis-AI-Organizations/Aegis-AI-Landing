"use client";
import { SiteFooter, SiteNav } from "../site/Chrome";
import { SmoothScroll } from "../site/motion";
import { Audience } from "./sections/Audience";
import { Faq } from "./sections/Faq";
import { Hero } from "./sections/Hero";
import { Pilot } from "./sections/Pilot";
import { Problem } from "./sections/Problem";
import { Story } from "./sections/Story";
import { Tour } from "./sections/Tour";
import { Transparency } from "./sections/Transparency";
import "./home.css";

export default function LandingPage() {
  return (
    <SmoothScroll>
      <div className="lp">
        <SiteNav page="home" />
        <main>
          <Hero />
          <Audience />
          <Problem />
          <Story />
          <Tour />
          <Transparency />
          <Faq />
          <Pilot />
        </main>
        <SiteFooter />
      </div>
    </SmoothScroll>
  );
}
