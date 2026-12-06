"use client";
import { useLanguage } from "../../../i18n/Language";
import { Reveal, ScrollText } from "../../site/motion";

/** Le rôle de l'agent et les accès à examiner avant son installation. */
export function Harmless() {
  const { t } = useLanguage();
  const facts = [
    [
      t("Collecte"),
      t(
        "Il collecte la structure de votre infrastructure ; les attaques sont exécutées sur le clone.",
      ),
    ],
    [
      t("Permissions"),
      t(
        "Les droits dépendent du déploiement. L'accès au socket Docker donne des droits étendus sur l'hôte, même monté en lecture seule.",
      ),
    ],
    [
      t("État local"),
      t(
        "L'agent conserve ses identifiants localement : un emplacement accessible en écriture reste nécessaire.",
      ),
    ],
    ["Rust", t("Un binaire compilé, sans interpréteur à installer.")],
  ];
  return (
    <section className="sec">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[
              t("Un agent qui observe."),
              { text: t("Des accès à examiner."), tone: "em" },
            ]}
          />
          <div className="side">
            <span className="label">{t("Chez vous")}</span>
            <p>
              {t(
                "La collecte est conçue pour lire votre infrastructure. Les permissions et protections sont à vérifier pour chaque mode d'installation.",
              )}
            </p>
          </div>
        </div>
        <ul className="harmless">
          {facts.map(([k, text], i) => (
            <Reveal key={k} as="li" delay={i * 0.06}>
              <b>{k}</b>
              <p>{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
