"use client";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../../i18n/Language";
import { PilotButton } from "../../site/Chrome";
import {
  Reveal,
  ScrollTrigger,
  SplitTitle,
  prefersReducedMotion,
} from "../../site/motion";
import { PrismScene, type TileState } from "../PrismScene";

const TECHS = [
  "Kubernetes",
  "Helm",
  "Terraform",
  "GitHub Actions",
  "GitLab CI",
  "Argo CD",
  "PostgreSQL",
  "AWS",
  "Google Cloud",
  "Azure",
];

export function Hero() {
  const { locale, t } = useLanguage();
  const section = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const durations = [3200, 2400, 2600];
    let current: 0 | 1 | 2 = 0;
    let timer = 0;
    const next = () => {
      current = ((current + 1) % 3) as 0 | 1 | 2;
      setPhase(current);
      timer = window.setTimeout(next, durations[current]);
    };
    timer = window.setTimeout(next, durations[0]);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    const heroEl = section.current;
    const sc = scene.current;
    if (!heroEl || !sc) return;
    const wide = window.matchMedia?.("(min-width: 981px)").matches ?? true;
    if (!wide || prefersReducedMotion()) return;
    const trigger = ScrollTrigger.create({
      trigger: heroEl,
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (s) =>
        sc.style.setProperty("--lift", `${150 + s.progress * 90}px`),
    });
    return () => trigger.kill();
  }, []);
  const states: Record<number, TileState> =
    phase === 1 ? { 2: "crit" } : phase === 2 ? { 2: "fixed" } : {};

  return (
    <section className="hero" ref={section}>
      <div className="wrap hero-copy">
        <Reveal as="span" className="badge">
          <span className="dot live" />
          {t("Bêta privée · 3 places pour un pilote gratuit")}
        </Reveal>
        <SplitTitle
          as="h1"
          className="h1 display"
          lines
          parts={[
            t("Attaquez le clone."),
            { text: t("Jamais la production."), tone: "em" },
          ]}
        />
        <Reveal as="p" className="lead" delay={0.35}>
          {t(
            "Des agents IA testent en continu une copie isolée de votre infrastructure, et vous livrent la correction.",
          )}
        </Reveal>
        <Reveal className="actions" delay={0.5}>
          <PilotButton
            label={t("Démarrer un pilote")}
            href={`/${locale}/candidature/pilot`}
          />
          <a className="btn ghost" href={`/${locale}#console`}>
            {t("Voir la console")}
          </a>
        </Reveal>
      </div>
      <Reveal className="hero-stage" delay={0.4}>
        <PrismScene ref={scene} attackEvery={520} states={states} />
      </Reveal>
      <div className="wrap stack hero-tools">
        <p className="small">
          {t("Fonctionne avec les outils que vous utilisez déjà")}
        </p>
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...TECHS, ...TECHS].map((name, i) => (
              <span className="tech" key={`${name}-${i}`}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
