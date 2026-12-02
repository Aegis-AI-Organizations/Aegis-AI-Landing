"use client";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../../i18n/Language";
import { prefersReducedMotion, useInView } from "../../site/motion";

/** Rejoue une séquence d'étapes en boucle tant que le bloc est visible. */
function useLoop(count: number, stepMs: number, pauseMs: number) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, 0.35);
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (prefersReducedMotion()) {
      const id = window.setTimeout(() => setStep(count));
      return () => window.clearTimeout(id);
    }
    let s = 0;
    let timer = 0;
    const tick = () => {
      s = s >= count ? 0 : s + 1;
      setStep(s);
      timer = window.setTimeout(tick, s >= count ? pauseMs : stepMs);
    };
    timer = window.setTimeout(tick, 300);
    return () => window.clearTimeout(timer);
  }, [seen, count, stepMs, pauseMs]);
  return { ref, step };
}

export function ReplayVisual() {
  const { t } = useLanguage();
  const { ref, step } = useLoop(3, 900, 2800);
  return (
    <div ref={ref} style={{ display: "grid", gap: 16 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <b style={{ fontWeight: 500 }}>{t("Injection SQL · api-users")}</b>
        <span className="sev crit">CVSS 9.8</span>
      </div>
      <div className="replay">
        <div className={`row ${step >= 1 ? "on" : ""}`}>
          <span>{t("requête")}</span>
          <span>
            GET /api/users?id=<span className="w">1 OR 1=1</span>
          </span>
        </div>
        <div className={`row ${step >= 2 ? "on" : ""}`}>
          <span>{t("réponse")}</span>
          <span>
            200 · <span className="w">{t("4 812 lignes au lieu de 1")}</span>
          </span>
        </div>
        <div className={`row ${step >= 3 ? "on" : ""}`}>
          <span>{t("preuve")}</span>
          <span className="c">
            {t("table users lue, sur le clone uniquement")}
          </span>
        </div>
      </div>
    </div>
  );
}

export function FixVisual() {
  const { t } = useLanguage();
  const { ref, step } = useLoop(4, 450, 3000);
  return (
    <div ref={ref} style={{ display: "grid", gap: 16 }}>
      <div className="diff">
        <div className="diff-h">
          <span>services/users/repo.py</span>
          <span>+2 −1</span>
        </div>
        <div className={`ln del ${step >= 1 ? "in" : ""}`}>
          - rows = db.execute(f&quot;SELECT * FROM users WHERE id = {"{uid}"}
          &quot;)
        </div>
        <div className={`ln add ${step >= 2 ? "in" : ""}`}>
          + rows = db.execute(&quot;SELECT * FROM users WHERE id = %s&quot;,
        </div>
        <div className={`ln add ${step >= 3 ? "in" : ""}`}>+ (uid,))</div>
      </div>
      <p
        className="replay-ok"
        style={{ opacity: step >= 4 ? 1 : 0.3, transition: "opacity .4s" }}
      >
        <span className="dot" />
        {t("Attaque rejouée : échec")}
      </p>
    </div>
  );
}
