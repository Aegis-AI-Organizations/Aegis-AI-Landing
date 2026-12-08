"use client";
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLanguage } from "../../i18n/Language";

/** Définitions en français simple ; chaque texte passe par t() pour l'anglais. */
export const DEFINITIONS = {
  mtls: "Chiffrement où les deux côtés prouvent leur identité par certificat : l'agent et Aegis ne parlent jamais à un inconnu.",
  cilium:
    "Outil qui applique des règles réseau dans Kubernetes : il décide qui a le droit de parler à qui.",
  gvisor:
    "Bac à sable créé par Google : un noyau en espace utilisateur réduit les interactions des charges isolées avec le noyau de l'hôte.",
  temporal:
    "Moteur qui enchaîne les étapes d'une analyse et mémorise où elle en est : une panne n'oblige pas à tout recommencer.",
  zerotrust:
    "Principe de sécurité : aucune connexion n'est fiable par défaut, chacune doit prouver son identité.",
  helm: "Gestionnaire de paquets de Kubernetes : il installe une application en une seule commande.",
  daemonset:
    "Type de déploiement Kubernetes qui place une copie de l'agent sur chaque machine du cluster.",
  systemd:
    "Gestionnaire de services de Linux : il lance l'agent au démarrage et le relance s'il s'arrête.",
  cvss: "Note standard de gravité d'une faille, de 0 à 10. Au-dessus de 9, elle est critique.",
  sqli: "Attaque qui glisse du code dans une requête à la base de données pour lire ou modifier ce qu'elle contient.",
  pods: "Plus petite unité de Kubernetes : un ou plusieurs conteneurs qui tournent ensemble.",
  namespaces:
    "Espaces qui regroupent et séparent les ressources d'un cluster Kubernetes, par équipe ou par projet.",
  ingress:
    "Porte d'entrée de Kubernetes : elle dirige le trafic venu d'internet vers le bon service.",
  kubernetes:
    "Plateforme qui fait tourner et coordonne des conteneurs sur plusieurs machines.",
  postgresql:
    "Base de données relationnelle open source, très répandue en entreprise.",
  mysql:
    "Base de données relationnelle open source, parmi les plus utilisées sur le web.",
  mariadb: "Variante open source de MySQL, compatible avec elle.",
  docker:
    "Outil qui emballe une application avec tout ce dont elle a besoin dans un conteneur.",
} as const;

export type TermId = keyof typeof DEFINITIONS;

/**
 * Un terme technique souligné en pointillés. Sa définition s'affiche au survol,
 * au focus clavier et au tap (mobile) ; Échap la referme.
 */
export function Term({ id, children }: { id: TermId; children: ReactNode }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [shift, setShift] = useState(0);
  const tip = useRef<HTMLSpanElement>(null);
  const tipId = useId();
  // Un tap déclenche focus puis clic : le clic ne doit pas refermer ce que le focus vient d'ouvrir.
  const openedAt = useRef(0);
  const show = () => {
    if (!open) openedAt.current = Date.now();
    setOpen(true);
  };

  // Garde la bulle dans l'écran sur les petites largeurs.
  useLayoutEffect(() => {
    if (!open || !tip.current) return;
    const r = tip.current.getBoundingClientRect();
    const margin = 12;
    const over = r.right - (window.innerWidth - margin);
    const under = margin - r.left;
    if (over > 0) setShift((s) => s - over);
    else if (under > 0) setShift((s) => s + under);
  }, [open]);

  const close = () => {
    setOpen(false);
    setShift(0);
  };

  return (
    <span
      className={`term ${open ? "open" : ""}`}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") show();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") close();
      }}
    >
      <button
        type="button"
        className="term-word"
        aria-describedby={tipId}
        aria-expanded={open}
        onClick={() => {
          if (!open) show();
          else if (Date.now() - openedAt.current > 400) close();
        }}
        onFocus={show}
        onBlur={close}
        onKeyDown={(e) => {
          if (e.key === "Escape") close();
        }}
      >
        {children}
      </button>
      <span
        ref={tip}
        id={tipId}
        role="tooltip"
        className="term-tip"
        style={{ transform: `translateX(calc(-50% + ${shift}px))` }}
      >
        {t(DEFINITIONS[id])}
      </span>
    </span>
  );
}
