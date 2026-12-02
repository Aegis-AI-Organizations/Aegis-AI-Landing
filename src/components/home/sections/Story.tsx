"use client";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../../i18n/Language";
import { ScrollTrigger, prefersReducedMotion } from "../../site/motion";
import { PrismScene, type TileState } from "../PrismScene";

export function Story() {
  const { t } = useLanguage();
  const section = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const [step, setStep] = useState(0);
  const [fix, setFix] = useState(false);

  useEffect(() => {
    const el = section.current;
    const sc = scene.current;
    if (!el || !sc) return;
    const clone = sc.querySelector<HTMLElement>(".plate.clone");
    const wide = window.matchMedia?.("(min-width: 981px)").matches ?? true;
    if (!wide || prefersReducedMotion()) {
      sc.style.setProperty("--lift", "150px");
      if (clone) clone.style.opacity = "1";
      // Rien n'est épinglé : on montre directement l'état final (faille corrigée).
      const raf = requestAnimationFrame(() => {
        setStep(2);
        setFix(true);
      });
      return () => cancelAnimationFrame(raf);
    }
    const render = (p: number) => {
      sc.style.setProperty("--lift", `${Math.min(1, p / 0.2) * 150}px`);
      sc.style.setProperty("--rz", `${-42 + p * 14}deg`);
      if (clone) clone.style.opacity = String(Math.min(1, p / 0.14));
      bars.current.forEach((b, i) => {
        if (b)
          b.style.transform = `scaleX(${Math.min(1, Math.max(0, p * 3 - i))})`;
      });
      const s = Math.min(2, Math.floor(p * 3));
      setStep(s);
      setFix(s === 2 && p * 3 - 2 >= 0.5);
    };
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => render(self.progress),
    });
    render(trigger.progress);
    return () => trigger.kill();
  }, []);

  const caps = [
    {
      k: t("01 · La copie"),
      title: t("Aegis crée une copie de votre infrastructure."),
      text: t(
        "Vos services sont reproduits sur une copie isolée, hébergée chez Aegis, sans jamais toucher votre production.",
      ),
      chip: <span className="chip">{t("Prête en quelques minutes")}</span>,
    },
    {
      k: t("02 · Les attaques"),
      title: t("Des agents IA l'attaquent, jour et nuit."),
      text: t(
        "Ils testent des milliers de scénarios, exactement comme un pirate le ferait. Mais uniquement sur la copie.",
      ),
      chip: <span className="chip">{t("24 h/24, 7 j/7")}</span>,
    },
    {
      k: t("03 · La correction"),
      title: t("Vous recevez la faille et sa correction, déjà testée."),
      text: t(
        "Seulement les failles réellement exploitables, preuve à l'appui. Aegis vérifie la correction sur la copie avant que vous ne l'appliquiez.",
      ),
      chip: <span className="sev ok">{t("Aucun impact sur la prod")}</span>,
    },
  ];
  const states: Record<number, TileState> =
    step === 2 ? { 2: fix ? "fixed" : "crit" } : {};

  return (
    <section className="story" ref={section}>
      <span id="fonctionnement" className="story-anchor" aria-hidden="true" />
      <div className="wrap story-pin">
        <div>
          <div className="prog" aria-hidden="true">
            {caps.map((c, i) => (
              <i key={c.k}>
                <b
                  ref={(node) => {
                    bars.current[i] = node;
                  }}
                />
              </i>
            ))}
          </div>
          <div className="caps">
            {caps.map((c, i) => (
              <div key={c.k} className={`cap ${i === step ? "on" : ""}`}>
                <span className={`label ${i === 0 ? "acc" : ""}`}>{c.k}</span>
                <h2 className="h2">{c.title}</h2>
                <p>{c.text}</p>
                {c.chip}
              </div>
            ))}
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <PrismScene
            ref={scene}
            attackEvery={step === 1 || (step === 2 && !fix) ? 160 : 0}
            states={states}
            cloneOpacity={0}
          />
          <div className={`ov card callout ${step === 2 && !fix ? "on" : ""}`}>
            <b>
              <span className="dot" style={{ background: "var(--danger)" }} />
              {t("Faille critique trouvée")}
            </b>
            <span>{t("Un attaquant pourrait lire vos données clients.")}</span>
          </div>
          <div className={`ov card prcard ${step === 2 && fix ? "on" : ""}`}>
            <b>
              <span className="dot" />
              {t("Correction prête")}
            </b>
            <span>{t("Testée sur la copie : l'attaque échoue.")}</span>
          </div>
          <div className={`ov prodok ${step >= 1 ? "on" : ""}`}>
            <span className="chip">
              <span className="dot" />
              {t("Votre production : aucun impact")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
