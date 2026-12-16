"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import { useLanguage } from "../../../i18n/Language";
import { PilotButton } from "../../site/Chrome";
import {
  Reveal,
  ScrollTrigger,
  SplitTitle,
  prefersReducedMotion,
} from "../../site/motion";
import { PrismScene, type TileState } from "../PrismScene";

const TECHS = ["Kubernetes", "Docker", "PostgreSQL", "MySQL", "MariaDB"];

const SLOW_RATE = 0.2;
const EASE_MS = 500;

/* Ralentit le bandeau au survol (jamais jusqu'à l'arrêt) et le relance en douceur. */
function useMarqueeSlowdown(section: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = section.current;
    const marquee = root?.querySelector<HTMLElement>(".marquee");
    const track = marquee?.querySelector<HTMLElement>(".marquee-track");
    if (!marquee || !track || prefersReducedMotion()) return;
    const anim = track.getAnimations?.()[0];
    if (!anim || typeof anim.updatePlaybackRate !== "function") return;
    let frame = 0;
    const ease = (to: number) => {
      cancelAnimationFrame(frame);
      const from = anim.playbackRate;
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / EASE_MS);
        const eased = 1 - Math.pow(1 - p, 3);
        anim.updatePlaybackRate(from + (to - from) * eased);
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
    const enter = () => ease(SLOW_RATE);
    const leave = () => ease(1);
    marquee.addEventListener("pointerenter", enter);
    marquee.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      marquee.removeEventListener("pointerenter", enter);
      marquee.removeEventListener("pointerleave", leave);
    };
  }, [section]);
}

export function Hero() {
  const { locale, t } = useLanguage();
  const section = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  useMarqueeSlowdown(section);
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
            t("La sécurité Kubernetes, testée en continu."),
            { text: t("Jamais sur votre production."), tone: "em" },
          ]}
        />
        <Reveal as="p" className="lead" delay={0.35}>
          {t(
            "Aegis reproduit quotidiennement vos environnements dans un espace isolé, où des agents IA détectent les failles, vérifient les corrections et génèrent des preuves exploitables.",
          )}
        </Reveal>
        <Reveal className="actions" delay={0.5}>
          <PilotButton
            label={t("Rejoindre le programme pilote")}
            href={`/${locale}/candidature/pilot`}
          />
          <a className="btn ghost" href={`/${locale}#fonctionnement`}>
            {t("Découvrir le fonctionnement")}
          </a>
        </Reveal>
      </div>
      <Reveal className="hero-stage" delay={0.4}>
        <PrismScene ref={scene} attackEvery={520} states={states} />
      </Reveal>
      <div className="wrap stack hero-tools">
        <p className="small">{t("Périmètre pris en charge aujourd’hui")}</p>
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: 8 }, () => TECHS)
              .flat()
              .map((name, i) => (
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
