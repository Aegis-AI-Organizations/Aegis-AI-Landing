# Documentation Aegis — périmètre et direction

## Demande

Traiter ensemble les quatre points explicités par l'utilisateur : Docusaurus dans la DA actuelle, liens génériques vers sa homepage, documentation à jour et domaine `docs.aegis-ai.fr` confirmé. DNS géré chez Cloudflare.

## Approche

Conserver Docusaurus et ses routes ; remplacer son habillage, corriger la configuration de publication et réviser les contenus sur la base du code. Migrer vers un autre générateur serait inutile. Corriger seulement les liens ou seulement les couleurs laisserait la demande incomplète.

## Direction visuelle

Réutiliser les tokens de la landing : fond quasi noir, texte blanc/gris, accent bleu, titres Space Grotesk, texte Inter et code JetBrains Mono. Supprimer Orbitron, néons cyan, grands dégradés, halos et cartes décoratives. Homepage ouverte, séparateurs fins, titre bicolore et entrées vers démarrage, architecture et API. Appliquer la même charte à la navbar, sidebar, pages Markdown, tableaux, code et footer. Préserver clavier, focus, mobile, langue et lisibilité des contenus techniques.

## Domaine et liens

- Docusaurus : `url: "https://docs.aegis-ai.fr"`, `baseUrl: "/"`.
- Le CNAME DNS public pointe déjà vers `aegis-ai-organizations.github.io` ; GitHub Pages reconnaît le domaine. Ne pas modifier les autres DNS ni le tunnel de la landing.
- Déploiement actuel par GitHub Actions : le réglage Pages du dépôt est nécessaire, un fichier CNAME seul ne suffit pas.
- Au 6 décembre : certificat HTTPS non valide pour ce domaine, et `https_enforced` désactivé. Ne jamais contourner la vérification TLS.
- Liens génériques landing : `/fr/` en français, `/` en anglais sur le nouveau domaine. Conserver un lien profond seulement lorsqu'il est explicitement intitulé « API ».
- Ne pas pousser, fusionner ou déployer sans demande ; vérifier HTTPS avant la bascule publique des liens.

## Contenu

Retirer les annonces non établies (« v2.0 disponible », production-ready) et distinguer implémenté, en cours et prévu. Vérifier introduction, architecture générale, cycle d'analyse, copie isolée, modèle de sécurité, état du projet, installation agent et documentation de la landing, en FR/EN. Contrôler les commandes, les variables, les permissions et le parcours dashboard dans leurs dépôts propriétaires.

Les pages importées à la génération sont corrigées dans `docs/{en,fr}` du dépôt source ; les copies du portail ne sont pas une source durable. Ne pas modifier manuellement les pages OpenAPI générées. Signaler les faits de déploiement non vérifiables plutôt que les inventer.

## Vérification

Tests des liens et de la homepage, suites existantes, typecheck et build FR/EN. Captures réelles de la homepage, d'un guide et de l'API sur ordinateur/mobile ; liens et ressources vérifiés après navigation, pas seulement au chargement initial. Builds isolés du serveur de développement. Aucun secret ni donnée locale de test dans Git.
