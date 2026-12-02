"use client";
import { useLanguage } from "../../../i18n/Language";
import { CountUp, Reveal, ScrollText } from "../../site/motion";

export function Problem() {
  const { t } = useLanguage();
  const facts = [
    {
      to: 277,
      unit: t("jours"),
      text: t("en moyenne avant de détecter une intrusion."),
      src: "IBM Cost of a Data Breach, 2023",
    },
    {
      to: 4.45,
      decimals: 2,
      unit: "M$",
      text: t("de coût moyen pour une brèche."),
      src: "IBM Cost of a Data Breach, 2023",
    },
    {
      to: 68,
      unit: "%",
      text: t("des violations viennent d'une simple erreur."),
      src: "Verizon DBIR, 2024",
    },
  ];
  return (
    <section className="sec problem">
      <div className="wrap">
        <ScrollText
          as="p"
          className="manifesto"
          end={0.42}
          parts={[
            t("Un audit photographie votre infrastructure un jour par an."),
            { text: t("Les 364 autres, vous avancez sans filet."), tone: "em" },
          ]}
        />
        <div className="facts">
          {facts.map((f, i) => (
            <Reveal key={f.src + f.to} className="fact" delay={i * 0.08}>
              <div className="n">
                <CountUp to={f.to} decimals={f.decimals} />
                <small>{f.unit}</small>
              </div>
              <p>{f.text}</p>
              <span className="src">{f.src}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
