"use client";
import { useLanguage } from "../../../i18n/Language";
import { Term } from "../Term";
import { Reveal, ScrollText } from "../../site/motion";

/** L'anatomie d'un constat : un extrait de rapport et ses légendes. */
export function Anatomy() {
  const { locale, t } = useLanguage();
  const rows = [
    {
      code: (
        <>
          <span className="hl">
            <Term id="sqli">{t("Injection SQL")}</Term> · api-users
          </span>
          <span className="crit">
            <Term id="cvss">CVSS</Term> 9.8
          </span>
        </>
      ),
      title: t("Ce qui a été exploité"),
      text: t("Le service touché, le type de faille et sa gravité."),
    },
    {
      code: (
        <>
          <span>
            GET /api/users?id=<span className="warn">1 OR 1=1</span>
          </span>
          <span>
            200 · <span className="warn">{t("4 812 lignes au lieu de 1")}</span>
          </span>
        </>
      ),
      title: t("La preuve"),
      text: t(
        "La requête, la réponse et ce qu'elle a permis d'obtenir sur le clone. Vous qualifiez la faille sur des faits.",
      ),
    },
    {
      code: (
        <>
          <span className="del">
            - db.execute(f&quot;SELECT … id = {"{uid}"}&quot;)
          </span>
          <span className="add">
            + db.execute(&quot;SELECT … id = %s&quot;, (uid,))
          </span>
        </>
      ),
      title: t("Le correctif proposé"),
      text: t(
        "La ligne de code ou de configuration à changer, prête à relire et à appliquer par vos équipes.",
      ),
    },
    {
      code: <span className="ok">✓ {t("attaque rejouée : échec")}</span>,
      title: t("La validation"),
      text: t(
        "L'attaque est rejouée sur le clone avec le correctif proposé : elle doit échouer avant que vos équipes ne l'appliquent.",
      ),
    },
  ];
  return (
    <section className="sec">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[t("L'anatomie"), { text: t("d'un constat."), tone: "em" }]}
          />
          <div className="side">
            <span className="label">{t("Chaque faille")}</span>
            <p>
              {t(
                "Seulement les failles réellement exploitables, preuve à l'appui.",
              )}
            </p>
          </div>
        </div>
        <figure className="anatomy">
          {rows.map((r, i) => (
            <Reveal key={r.title} className="anat-row" delay={i * 0.08}>
              <div className="anat-left">
                <div className="anat-code">{r.code}</div>
              </div>
              <div className="anat-note">
                <span className="anat-n">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h3">{r.title}</h3>
                <p>{r.text}</p>
              </div>
            </Reveal>
          ))}
          <figcaption className="src">{t("Exemple illustratif")}</figcaption>
        </figure>
        <div className="tech-link">
          <a href={`/${locale}#securite`}>
            {t("Voir comment nous protégeons votre production")} →
          </a>
        </div>
      </div>
    </section>
  );
}
