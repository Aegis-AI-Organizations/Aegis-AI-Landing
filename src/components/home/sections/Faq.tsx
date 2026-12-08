"use client";
import { useState } from "react";
import { useLanguage } from "../../../i18n/Language";
import { ScrollText } from "../../site/motion";

export function Faq() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(0);
  const items = [
    [
      t("Aegis touche-t-il à ma production ?"),
      t(
        "Non. Aegis lit la structure de votre infrastructure pour en faire une copie, puis toutes les attaques visent cette copie isolée. Votre production ne reçoit aucun trafic d'attaque.",
      ),
    ],
    [
      t("Quelles données sortent de chez moi ?"),
      t(
        "Uniquement la description de vos services : leur nom, leur version, leurs connexions. Jamais le contenu de vos bases de données.",
      ),
    ],
    [
      t("Est-ce que ça remplace un audit humain ?"),
      t(
        "Non, ça le complète. Vos experts gardent les audits approfondis ; Aegis vous protège tous les autres jours de l'année.",
      ),
    ],
    [
      t("Où en est le produit ?"),
      t(
        "Aegis est en bêta privée. Nous ouvrons trois places de pilote gratuit, pendant 90 jours, pour façonner le produit avec les premières équipes.",
      ),
    ],
  ];
  return (
    <section className="sec">
      <div className="wrap faq-wrap">
        <div className="faq-side">
          <span className="label">{t("Questions")}</span>
          <ScrollText className="h2" parts={[t("Avant de vous lancer.")]} />
          <p className="small">
            {t("Une autre question ? L'équipe vous répond sous 24 h.")}
          </p>
        </div>
        <div>
          {items.map(([q, a], i) => (
            <div key={q} className={`qa ${open === i ? "open" : ""}`}>
              <button
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                {q}
                <span className="ic" />
              </button>
              <div className="ans">
                <div>
                  <p>{a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
