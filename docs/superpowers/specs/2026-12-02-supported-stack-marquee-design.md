# Bandeau du périmètre pris en charge

## Intention

Remplacer la promesse trop large du hero par le périmètre réellement démontré dans le code produit, et rendre le survol du bandeau fluide sans interrompre son mouvement.

## Approches

- **Périmètre produit retenu :** afficher uniquement les environnements détectés ou introspectés par l’agent. C’est la formulation la plus honnête.
- **Stack interne écartée :** Helm, GitHub Actions et Argo CD servent à construire ou déployer Aegis, mais ne sont pas des intégrations produit.
- **Liste ambitieuse écartée :** Terraform, GitLab CI et les trois clouds n’ont pas de collecteur dédié aujourd’hui.

## Contenu

- Libellé français : `Périmètre pris en charge aujourd’hui`
- Libellé anglais : `Supported today`
- Liste : `Kubernetes`, `Docker`, `PostgreSQL`, `MySQL`, `MariaDB`
- La duplication de la liste reste uniquement technique pour produire la boucle continue.

## Mouvement

- Le bandeau conserve sa vitesse normale hors survol.
- Au survol, sa vitesse descend progressivement de 100 % à 20 % en 500 ms, sans atteindre zéro.
- À la sortie, elle remonte progressivement à 100 % en 500 ms.
- Le changement de vitesse utilise l’animation existante via Web Animations API, sans dépendance.
- Avec `prefers-reduced-motion: reduce`, le bandeau reste immobile.

## Non-objectifs

- Aucun nouveau logo, connecteur ou support produit.
- Aucun changement de layout, de typographie ou de contenu hors bandeau.
