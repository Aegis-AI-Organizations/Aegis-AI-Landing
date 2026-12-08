# Journal — harmonisation avec la landing

## Objectif et périmètre

Harmoniser la liste, l'état vide et la lecture d'un article en FR/EN, sans changer les contenus, le CMS, les routes, les permissions ou la pagination. Les liens de documentation seront traités séparément.

## Approches

- Grille actuelle avec visuels arrondis : modification minimale, mais conserve un aspect cartes éloigné des pages validées.
- Liste éditoriale ouverte avec vignettes et séparateurs : première version, remplacée à la demande de l'utilisateur.
- Structure du blog Cloudflare : référence fournie ensuite par l'utilisateur, avec premier article mis en avant puis deux colonnes. Aucun filtre supplémentaire demandé.

## Direction proposée

- Réutiliser les couleurs et polices existantes, sans nouvelle dépendance.
- En-tête aligné à gauche : titre bicolore « Comprendre. Puis agir. », introduction existante.
- Premier article sur toute la largeur, texte à gauche et image facultative à droite.
- Publications suivantes en deux colonnes ouvertes, avec catégorie, date, titre, résumé, auteur et lien. Séparateurs fins pointillés, aucune carte ni image factice.
- Sur mobile, une seule colonne sans débordement.
- État vide sans carte ni promesse absolue sur l'absence d'impact en production.
- Article : largeur de lecture existante, métadonnées bleues/grises, séparateurs fins, images et citations sans gros panneaux arrondis. Préserver les blocs riches, tableaux, code et FAQ.

## Validation

Tests existants, navigation/pagination et prévisualisation privée préservées. Captures FR/EN à 390 et 1440 px, avec contenu long, image absente, état vide et article complet.

## Contrainte locale

La configuration locale a été initialisée avec `npm run cms:setup` et `SITE_URL=http://localhost:3000`, sans clé codée en dur ni versionnée. Le Journal fonctionne sur le port 3000. À la demande de l'utilisateur, dix articles de démonstration par langue ont été ajoutés dans la base locale, avec des slugs `demo-fr-*` / `demo-en-*` et des avertissements explicites. Aucune publication en production.
