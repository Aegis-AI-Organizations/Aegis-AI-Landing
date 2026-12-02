"use client";
import { SiteFooter, SiteNav } from "../site/Chrome";
import { SmoothScroll } from "../site/motion";
import "../home/home.css";
import { Pilot } from "../home/sections/Pilot";
import { Architecture } from "./sections/Architecture";
import { PlatformHero } from "./sections/PlatformHero";
import { ProofFix } from "./sections/ProofFix";
import { Scope } from "./sections/Scope";

export default function PlatformPage() {
  return (
    <SmoothScroll>
      <div className="lp">
        <SiteNav page="platform" />
        <main>
          <PlatformHero />
          <ProofFix />
          <Architecture />
          <Scope />
          <Pilot />
        </main>
        <SiteFooter />
      </div>
    </SmoothScroll>
  );
}
