# Page Plateforme : refonte en page technique courte

Date : 2026-12-02. Statut : en attente d'approbation d'Enzo.

## Intention

La page Plateforme n'a pas d'utilité claire aujourd'hui et son design ne fait pas pro (cartes, pastilles, rythme irrégulier, CTA différent de l'accueil). Une grande partie de son contenu répète l'accueil : le journal et l'historique sont dans la console, la sécurité est dans la section Transparence.

Rôle retenu : **la preuve pour ceux qui veulent vérifier avant d'appeler**. Le lecteur est un directeur technique, un RSSI ou un DevSecOps qui a vu l'accueil et veut savoir ce qu'il reçoit exactement, comment c'est construit et ce qui est couvert aujourd'hui.

Règle de l'utilisateur : chaque section doit servir le projet et avoir un intérêt. Une section qui ne répond pas à une question précise du lecteur est retirée.

## Objectifs, non-objectifs, anti-objectifs

**Objectifs**

- Une page courte (environ 2 500 px de haut au lieu de 5 300), dans la même charte que l'accueil : sections ouvertes, séparateurs, texte lisible, mêmes tokens de typographie et d'espacement.
- Chaque section répond à une seule question du lecteur technique.
- Un CTA final identique à celui de l'accueil (programme pilote).

**Non-objectifs**

- Pas de refonte des pages Tarifs, Journal, Candidature.
- Pas de nouvelle direction artistique.

**Anti-objectifs (échec même si « ça marche »)**

- Cartes, pastilles ou boîtes à icônes qui reviennent.
- Contenu dupliqué avec l'accueil.
- Affirmation que le code ne permet pas de démontrer.

## Approches considérées

| Approche                                   | Compromis                                                           | Décision                                                                             |
| ------------------------------------------ | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 1. Supprimer la page                       | Plus simple, mais plus de page de vérification technique            | Écartée                                                                              |
| 2. Page technique courte, 3 blocs          | Rôle clair, plus de doublon, charte de l'accueil                    | **Retenue**                                                                          |
| 3. Garder les 8 sections, refaire le style | Peu risqué côté contenu, mais le doublon et l'utilité floue restent | Repli possible : on peut y glisser section par section si une section retirée manque |

## Les sections

### 1. En-tête

Label « La plateforme », titre centré à deux tons (« Ce que vous recevez. / Comment c'est construit. »), une phrase de chapeau. Pas de bouton : le CTA est à la fin. Question du lecteur : « de quoi parle cette page ? »

### 2. La preuve, puis le correctif

Une seule section, un seul flux en deux temps : (1) la faille avec sa preuve rejouable (requête, réponse, preuve), (2) le correctif et l'attaque rejouée. Les deux visuels existants (`ReplayVisual`, `FixVisual`) sont gardés, sans cadre en carte, côte à côte sur grand écran et empilés sur mobile, avec un connecteur discret 1 → 2. Mention honnête « Exemple illustratif ». Question : « qu'est-ce que je reçois pour chaque faille, et puis-je la vérifier ? »

### 3. L'architecture

Les quatre briques (agent Rust, isolation gVisor, orchestration Temporal, zero-trust mTLS et Cilium) en liste ouverte numérotée, deux colonnes sur grand écran, séparées par des filets, sans icônes dans des boîtes. Chaque brique dit son rôle et son bénéfice, en une phrase. Question : « sur quoi repose le produit, et qu'est-ce qui tourne chez moi ? »

### 4. Le périmètre

Un tableau honnête en deux lignes de statut, sans pastilles :

- **Pris en charge aujourd'hui** : Kubernetes, Docker, lecture seule du schéma PostgreSQL, MySQL et MariaDB (aligné sur la bande d'outils de l'accueil, vérifiée dans le code de l'agent).
- **Prévu** : VM et Linux classiques.

Question : « mon infrastructure est-elle couverte ? »

### 5. CTA final

Même bloc que celui de l'accueil (libellé pilote, un grand bouton, conditions, adresse de contact). Le libellé « Design Partner » disparaît de cette page.

## Retiré, et pourquoi

- **Le journal** (terminal animé) : doublon de la vue « Attaques en direct » de la console.
- **L'historique** (graphique avec données de démonstration) : doublon de la vue « Vue d'ensemble » ; données fictives.
- **Sécurité et conformité** : doublon de la section Transparence de l'accueil ; un lien « Voir comment nous protégeons votre production » pointe vers `/{locale}#securite`.
- **« Intégration GitHub et GitLab »**, **« moins de 50 Mo de mémoire et moins de 1 % de CPU »**, **« Pensé pour RGPD, SOC 2 et ISO 27001 »** : non démontrés dans le code ou la documentation.
- **Niveau « Vision » (hyperviseurs, logique métier)** : promesse lointaine, sans appui dans le code.

## Contraintes

- FR et EN : toute nouvelle chaîne a sa traduction (garde i18n existante).
- Accessibilité et mouvement réduit conservés (les visuels s'affichent à l'état final).
- Espacements sur les tokens existants (`--sec-pad`, `--space-*`), pas de valeur isolée.
- Les fichiers restent dans `src/components/platform/`, un fichier par section (comme `home/sections/`), CSS dans `platform/platform.css`.
- Mise en forme avec Prettier 3.1.0 (celui de la CI).

## À la charge du constructeur

- Les valeurs exactes de mise en page (largeurs, séparateurs, connecteur 1 → 2).
- La rédaction des phrases manquantes, à partir des formulations existantes, sans nouvelle affirmation.
- La vérification, dans le code des dépôts, de la phrase « ouvre une pull request dans votre pipeline » : la conserver seulement si elle est démontrée, sinon dire que le correctif est proposé et testé.
- Le retrait de `FinalCta` de cette page si plus personne ne l'utilise, et la mise à jour des tests de la page.

## À vérifier par Enzo à la relecture

- Le niveau « Prévu » (VM et Linux classiques) est-il bien un engagement que tu veux afficher ?
- Les trois affirmations retirées : l'une d'elles est-elle réelle et à conserver ?
