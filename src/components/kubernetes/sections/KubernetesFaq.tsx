"use client";
import { Faq } from "../../home/sections/Faq";

const ITEMS: [string, string][] = [
  [
    "Quels droits RBAC l'agent demande-t-il ?",
    "L'agent est en lecture seule. Il lit la structure de vos manifests — workloads, RBAC, network policies, versions des images — mais ne peut rien modifier dans votre cluster.",
  ],
  [
    "Le contenu de mes Secrets sort-il du cluster ?",
    "Non. Le contenu de vos Secrets Kubernetes n'est jamais lu ni transmis, seule leur existence et leur rattachement sont pris en compte.",
  ],
  [
    "Est-ce que ça touche à mon cluster de production ?",
    "Non. Aegis clone la structure de votre cluster dans un espace isolé ; toutes les attaques visent cette copie, votre production ne reçoit aucun trafic d'attaque.",
  ],
  [
    "Est-ce que ça remplace un audit de sécurité humain ?",
    "Non, ça le complète. Vos experts gardent les audits approfondis ; Aegis surveille votre cluster tous les autres jours de l'année.",
  ],
];

export function KubernetesFaq() {
  return <Faq items={ITEMS} heading="Avant de scanner votre cluster." />;
}
