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
} from "@/lib/attribution";

export const DASHBOARD_URL = "https://app.aegis-ai.fr";

export function docsUrl(locale: string) {
  return `https://aegis-ai-organizations.github.io/Aegis-AI-Documentation${
    locale === "fr" ? "/fr" : ""
  }/docs/Agent/architecture/`;
}

export function apiDocsUrl(locale: string) {
  return `https://aegis-ai-organizations.github.io/Aegis-AI-Documentation${
    locale === "fr" ? "/fr" : ""
  }/docs/Swagger-API/aegis-ai-gateway-api/`;
}

export const CONTACT_EMAIL = "contact@aegis-ai.fr";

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
}: {
  label: string;
  href: string;
  className?: string;
  trackConversion?: boolean;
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
        if (trackConversion)
          trackAttributionEvent("pilot_cta_click", destination);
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
  const home = `/${locale}`;
  const close = () => setOpen(false);
  const onLogo = useHomeClick(close);
  const path = pathOverride ?? PAGE_PATHS[page];
  const current = (p: SitePage) => (page === p ? "page" : undefined);
  return (
    <header className={`hdr ${scrolled ? "scrolled" : ""}`}>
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
          <a href={`${home}#fonctionnement`} onClick={close}>
            {t("Fonctionnement")}
          </a>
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
          </div>
          <div>
            <h4>{t("Produit")}</h4>
            <a href={`${home}#fonctionnement`}>{t("Fonctionnement")}</a>
            <Link href={`${home}/technologie`}>{t("Technologie")}</Link>
            <Link href={`${home}/pricing`}>{t("Tarifs")}</Link>
          </div>
          <div>
            <h4>{t("Ressources")}</h4>
            <a href={docsUrl(locale)} target="_blank" rel="noreferrer">
              Documentation
            </a>
            <Link href={`${home}/blog`}>{t("Journal")}</Link>
          </div>
          <div>
            <h4>{t("Entreprise")}</h4>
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
