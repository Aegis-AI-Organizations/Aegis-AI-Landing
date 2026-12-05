"use client";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useLanguage } from "../../../i18n/Language";
import {
  ScrollText,
  gsap,
  prefersReducedMotion,
  useInView,
} from "../../site/motion";
import { ConsoleDemo, CONSOLE_VIEWS, type ConsoleView } from "../ConsoleDemo";

export function Tour() {
  const { t } = useLanguage();
  const section = useRef<HTMLElement>(null);
  const dash = useRef<HTMLDivElement>(null);
  const pills = useRef<(HTMLButtonElement | null)[]>([]);
  const interacted = useRef(false);
  const [view, setView] = useState<ConsoleView>("overview");
  const inView = useInView(section);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const stop = () => {
      interacted.current = true;
    };
    el.addEventListener("pointerenter", stop);
    el.addEventListener("focusin", stop);
    return () => {
      el.removeEventListener("pointerenter", stop);
      el.removeEventListener("focusin", stop);
    };
  }, []);

  useEffect(() => {
    const el = section.current;
    const wide = window.matchMedia?.("(min-width: 981px)").matches ?? true;
    if (!el || !wide || prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      dash.current,
      { rotateX: 24, scale: 0.86, y: 60 },
      {
        rotateX: 0,
        scale: 1,
        y: 0,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "center center",
          scrub: 0.6,
        },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  /** Rotation automatique sur grand écran, jusqu'à la première interaction. Ne touche jamais le focus. */
  useEffect(() => {
    const wide = window.matchMedia?.("(min-width: 981px)").matches ?? true;
    if (!inView || !wide || interacted.current || prefersReducedMotion())
      return;
    const id = window.setInterval(() => {
      if (interacted.current) {
        window.clearInterval(id);
        return;
      }
      setView(
        (v) =>
          CONSOLE_VIEWS[(CONSOLE_VIEWS.indexOf(v) + 1) % CONSOLE_VIEWS.length],
      );
    }, 6000);
    return () => window.clearInterval(id);
  }, [inView]);

  const select = (v: ConsoleView) => {
    interacted.current = true;
    setView(v);
  };

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = CONSOLE_VIEWS.length;
    const next = (i + (e.key === "ArrowRight" ? 1 : n - 1)) % n;
    select(CONSOLE_VIEWS[next]);
    pills.current[next]?.focus();
  };

  const steps: { view: ConsoleView; title: string; text: string }[] = [
    {
      view: "overview",
      title: t("Vue d'ensemble"),
      text: t("Votre niveau de risque, en un coup d'œil."),
    },
    {
      view: "topology",
      title: t("Votre infrastructure"),
      text: t("Vos services, et ce que l'IA teste en ce moment."),
    },
    {
      view: "pentest",
      title: t("Les attaques en direct"),
      text: t("Suivez chaque test pendant qu'il tourne."),
    },
    {
      view: "findings",
      title: t("Les failles trouvées"),
      text: t("La preuve, puis la correction prête à appliquer."),
    },
    {
      view: "report",
      title: t("Le rapport"),
      text: t("Un bilan clair à présenter à votre direction."),
    },
  ];
  const active = steps.find((s) => s.view === view) ?? steps[0];
  return (
    <section className="tour" id="console" ref={section}>
      <div className="wrap">
        <div className="tour-head">
          <span className="label acc">{t("La console Aegis")}</span>
          <ScrollText
            className="h2 two-tone"
            start={0.95}
            end={0.55}
            parts={[
              t("Tout ce qui se passe."),
              { text: t("Dans une seule console."), tone: "em" },
            ]}
          />
        </div>
        <div
          className="tour-stage"
          id="tour-panel"
          role="tabpanel"
          aria-labelledby={`tour-tab-${view}`}
        >
          <div className="tour-dash" ref={dash}>
            <ConsoleDemo view={view} onNavigate={select} />
          </div>
        </div>
        <div
          className="tour-pills"
          role="tablist"
          aria-label={t("Choisir une vue")}
        >
          {steps.map((s, i) => (
            <button
              key={s.view}
              ref={(node) => {
                pills.current[i] = node;
              }}
              role="tab"
              id={`tour-tab-${s.view}`}
              aria-controls="tour-panel"
              aria-selected={view === s.view}
              tabIndex={view === s.view ? 0 : -1}
              className={view === s.view ? "on" : ""}
              onClick={() => select(s.view)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {s.title}
            </button>
          ))}
        </div>
        <p className="tour-caption">{active.text}</p>
      </div>
    </section>
  );
}
