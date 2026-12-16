"use client";
import { useEffect, useId, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { useLanguage } from "../../i18n/Language";
import { useMagnetic, useScrollTo } from "./motion";
import {
  appendAttributionToUrl,
  captureSessionAttribution,
  trackAttributionEvent,
  type AttributionEventType,
} from "@/lib/attribution";

export const DASHBOARD_URL = "https://app.aegis-ai.fr";

/**
 * L'inscription libre (création de compte + tokens offerts) n'est pas encore
 * en ligne : tant que NEXT_PUBLIC_SIGNUP_URL n'est pas définie, on retombe
 * sur le formulaire de candidature pour ne jamais pointer vers un lien mort.
 */
export function signupHref(locale: string) {
  return process.env.NEXT_PUBLIC_SIGNUP_URL || `/${locale}/candidature/pilot`;
}

/**
 * Distingue, pour le suivi d'attribution, un clic qui part réellement vers
 * l'inscription (NEXT_PUBLIC_SIGNUP_URL défini) d'un clic qui retombe sur le
 * formulaire de candidature pilote (repli de signupHref).
 */
export function signupEventType(
  locale: string,
  persona: "kubernetes" | "devops_infogerance",
): AttributionEventType {
  const isFallback = signupHref(locale).startsWith("/");
  return persona === "kubernetes"
    ? isFallback
      ? "pilot_cta_click_kubernetes"
      : "signup_cta_click_kubernetes"
    : isFallback
      ? "pilot_cta_click_devops_infogerance"
      : "signup_cta_click_devops_infogerance";
}

export function docsUrl(locale: string) {
  return `https://docs.aegis-ai.fr/${locale === "fr" ? "fr/" : ""}`;
}

export function apiDocsUrl(locale: string) {
  return `${docsUrl(locale)}docs/Swagger-API/aegis-ai-gateway-api/`;
}

export const CONTACT_EMAIL = "contact@aegis-ai.fr";
export const LINKEDIN_URL = "https://www.linkedin.com/company/aegis-ai-cyber";
export const DISCORD_URL = "https://discord.gg/dFqWTb5PZd";

export function contactHref(subject: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

/** Logo Aegis (bouclier hexagonal) aux couleurs de la charte. */
export function Mark({ size = 22 }: { size?: number }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2fb6ff" />
          <stop offset=".55" stopColor="#4f6bff" />
          <stop offset="1" stopColor="#6a2cf5" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        <path d="M29.5 4.5 9 16.3a3 3 0 0 0-1.5 2.6V43l7-4V22.3l15-8.7Z" />
        <path d="M34.5 4.5 55 16.3a3 3 0 0 1 1.5 2.6V43l-7-4V22.3l-15-8.7Z" />
        <path d="m10.5 46.5 20 11.6a3 3 0 0 0 3 0l20-11.6-6.6-3.8L32 51.8l-14.9-9.1Z" />
        <path d="m32 21.5 10 5.8v11.4l-10 5.8-10-5.8V27.3Z" />
      </g>
    </svg>
  );
}

export function PilotButton({
  label,
  href,
  className = "btn primary",
  trackConversion = /^https?:\/\//i.test(href) ||
    href.includes("/candidature/pilot"),
  eventType = "pilot_cta_click",
}: {
  label: string;
  href: string;
  className?: string;
  trackConversion?: boolean;
  eventType?: AttributionEventType;
}) {
  const ref = useMagnetic<HTMLAnchorElement>();
  const [destination, setDestination] = useState(href);
  useEffect(() => {
    setDestination(appendAttributionToUrl(href, captureSessionAttribution()));
  }, [href]);
  return (
    <a
      ref={ref}
      className={className}
      href={destination}
      onClick={() => {
        if (trackConversion) trackAttributionEvent(eventType, destination);
      }}
    >
      {label} <ArrowRight className="arr" size={15} />
    </a>
  );
}

const PAGE_PATHS = {
  home: "",
  technology: "/technologie",
  pricing: "/pricing",
  blog: "/blog",
  legal: "/mentions-legales",
  privacy: "/confidentialite",
  about: "/a-propos",
  kubernetes: "/kubernetes",
  devopsInfogerance: "/devops-infogerance",
} as const;

export type SitePage = keyof typeof PAGE_PATHS;

/**
 * Clic sur le logo : depuis une autre page, la navigation normale s'applique. Sur
 * l'accueil, Next ne fait rien (même URL) et Lenis bloque le défilement natif : on
 * retire le hash et on remonte nous-mêmes tout en haut.
 */
function useHomeClick(onNavigate?: () => void) {
  const { locale } = useLanguage();
  const pathname = usePathname();
  const scrollTo = useScrollTo();
  const home = `/${locale}`;
  return (e: MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.();
    if (pathname !== home) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
      return;
    e.preventDefault();
    if (window.location.hash) window.history.replaceState(null, "", home);
    scrollTo(0, undefined, 0);
  };
}

export function SiteNav({
  page,
  pathOverride,
}: {
  page: SitePage;
  pathOverride?: string;
}) {
  const { locale, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    // Menu ouvert : la page derrière ne défile plus, Échap le ferme.
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const home = `/${locale}`;
  const close = () => setOpen(false);
  const onLogo = useHomeClick(close);
  const path = pathOverride ?? PAGE_PATHS[page];
  const current = (p: SitePage) => (page === p ? "page" : undefined);
  return (
    <header
      className={`hdr ${scrolled ? "scrolled" : ""} ${open ? "menu-open" : ""}`}
    >
      <div className="wrap">
        <Link
          className="brand"
          href={home}
          aria-label={t("Aegis AI — accueil")}
          onClick={onLogo}
        >
          <Mark />
          AEGIS AI
        </Link>
        <nav
          className={`links ${open ? "open" : ""}`}
          aria-label={t("Navigation principale")}
        >
          <Link
            href={`${home}/technologie`}
            aria-current={current("technology")}
            onClick={close}
          >
            {t("Technologie")}
          </Link>
          <Link
            href={`${home}/pricing`}
            aria-current={current("pricing")}
            onClick={close}
          >
            {t("Tarifs")}
          </Link>
          <Link
            href={`${home}/a-propos`}
            aria-current={current("about")}
            onClick={close}
          >
            {t("À propos")}
          </Link>
          <Link
            href={`${home}/blog`}
            aria-current={current("blog")}
            onClick={close}
          >
            {t("Journal")}
          </Link>
          <a href={docsUrl(locale)} target="_blank" rel="noreferrer">
            Documentation
          </a>
          {/* Menu mobile seulement (ouvert) : ce que l'en-tête masque sous 1080px. */}
          {open && (
            <div className="menu-extra">
              <a className="btn primary" href={`${home}/candidature/pilot`}>
                {t("Démarrer un pilote")}{" "}
                <ArrowRight className="arr" size={15} />
              </a>
              <a className="btn ghost" href={DASHBOARD_URL}>
                {t("Accéder au dashboard")}
              </a>
              <div
                className="menu-lang"
                aria-label={
                  locale === "fr" ? "Langue du site" : "Site language"
                }
              >
                <Link
                  href={`/fr${path}`}
                  hrefLang="fr"
                  aria-current={locale === "fr" ? "page" : undefined}
                  onClick={close}
                >
                  Français
                </Link>
                <Link
                  href={`/en${path}`}
                  hrefLang="en"
                  aria-current={locale === "en" ? "page" : undefined}
                  onClick={close}
                >
                  English
                </Link>
              </div>
            </div>
          )}
        </nav>
        <div className="hdr-cta">
          <div
            className="lang"
            aria-label={locale === "fr" ? "Langue du site" : "Site language"}
          >
            <Link
              href={`/fr${path}`}
              hrefLang="fr"
              aria-label="Français"
              aria-current={locale === "fr" ? "page" : undefined}
            >
              FR
            </Link>
            <Link
              href={`/en${path}`}
              hrefLang="en"
              aria-label="English"
              aria-current={locale === "en" ? "page" : undefined}
            >
              EN
            </Link>
          </div>
          <a className="btn plain sm" href={DASHBOARD_URL}>
            {t("Accéder au dashboard")}
          </a>
          <a className="btn ghost sm" href={`${home}/candidature/pilot`}>
            {t("Démarrer un pilote")}
          </a>
          <button
            className="menu-btn"
            aria-label={open ? t("Fermer le menu") : t("Ouvrir le menu")}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { locale, t } = useLanguage();
  const home = `/${locale}`;
  const onLogo = useHomeClick();
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Link className="brand" href={home} onClick={onLogo}>
              <Mark />
              AEGIS AI
            </Link>
            <p className="small" style={{ maxWidth: "32ch" }}>
              {t(
                "Des agents IA qui attaquent une copie de votre infrastructure, pour que la vraie ne le soit jamais.",
              )}
            </p>
            <div className="foot-social">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                  />
                </svg>
              </a>
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Discord"
                title="Discord"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"
                  />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h3>{t("Produit")}</h3>
            <Link href={`${home}/technologie`}>{t("Technologie")}</Link>
            <Link href={`${home}/pricing`}>{t("Tarifs")}</Link>
          </div>
          <div>
            <h3>{t("Ressources")}</h3>
            <a href={docsUrl(locale)} target="_blank" rel="noreferrer">
              Documentation
            </a>
            <Link href={`${home}/blog`}>{t("Journal")}</Link>
          </div>
          <div>
            <h3>{t("Entreprise")}</h3>
            <Link href={`${home}/a-propos`}>{t("À propos")}</Link>
            <Link href={`${home}/candidature/pilot`}>
              {t("Programme pilote")}
            </Link>
            <Link href={`${home}/candidature/beta`}>{t("Intérêt bêta")}</Link>
            <Link href={`${home}/candidature/ux`}>{t("Tests UX")}</Link>
            <a href={DASHBOARD_URL}>{t("Accéder au dashboard")}</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span className="src">
            © 2026 AEGIS AI · Epitech Lyon ·{" "}
            <Link href={`${home}/mentions-legales`}>
              {t("Mentions légales")}
            </Link>{" "}
            ·{" "}
            <Link href={`${home}/confidentialite`}>{t("Confidentialité")}</Link>
          </span>
          <span className="src">
            {t("Données de démonstration, aucun test réel depuis cette page")}
          </span>
        </div>
      </div>
    </footer>
  );
}
