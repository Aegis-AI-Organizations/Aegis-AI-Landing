"use client";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../../i18n/Language";
import { ConsoleDemo, CONSOLE_VIEWS, type ConsoleView } from "./ConsoleDemo";
import {
  DASHBOARD_URL,
  Mark,
  apiDocsUrl,
  contactHref,
  docsUrl,
  PilotButton,
  SiteFooter,
  SiteNav,
} from "./Chrome";
import {
  CountUp,
  Reveal,
  ScrollText,
  ScrollTrigger,
  SmoothScroll,
  SplitTitle,
  gsap,
  prefersReducedMotion,
  useInView,
} from "./motion";
import { PrismScene, type TileState } from "./PrismScene";
import "./landing.css";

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

/* ---------- Hero ---------- */
function Hero() {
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

/* ---------- Problème ---------- */
function Problem() {
  const { t } = useLanguage();
  const facts = [
    {
      to: 277,
      unit: t("jours"),
      text: t("en moyenne avant de détecter une intrusion."),
      src: "IBM Cost of a Data Breach, 2023",
    },
    {
      to: 4.45,
      decimals: 2,
      unit: "M$",
      text: t("de coût moyen pour une brèche."),
      src: "IBM Cost of a Data Breach, 2023",
    },
    {
      to: 68,
      unit: "%",
      text: t("des violations viennent d'une simple erreur."),
      src: "Verizon DBIR, 2024",
    },
  ];
  return (
    <section className="sec problem">
      <div className="wrap">
        <ScrollText
          as="p"
          className="manifesto"
          end={0.42}
          parts={[
            t("Un audit photographie votre infrastructure un jour par an."),
            { text: t("Les 364 autres, vous avancez sans filet."), tone: "em" },
          ]}
        />
        <div className="facts">
          {facts.map((f, i) => (
            <Reveal key={f.src + f.to} className="fact" delay={i * 0.08}>
              <div className="n">
                <CountUp to={f.to} decimals={f.decimals} />
                <small>{f.unit}</small>
              </div>
              <p>{f.text}</p>
              <span className="src">{f.src}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Comment ça marche (prisme épinglé) ---------- */
function Story() {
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

/* ---------- La console ---------- */
function Tour() {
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

/* ---------- Transparence ---------- */
function Transparency() {
  const { locale, t } = useLanguage();
  const here = t("Chez vous");
  const aegis = t("Chez Aegis · France");
  return (
    <section className="sec" id="securite">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[
              t("Offensif sur la copie."),
              { text: t("Transparent sur tout le reste."), tone: "em" },
            ]}
          />
          <div className="side">
            <span className="label">{t("Sécurité")}</span>
            <p>
              {t(
                "Pas encore de logos à vous montrer. Alors on vous montre exactement comment ça marche.",
              )}
            </p>
          </div>
        </div>
        <Timeline
          items={[
            [
              here,
              t("Il lit"),
              t(
                "L'agent lit la structure de vos services, en lecture seule : leurs noms, leurs versions, leurs connexions.",
              ),
            ],
            [
              aegis,
              t("Il clone"),
              t(
                "Aegis reconstruit une copie isolée, détruite après chaque session.",
              ),
            ],
            [
              aegis,
              t("Il attaque"),
              t(
                "Les agents IA attaquent uniquement la copie. Votre production ne reçoit rien.",
              ),
            ],
            [
              here,
              t("Vous recevez"),
              t("La preuve et la correction, produites sur la copie."),
            ],
          ]}
          accent={[1, 2]}
        />
        <div className="flow-cols">
          <Reveal className="flow-col">
            <h3 className="h3">{t("Ce qu'Aegis reçoit")}</h3>
            <ul>
              <li>{t("Le nom et la version de vos services")}</li>
              <li>{t("Les connexions entre eux")}</li>
            </ul>
          </Reveal>
          <Reveal className="flow-col" delay={0.06}>
            <h3 className="h3">
              {t("Ce qui ne quitte jamais votre infrastructure")}
            </h3>
            <ul>
              <li>{t("Le contenu de vos bases de données")}</li>
              <li>{t("Vos secrets et identifiants")}</li>
              <li>{t("Le trafic de vos utilisateurs")}</li>
            </ul>
          </Reveal>
        </div>
        <div className="flow-foot">
          <div className="flow-chips">
            <span className="chip">{t("Arrêt d'urgence en un clic")}</span>
            <span className="chip">{t("Zero-trust de bout en bout")}</span>
            <span className="chip">{t("Conforme RGPD")}</span>
            <span className="chip">{t("Hébergé en France")}</span>
          </div>
          <div className="flow-links">
            <a
              className="btn ghost sm"
              href={docsUrl(locale)}
              target="_blank"
              rel="noreferrer"
            >
              {t("Lire l'architecture")} ↗
            </a>
            <a
              className="btn ghost sm"
              href={apiDocsUrl(locale)}
              target="_blank"
              rel="noreferrer"
            >
              {t("API publique")} ↗
            </a>
            <Link className="btn ghost sm" href={`/${locale}/plateforme`}>
              {t("Découvrir la plateforme")}{" "}
              <ArrowRight className="arr" size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Pilote + FAQ + CTA ---------- */
const noSubscribe = () => () => {};
/** Vrai sur petit écran ou avec le mouvement réduit : l'animation laisse place à l'état final. */
function useStill() {
  return useSyncExternalStore(
    noSubscribe,
    () =>
      !(window.matchMedia?.("(min-width: 981px)").matches ?? true) ||
      prefersReducedMotion(),
    () => false,
  );
}

/** Frise numérotée liée au scroll ; entièrement affichée sur petit écran ou avec le mouvement réduit. */
function Timeline({
  items,
  accent = [],
}: {
  items: string[][];
  accent?: number[];
}) {
  const steps = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(1);
  const still = useStill();
  const last = items.length - 1;
  useEffect(() => {
    const el = steps.current;
    if (!el || still) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 75%",
      end: "bottom 45%",
      scrub: true,
      onUpdate: (self) => {
        if (rail.current)
          rail.current.style.transform = `scaleX(${self.progress})`;
        // Le cercle i s'allume quand le rail rempli atteint son centre (i / last).
        setLit(Math.floor(self.progress * last + 1e-9) + 1);
      },
    });
    return () => st.kill();
  }, [still, last]);
  const shown = still ? items.length : lit;
  return (
    <div className="steps" ref={steps}>
      <span className="rail" aria-hidden="true">
        <i ref={rail} style={{ transform: `scaleX(${still ? 1 : 0})` }} />
      </span>
      {items.map(([k, title, text], i) => (
        <div key={title} className={`step ${i < shown ? "on" : ""}`}>
          <span className="k">{i + 1}</span>
          <span className={`src ${accent.includes(i) ? "acc" : ""}`}>{k}</span>
          <h3 className="h3">{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

function Pilot() {
  const { locale, t } = useLanguage();
  const items = [
    [
      t("Jour 1 · 2 h"),
      t("Vous installez Aegis"),
      t("Une installation guidée, sans rien changer à votre production."),
    ],
    [
      t("Jour 1 · 30 min"),
      t("La copie est prête"),
      t("Aegis reproduit votre infrastructure et lance les premiers tests."),
    ],
    [
      t("Jour 1"),
      t("Vos premières failles"),
      t("Avec la preuve et la correction, dans votre console."),
    ],
    [
      t("Jours 2 à 90"),
      t("Vous gardez tout"),
      t("Le pilote est gratuit. Les rapports restent à vous."),
    ],
  ];
  return (
    <section className="sec">
      <div className="wrap">
        <div className="offer" id="pilote">
          <div className="offer-copy">
            <span className="label acc">
              {t("Programme pilote · 3 places")}
            </span>
            <ScrollText
              className="h2 two-tone"
              parts={[
                t("Vos premières failles,"),
                { text: t("le jour même."), tone: "em" },
              ]}
            />
            <p className="lead">
              {t(
                "90 jours gratuits sur votre infrastructure. Sans engagement, sans carte bancaire. Les rapports restent à vous.",
              )}
            </p>
            <div className="actions">
              <PilotButton
                label={t("Démarrer un pilote")}
                href={`/${locale}/candidature/pilot`}
              />
              <a className="btn ghost" href={contactHref(t("Pilote Aegis AI"))}>
                {t("Parler à l'équipe")}
              </a>
            </div>
          </div>
          <Timeline items={items} />
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(0);
  const items = [
    [
      t("Aegis touche-t-il à ma production ?"),
      t(
        "Non. Aegis lit la structure de votre infrastructure pour en faire une copie, puis toutes les attaques visent cette copie isolée. Votre production ne reçoit aucun trafic d'attaque.",
      ),
    ],
    [
      t("Quelles données sortent de chez moi ?"),
      t(
        "Uniquement la description de vos services : leur nom, leur version, leurs connexions. Jamais le contenu de vos bases de données.",
      ),
    ],
    [
      t("Est-ce que ça remplace un audit humain ?"),
      t(
        "Non, ça le complète. Vos experts gardent les audits approfondis ; Aegis vous protège tous les autres jours de l'année.",
      ),
    ],
    [
      t("Où en est le produit ?"),
      t(
        "Aegis est en bêta privée. Nous ouvrons trois places de pilote gratuit, pendant 90 jours, pour façonner le produit avec les premières équipes.",
      ),
    ],
  ];
  return (
    <section className="sec">
      <div className="wrap faq-wrap">
        <div className="faq-side">
          <span className="label">{t("Questions")}</span>
          <ScrollText className="h2" parts={[t("Avant de vous lancer.")]} />
          <p className="small">
            {t("Une autre question ? L'équipe vous répond sous 24 h.")}
          </p>
        </div>
        <div>
          {items.map(([q, a], i) => (
            <div key={q} className={`qa ${open === i ? "open" : ""}`}>
              <button
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                {q}
                <span className="ic" />
              </button>
              <div className="ans">
                <div>
                  <p>{a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  const { locale, t } = useLanguage();
  return (
    <section className="sec">
      <div className="wrap">
        <Reveal className="surface cta">
          <div className="cta-copy">
            <span className="label acc">
              {t("Programme design partner · 3 places")}
            </span>
            <ScrollText
              className="h2"
              parts={[
                t("Les attaquants n'attendent pas votre prochain audit."),
              ]}
            />
            <p className="lead">
              {t(
                "90 jours gratuits sur votre infrastructure. Vos premières failles trouvées en 30 minutes.",
              )}
            </p>
            <div className="actions">
              <PilotButton
                label={t("Candidater")}
                href={`/${locale}/candidature/pilot`}
              />
              <PilotButton
                className="btn ghost"
                label={t("Parler à l'équipe")}
                href={DASHBOARD_URL}
              />
            </div>
          </div>
          <div className="orb" aria-hidden="true">
            <span className="ring" />
            <span className="ring r2" />
            <Mark size={68} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function LandingPage() {
  return (
    <SmoothScroll>
      <div className="lp">
        <SiteNav page="home" />
        <main>
          <Hero />
          <Problem />
          <Story />
          <Tour />
          <Transparency />
          <Pilot />
          <Faq />
        </main>
        <SiteFooter />
      </div>
    </SmoothScroll>
  );
}
