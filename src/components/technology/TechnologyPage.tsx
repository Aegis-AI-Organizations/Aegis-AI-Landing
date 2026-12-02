"use client";
import { SiteFooter, SiteNav } from "../site/Chrome";
import { SmoothScroll } from "../site/motion";
import "../home/home.css";
import { Pilot } from "../home/sections/Pilot";
import { Architecture } from "./sections/Architecture";
import { TechHero } from "./sections/TechHero";
import { Anatomy } from "./sections/Anatomy";
import { Attacks } from "./sections/Attacks";
import { Harmless } from "./sections/Harmless";
import { Install } from "./sections/Install";
import { Reads } from "./sections/Reads";
import { Scope } from "./sections/Scope";

export default function TechnologyPage() {
  return (
    <SmoothScroll>
      <div className="lp tech">
        <SiteNav page="technology" />
        <main>
          <TechHero />
          <Install />
          <Reads />
          <Harmless />
          <Anatomy />
          <Attacks />
          <Architecture />
          <Scope />
          <Pilot />
        </main>
        <SiteFooter />
      </div>
    </SmoothScroll>
  );
}
