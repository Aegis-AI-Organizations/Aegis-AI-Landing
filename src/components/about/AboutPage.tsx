"use client";
import { useLanguage } from "../../i18n/Language";
import { Pilot } from "../home/sections/Pilot";
import { SiteFooter, SiteNav, contactHref } from "../site/Chrome";
import { Reveal, ScrollText, SmoothScroll, SplitTitle } from "../site/motion";
import "../home/home.css";
import "./about.css";
import { TEAM, aboutContent } from "./aboutContent";

/** Logo LinkedIn au trait. */
function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.001 9.55005C12.9181 8.61327 14.1121 8 15.501 8C18.5385 8 21.001 10.4624 21.001 13.5V21H19.001V13.5C19.001 11.567 17.434 10 15.501 10C13.568 10 12.001 11.567 12.001 13.5V21H10.001V8.5H12.001V9.55005ZM5.00098 6.5C4.17255 6.5 3.50098 5.82843 3.50098 5C3.50098 4.17157 4.17255 3.5 5.00098 3.5C5.8294 3.5 6.50098 4.17157 6.50098 5C6.50098 5.82843 5.8294 6.5 5.00098 6.5ZM4.00098 8.5H6.00098V21H4.00098V8.5Z"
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

          <section className="sec about-team">
            <div className="wrap">
              <div className="team-head">
                <span className="label">{c.teamLabel}</span>
                <ScrollText
                  className="h2 two-tone"
                  parts={[c.teamTitle, { text: c.teamAccent, tone: "em" }]}
                />
                <p>{c.teamSide}</p>
              </div>
              <ul className="team">
                {TEAM.map((m) => (
                  <li key={m.name} className="member">
                    <div className="member-id">
                      {m.photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          className="member-face"
                          src={m.photo}
                          alt=""
                          width={64}
                          height={64}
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
                        <a
                          className="member-in"
                          href={m.link}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${c.profile} — ${m.name}`}
                          title={c.profile}
                        >
                          <LinkedInMark />
                        </a>
                      </div>
                    </div>
                    {m.bio && <p className="member-bio">{m.bio[locale]}</p>}
                  </li>
                ))}
                <li className="member member-you">
                  <b>{c.youTitle}</b>
                  <p className="member-bio">{c.youText}</p>
                  <a href="#nous-rejoindre">{c.youCta} →</a>
                </li>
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

          <section className="sec about-ask" id="nous-rejoindre">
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
