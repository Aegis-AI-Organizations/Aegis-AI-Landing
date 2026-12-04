"use client";
import { useLanguage } from "../../i18n/Language";
import { Pilot } from "../home/sections/Pilot";
import { SiteFooter, SiteNav, contactHref } from "../site/Chrome";
import { Reveal, ScrollText, SmoothScroll } from "../site/motion";
import "../home/home.css";
import "../legal/legal.css";
import "./about.css";
import { TEAM, TEAM_PENDING, aboutContent } from "./aboutContent";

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
  const todo = (what: string) => (
    <mark className="legal-todo">
      [{c.todo} : {what}]
    </mark>
  );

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
                    <span className="member-mark" aria-hidden="true">
                      {initials(m.name)}
                    </span>
                    <b>{m.name}</b>
                    <span className="member-role">
                      {m.role ? m.role[locale] : todo(c.todoRole)}
                    </span>
                    {m.link && (
                      <a href={m.link} target="_blank" rel="noreferrer">
                        {c.profile} →
                      </a>
                    )}
                  </Reveal>
                ))}
                {TEAM_PENDING && (
                  <li className="member pending">
                    <span className="member-mark" aria-hidden="true">
                      +
                    </span>
                    {todo(c.todoMembers)}
                  </li>
                )}
              </ul>
            </div>
          </section>

          <section className="sec about-status">
            <div className="wrap">
              <span className="label">{c.statusLabel}</span>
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
