"use client";
import { SiteFooter, SiteNav, signupEventType } from "../site/Chrome";
import { useLanguage } from "../../i18n/Language";
import { SmoothScroll } from "../site/motion";
import "../home/home.css";
import { Signup } from "../home/sections/Signup";
import { KubernetesBenefits } from "./sections/KubernetesBenefits";
import { KubernetesFaq } from "./sections/KubernetesFaq";
import { KubernetesHero } from "./sections/KubernetesHero";
import { KubernetesProblems } from "./sections/KubernetesProblems";
import { KubernetesTransparency } from "./sections/KubernetesTransparency";

export default function KubernetesPage() {
  const { locale } = useLanguage();
  return (
    <SmoothScroll>
      <div className="lp kubernetes">
        <SiteNav page="kubernetes" />
        <main>
          <KubernetesHero />
          <KubernetesProblems />
          <KubernetesTransparency />
          <KubernetesBenefits />
          <KubernetesFaq />
          <Signup
            ctaLabel="Créer mon compte gratuit"
            eventType={signupEventType(locale, "kubernetes")}
            lead="100 tokens offerts à l'inscription — de quoi scanner votre premier cluster, sans carte bancaire."
          />
        </main>
        <SiteFooter />
      </div>
    </SmoothScroll>
  );
}
