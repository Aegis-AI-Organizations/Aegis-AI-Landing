"use client";
import { Faq } from "../../home/sections/Faq";

const ITEMS: [string, string][] = [
  [
    "Mes clients partagent-ils le même agent ?",
    "Non. Chaque client a son propre agent et son propre token — aucun identifiant n'est mutualisé entre eux.",
  ],
  [
    "Les scans de mes clients sont-ils isolés entre eux ?",
    "Oui. Chaque scan tourne dans son propre namespace, qui est détruit après la session.",
  ],
  [
    "Un test peut-il perturber l'infrastructure d'un client ?",
    "Non. Les attaques tournent sur un clone isolé de chaque environnement, jamais sur l'infrastructure de production de vos clients.",
  ],
  [
    "Comment je présente les résultats à mes clients ?",
    "Depuis un tableau de bord unique qui consolide tous vos clients, avec une preuve technique par faille plutôt qu'une simple promesse.",
  ],
];

export function DevopsFaq() {
  return <Faq items={ITEMS} heading="Avant d'embarquer vos clients." />;
}
