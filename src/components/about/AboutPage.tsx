"use client";
import { useLanguage } from "../../i18n/Language";
import { Pilot } from "../home/sections/Pilot";
import { SiteFooter, SiteNav, contactHref } from "../site/Chrome";
import { Reveal, ScrollText, SmoothScroll } from "../site/motion";
import "../home/home.css";
import "../legal/legal.css";
import "./about.css";
import { TEAM, aboutContent } from "./aboutContent";

/** Logo LinkedIn (Simple Icons, CC0). */
function LinkedInLogo() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
  );
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** Lien d'action : `mailto:<objet>` ouvre un e-mail à l'adresse de contact, sinon chemin localisé. */
const askHref = (href: string, locale: string) =>
  href.startsWith("mailto:")
    ? contactHref(href.slice("mailto:".length))
    : `/${locale}${href}`;

export function AboutPage() {
  const { locale } = useLanguage();
  const c = aboutContent[locale];
  return (
    <SmoothScroll>
      <div className="lp tech about">
        <SiteNav page="about" />
        <main>
          <section className="sec legal-hero">
            <div className="wrap">
              <div className="head">
                <ScrollText
                  as="h1"
                  className="h2 two-tone"
                  parts={[c.title, { text: c.accent, tone: "em" }]}
                />
                <div className="side">
                  <span className="label acc">{c.label}</span>
                  <p>{c.intro}</p>
                </div>
              </div>
            </div>
          </section>

          <section className="sec about-why">
            <div className="wrap">
              <Reveal className="legal-row">
                <h2 className="about-why-title">
                  {c.whyTitle} <span>{c.whyAccent}</span>
                </h2>
                <div className="legal-text">
                  {c.why.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>

          <section className="sec about-team">
            <div className="wrap">
              <div className="head">
                <ScrollText
                  className="h2 two-tone"
                  parts={[c.teamTitle, { text: c.teamAccent, tone: "em" }]}
                />
                <div className="side">
                  <span className="label">{c.teamLabel}</span>
                  <p>{c.teamSide}</p>
                </div>
              </div>
              <ul className="team">
                {TEAM.map((m, i) => (
                  <Reveal
                    as="li"
                    key={m.name}
                    className="member"
                    delay={i * 0.06}
                  >
                    {m.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        className="member-photo"
                        src={m.photo}
                        alt={m.name}
                        width={480}
                        height={600}
                        loading="lazy"
                      />
                    ) : (
                      <span className="member-photo empty" aria-hidden="true">
                        {initials(m.name)}
                      </span>
                    )}
                    <b>{m.name}</b>
                    <span className="member-role">{m.role[locale]}</span>
                    {m.bio && <p className="member-bio">{m.bio[locale]}</p>}
                    <a
                      className="member-in"
                      href={m.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${c.profile} — ${m.name}`}
                      title={c.profile}
                    >
                      <LinkedInLogo />
                    </a>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>

          <section className="sec about-status">
            <div className="wrap">
              <div className="head">
                <ScrollText
                  className="h2 two-tone"
                  parts={[c.statusTitle, { text: c.statusAccent, tone: "em" }]}
                />
                <div className="side">
                  <span className="label">{c.statusLabel}</span>
                  <p>{c.statusSide}</p>
                </div>
              </div>
              <ul className="facts-row">
                {c.status.map((s) => (
                  <li key={s.title}>
                    <b>{s.title}</b>
                    <span>{s.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="sec about-ask">
            <div className="wrap">
              <div className="head">
                <ScrollText
                  className="h2 two-tone"
                  parts={[c.askTitle, { text: c.askAccent, tone: "em" }]}
                />
                <div className="side">
                  <span className="label">{c.askLabel}</span>
                  <p>{c.askSide}</p>
                </div>
              </div>
              <ul className="facts-row asks">
                {c.asks.map((a) => (
                  <li key={a.title}>
                    <b>{a.title}</b>
                    <span>{a.text}</span>
                    <a href={askHref(a.href, locale)}>{a.cta} →</a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <Pilot />
        </main>
        <SiteFooter />
      </div>
    </SmoothScroll>
  );
}
