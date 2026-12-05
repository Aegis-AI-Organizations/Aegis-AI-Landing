"use client";
import { useLanguage } from "../../i18n/Language";
import { Pilot } from "../home/sections/Pilot";
import { SiteFooter, SiteNav, contactHref } from "../site/Chrome";
import { Reveal, ScrollText, SmoothScroll, SplitTitle } from "../site/motion";
import "../home/home.css";
import "./about.css";
import { TEAM, aboutContent } from "./aboutContent";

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
          <section className="about-hero">
            <div className="wrap about-hero-copy">
              <Reveal as="span" className="label acc">
                {c.label}
              </Reveal>
              <SplitTitle
                as="h1"
                className="h1 display"
                lines
                parts={[c.title, { text: c.accent, tone: "em" }]}
              />
              <Reveal as="p" className="lead" delay={0.3}>
                {c.intro}
              </Reveal>
            </div>
          </section>

          <section className="sec about-why">
            <div className="wrap">
              <div className="head">
                <ScrollText
                  className="h2 two-tone"
                  parts={[c.whyTitle, { text: c.whyAccent, tone: "em" }]}
                />
                <div className="side">
                  <span className="label">{c.whyLabel}</span>
                  {c.why.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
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
              <ol className="team">
                {TEAM.map((m, i) => (
                  <Reveal
                    as="li"
                    key={m.name}
                    className="member"
                    delay={i * 0.06}
                  >
                    <div className="member-id">
                      {m.photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          className="member-face"
                          src={m.photo}
                          alt=""
                          width={56}
                          height={56}
                          loading="lazy"
                        />
                      ) : (
                        <span className="member-face" aria-hidden="true">
                          {initials(m.name)}
                        </span>
                      )}
                      <div className="member-name">
                        <b>{m.name}</b>
                        <span className="member-role">{m.role[locale]}</span>
                      </div>
                    </div>
                    <div className="member-text">
                      {m.bio && <p>{m.bio[locale]}</p>}
                      <a
                        href={m.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${c.profile} — ${m.name}`}
                      >
                        {c.profile} ↗
                      </a>
                    </div>
                  </Reveal>
                ))}
              </ol>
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
