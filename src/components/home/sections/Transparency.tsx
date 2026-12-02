"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../../../i18n/Language";
import { apiDocsUrl, docsUrl } from "../../site/Chrome";
import { Reveal, ScrollText } from "../../site/motion";
import { TransparencyDiagram } from "../TransparencyDiagram";

export function Transparency() {
  const { locale, t } = useLanguage();
  const here = t("Chez vous");
  const aegis = t("Chez Aegis · France");
  // Trois groupes : la frontière de confiance entoure les étapes 2 et 3.
  const zones = [
    {
      label: here,
      start: 1,
      steps: [
        [
          t("Il lit"),
          t(
            "L'agent lit la structure de vos services, en lecture seule : leurs noms, leurs versions, leurs connexions.",
          ),
        ],
      ],
    },
    {
      label: aegis,
      start: 2,
      isAegis: true,
      steps: [
        [
          t("Il clone"),
          t(
            "Aegis reconstruit une copie isolée, détruite après chaque session.",
          ),
        ],
        [
          t("Il attaque"),
          t(
            "Les agents IA attaquent uniquement la copie. Votre production ne reçoit rien.",
          ),
        ],
      ],
    },
    {
      label: here,
      start: 4,
      steps: [
        [
          t("Vous recevez"),
          t("La preuve et la correction, produites sur la copie."),
        ],
      ],
    },
  ];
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
        <div className="td-grid">
          <TransparencyDiagram />
          <div className="zones">
            {zones.map((z, g) => (
              <Reveal
                key={g}
                className={`zone ${z.isAegis ? "aegis" : ""}`}
                role="group"
                aria-label={z.label}
                delay={g * 0.08}
              >
                <span className={`label ${z.isAegis ? "acc" : ""}`}>
                  {z.label}
                </span>
                <ol start={z.start}>
                  {z.steps.map(([title, text], i) => (
                    <li key={title}>
                      <span className="n">{z.start + i}</span>
                      <h3 className="h3">{title}</h3>
                      <p>{text}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>
            ))}
          </div>
        </div>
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
          <ul className="flow-chips">
            <li>{t("Arrêt d'urgence en un clic")}</li>
            <li>{t("Zero-trust de bout en bout")}</li>
            <li>{t("Conforme RGPD")}</li>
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
