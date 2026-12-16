"use client";
import Link from "next/link";
import { ArrowRight, Bug, ShieldAlert, Terminal } from "lucide-react";
import { useLanguage } from "../../../i18n/Language";
import { apiDocsUrl, docsUrl } from "../../site/Chrome";
import { Reveal, ScrollText } from "../../site/motion";

export function KubernetesTransparency() {
  const { locale, t } = useLanguage();
  const checks = [
    {
      icon: ShieldAlert,
      title: t("Audit RBAC & exposition"),
      text: t(
        "Rôles trop permissifs, network policies absentes, ingress exposés publiquement.",
      ),
    },
    {
      icon: Bug,
      title: t("CVE connues"),
      text: t(
        "Templates Nuclei taggés CVE sur les images et services détectés.",
      ),
    },
    {
      icon: Terminal,
      title: t("Injections & XSS"),
      text: t(
        "Sondes sqlmap sur les endpoints SQL détectés, probes XSS basiques.",
      ),
    },
  ];
  return (
    <section className="sec" id="securite">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[
              t("Ce qu’Aegis lit sur votre cluster."),
              { text: t("Rien de plus, rien de moins."), tone: "em" },
            ]}
          />
          <div className="side">
            <span className="label">{t("Sécurité")}</span>
            <p>
              {t(
                "Pas une démo marketing : voici le format exact de ce que l’agent remonte, et les outils qui tournent sur la copie.",
              )}
            </p>
          </div>
        </div>
        <Reveal className="persona-term">
          <pre>
            {`service: checkout-api
image: checkout-api:2.4.1
rbac: role/edit namespace "prod" via ServiceAccount "checkout-sa"
networkPolicy: egress → payments-api:8443`}
          </pre>
        </Reveal>
        <p className="persona-term-cap">
          {t(
            "Exemple anonymisé — la structure que l’agent lit, jamais le contenu.",
          )}
        </p>
        <div className="persona-checks">
          {checks.map((c, i) => (
            <Reveal key={c.title} className="persona-check" delay={i * 0.08}>
              <c.icon className="ic" size={22} aria-hidden="true" />
              <h3 className="h3">{c.title}</h3>
              <p>{c.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="flow-cols">
          <Reveal className="flow-col">
            <h3 className="h3">{t("Ce qu’Aegis reçoit")}</h3>
            <ul>
              <li>{t("Le nom et la version de vos workloads")}</li>
              <li>
                {t(
                  "La structure de vos manifests : RBAC, network policies, ingress",
                )}
              </li>
            </ul>
          </Reveal>
          <Reveal className="flow-col" delay={0.06}>
            <h3 className="h3">{t("Ce qui ne quitte jamais votre cluster")}</h3>
            <ul>
              <li>{t("Le contenu de vos Secrets Kubernetes")}</li>
              <li>{t("Le contenu de vos bases de données")}</li>
              <li>{t("Le trafic de vos utilisateurs")}</li>
            </ul>
          </Reveal>
        </div>
        <div className="flow-foot">
          <ul className="flow-chips">
            <li>{t("Révocation de l’agent en un clic")}</li>
            <li>{t("Zero-trust de bout en bout")}</li>
            <li>{t("Hébergé en France")}</li>
          </ul>
          <div className="flow-links">
            <a href={docsUrl(locale)} target="_blank" rel="noreferrer">
              {t("Lire l'architecture")} ↗
            </a>
            <a href={apiDocsUrl(locale)} target="_blank" rel="noreferrer">
              {t("API publique")} ↗
            </a>
            <Link href={`/${locale}/technologie`}>
              {t("Découvrir la technologie")}{" "}
              <ArrowRight className="arr" size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
