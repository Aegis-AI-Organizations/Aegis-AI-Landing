"use client";
import { useState, type KeyboardEvent } from "react";
import { useLanguage } from "../../../i18n/Language";
import { Term } from "../Term";
import { ScrollText } from "../../site/motion";

const METHODS = [
  {
    id: "k8s",
    name: "Kubernetes",
    cmd: 'helm install aegis-agent ./Aegis-AI-Agent/chart --set-string token="<VOTRE_JETON>"',
  },
  {
    id: "docker",
    name: "Docker",
    cmd: 'docker run -d --read-only --cap-drop=ALL -e DEPLOYMENT_TOKEN="<VOTRE_JETON>" -e AGENT_SECRET_FILE_OVERRIDE=/var/lib/aegis-agent/agent_secret.json --mount type=volume,src=aegis-agent-state,dst=/var/lib/aegis-agent --mount type=bind,src=/var/run/docker.sock,dst=/var/run/docker.sock,readonly ghcr.io/aegis-ai-organizations/aegis-ai-agent:latest',
  },
  {
    id: "linux",
    name: "Linux",
    cmd: 'curl -fsSL "https://api.aegis-ai.fr/install.sh?token=<VOTRE_JETON>" | sudo bash',
  },
] as const;

export function Install() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const notes = [
    <>
      {t("Un")} <Term id="daemonset">DaemonSet</Term>{" "}
      {t("sur chaque nœud, installé par")} <Term id="helm">Helm</Term>.{" "}
      {t(
        "Prérequis : récupérer le dépôt Aegis-AI-Agent dans le dossier courant, disposer des droits Kubernetes nécessaires et adapter les valeurs du chart à votre environnement.",
      )}
    </>,
    <>
      {t(
        "Exemple pour un hôte Docker Linux : le volume conserve les identifiants de l'agent. Le socket Docker permet la découverte, mais donne des droits étendus sur l'hôte ; son montage en lecture seule ne limite pas les opérations de l'API Docker.",
      )}
    </>,
    <>
      {t("Un service")} <Term id="systemd">systemd</Term>{" "}
      {t(
        "sur une machine Linux avec systemd. L'installation nécessite sudo ; le service s'exécute ensuite sous un utilisateur dédié. Ce mode ne signifie pas que la découverte des VM et Linux classiques est déjà disponible.",
      )}
    </>,
  ];
  const onKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + METHODS.length) % METHODS.length;
    setActive(next);
    document.getElementById(`install-tab-${METHODS[next].id}`)?.focus();
  };
  const m = METHODS[active];
  return (
    <section className="sec">
      <div className="wrap">
        <div className="head">
          <ScrollText
            className="h2 two-tone"
            parts={[
              t("Installer l'agent,"),
              { text: t("selon votre environnement."), tone: "em" },
            ]}
          />
          <div className="side">
            <span className="label">{t("Installation")}</span>
            <p>
              {t(
                "L'agent se connecte vers Aegis, jamais l'inverse : aucun port à ouvrir chez vous.",
              )}
            </p>
          </div>
        </div>
        <div
          className="install-tabs"
          role="tablist"
          aria-label={t("Méthode d'installation")}
        >
          {METHODS.map((x, i) => (
            <button
              key={x.id}
              id={`install-tab-${x.id}`}
              role="tab"
              aria-selected={active === i}
              aria-controls="install-panel"
              tabIndex={active === i ? 0 : -1}
              className={active === i ? "on" : ""}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {x.name}
            </button>
          ))}
        </div>
        <div
          className="install-panel"
          id="install-panel"
          role="tabpanel"
          aria-labelledby={`install-tab-${m.id}`}
        >
          <p className="label">{t("Exemple à adapter avant exécution")}</p>
          <code className="install-cmd">
            <span className="install-prompt" aria-hidden="true">
              $
            </span>
            {m.cmd.replace("<VOTRE_JETON>", `<${t("VOTRE_JETON")}>`)}
          </code>
          <p>{notes[active]}</p>
          <p className="install-token">
            {t(
              "Votre jeton de déploiement (ag_…) est généré dans la console Aegis à l'ajout d'un agent. Remplacez le jeton d'exemple et vérifiez les prérequis avant l'installation.",
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
