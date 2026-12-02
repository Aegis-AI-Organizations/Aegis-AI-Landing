"use client";
import { SiteFooter, SiteNav } from "../site/Chrome";
import { SmoothScroll } from "../site/motion";
import "../home/home.css";
import { Pilot } from "../home/sections/Pilot";
import { Architecture } from "./sections/Architecture";
import { TechHero } from "./sections/TechHero";
import { Anatomy } from "./sections/Anatomy";
import { Scope } from "./sections/Scope";

export default function TechnologyPage() {
  return (
    <SmoothScroll>
      <div className="lp">
        <SiteNav page="technology" />
        <main>
          <TechHero />
          <Anatomy />
          <Architecture />
          <Scope />
          <Pilot />
        </main>
        <SiteFooter />
      </div>
    </SmoothScroll>
  );
}
