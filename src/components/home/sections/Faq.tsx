"use client";
import { useState } from "react";
import { trackAttributionEvent } from "@/lib/attribution";
import { useLanguage } from "../../../i18n/Language";
import { ScrollText } from "../../site/motion";

const DEFAULT_ITEMS: [string, string][] = [
  [
    "Aegis touche-t-il à ma production ?",
    "Non. Aegis lit la structure de votre infrastructure pour en faire une copie, puis toutes les attaques visent cette copie isolée. Votre production ne reçoit aucun trafic d'attaque.",
  ],
  [
    "Quelles données sortent de chez moi ?",
    "Uniquement la description de vos services : leur nom, leur version, leurs connexions. Jamais le contenu de vos bases de données.",
  ],
  [
    "Est-ce que ça remplace un audit humain ?",
    "Non, ça le complète. Vos experts gardent les audits approfondis ; Aegis vous protège tous les autres jours de l'année.",
  ],
  [
    "Où en est le produit ?",
    "Aegis est en bêta privée. Nous ouvrons trois places de pilote gratuit, pendant 90 jours, pour façonner le produit avec les premières équipes.",
  ],
];

export function Faq({
  items = DEFAULT_ITEMS,
  label = "Questions",
  heading = "Avant de vous lancer.",
  lead = "Une autre question ? L'équipe vous répond sous 24 h.",
}: {
  items?: [string, string][];
  label?: string;
  heading?: string;
  lead?: string;
}) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(0);
  const resolved = items.map(([q, a]) => [t(q), t(a)] as [string, string]);
  return (
    <section className="sec">
      <div className="wrap faq-wrap">
        <div className="faq-side">
          <span className="label">{t(label)}</span>
          <ScrollText className="h2" parts={[t(heading)]} />
          <p className="small">{t(lead)}</p>
        </div>
        <div>
          {resolved.map(([q, a], i) => (
            <div key={q} className={`qa ${open === i ? "open" : ""}`}>
              <button
                aria-expanded={open === i}
                onClick={() => {
                  if (open !== i) trackAttributionEvent("faq_item_open", q);
                  setOpen(open === i ? -1 : i);
                }}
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
