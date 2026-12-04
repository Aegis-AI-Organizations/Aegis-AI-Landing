"use client";
import { Fragment, type ReactNode } from "react";
import { useLanguage } from "../../i18n/Language";
import { SiteFooter, SiteNav, type SitePage } from "../site/Chrome";
import { Reveal, ScrollText, SmoothScroll } from "../site/motion";
import "../home/home.css";
import "./legal.css";
import {
  LAST_UPDATE,
  LEGAL_INFO,
  legalContent,
  type Block,
  type LegalKey,
} from "./legalContent";

/** Remplace `{clé}` par la valeur de LEGAL_INFO, ou par un emplacement « à compléter ». */
function useFill() {
  const { locale } = useLanguage();
  const c = legalContent[locale];
  return (text: string): ReactNode =>
    text.split(/\{(\w+)\}/g).map((part, i) => {
      if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
      const key = part as LegalKey;
      const value = LEGAL_INFO[key];
      return value ? (
        <Fragment key={i}>{value}</Fragment>
      ) : (
        <mark key={i} className="legal-todo">
          [{c.todo} : {c.keys[key]}]
        </mark>
      );
    });
}

export function LegalPage({ kind }: { kind: "notice" | "privacy" }) {
  const { locale } = useLanguage();
  const c = legalContent[locale];
  const page = c[kind];
  const fill = useFill();
  const navPage: SitePage = kind === "notice" ? "legal" : "privacy";
  const block = (b: Block, i: number) =>
    typeof b === "string" ? (
      <p key={i}>{fill(b)}</p>
    ) : (
      <ul key={i}>
        {b.list.map((item) => (
          <li key={item}>{fill(item)}</li>
        ))}
      </ul>
    );

  return (
    <SmoothScroll>
      <div className="lp tech legal">
        <SiteNav page={navPage} />
        <main>
          <section className="sec legal-hero">
            <div className="wrap">
              <div className="head">
                <ScrollText
                  as="h1"
                  className="h2 two-tone"
                  parts={[page.title, { text: page.accent, tone: "em" }]}
                />
                <div className="side">
                  <span className="label acc">{page.label}</span>
                  <p>{page.intro}</p>
                  <p className="legal-date">
                    {c.updated} : {LAST_UPDATE[locale]}
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="sec legal-body">
            <div className="wrap">
              {page.sections.map((s) => (
                <Reveal key={s.title} as="article" className="legal-row">
                  <h2>{s.title}</h2>
                  <div className="legal-text">{s.blocks.map(block)}</div>
                </Reveal>
              ))}
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </SmoothScroll>
  );
}
