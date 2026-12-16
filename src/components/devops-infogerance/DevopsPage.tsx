"use client";
import { SiteFooter, SiteNav, signupEventType } from "../site/Chrome";
import { useLanguage } from "../../i18n/Language";
import { SmoothScroll } from "../site/motion";
import "../home/home.css";
import { Signup } from "../home/sections/Signup";
import { DevopsBenefits } from "./sections/DevopsBenefits";
import { DevopsFaq } from "./sections/DevopsFaq";
import { DevopsHero } from "./sections/DevopsHero";
import { DevopsProblems } from "./sections/DevopsProblems";
import { DevopsTransparency } from "./sections/DevopsTransparency";

export default function DevopsPage() {
  const { locale } = useLanguage();
  return (
    <SmoothScroll>
      <div className="lp devops-infogerance">
        <SiteNav page="devopsInfogerance" />
        <main>
          <DevopsHero />
          <DevopsProblems />
          <DevopsTransparency />
          <DevopsBenefits />
          <DevopsFaq />
          <Signup
            ctaLabel="Créer mon compte gratuit"
            eventType={signupEventType(locale, "devops_infogerance")}
            lead="100 tokens offerts à l'inscription — de quoi scanner votre premier client, sans carte bancaire."
          />
        </main>
        <SiteFooter />
      </div>
    </SmoothScroll>
  );
}
