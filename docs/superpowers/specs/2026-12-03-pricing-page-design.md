# Page Tarifs : tokens expliqués, pilote en avant

Date : 2026-12-03. Statut : **page validée par Enzo le 2026-12-04** (modèle B, voir la dernière révision).

## Intention

La page Tarifs actuelle répète trois fois les mêmes offres (cartes, curseur, tableau), parle de « tokens » sans jamais les définir, ne mentionne pas le pilote gratuit que vend l'accueil, et garde un style à part (CSS Modules, cartes, pastilles). Elle doit permettre à un visiteur de comprendre ce qu'il paiera, d'estimer son besoin, et l'amener au pilote, seule offre ouverte aujourd'hui.

## Modèle de prix retenu

Source de vérité : la slide « Modèle commercial » validée par Enzo le 2026-12-04.

- Unité : le token, tel qu'implémenté dans le Brain (`grpc_services/billing.py`, `PRICING_MATRIX`) : **1 par adresse IP, 3 par API, 5 par application web**, pour une cible testée une fois.
- **Promesse : le périmètre est testé chaque jour** (30 tests par mois). Les offres sont dimensionnées pour ce rythme.
- **Les tokens non utilisés sont reportés** d'un mois sur l'autre (cohérent avec le code : le solde n'expire pas).
- Offres, présentées comme « tarifs prévus à l'ouverture des souscriptions » :
  - **Pilote** : gratuit, 90 jours, 3 places, sans engagement, volume défini avec le client, accès complet.
  - **Starter** : 99 € / mois, 900 tokens / mois, test quotidien d'un périmètre jusqu'à 30 tokens (ex. 1 app, 5 API, 10 IP).
  - **Pro** : 249 € / mois, 3 000 tokens / mois, test quotidien jusqu'à 100 tokens (ex. 3 apps, 20 API, 25 IP).
  - **Entreprise** : sur devis, au-delà de 100 tokens par test ; multi-cluster, accompagnement dédié, canal MSP/MSSP.
- Socle commun à toutes les offres : agent Rust, clone automatique, attaques IA, rapports de failles et correctifs, console Aegis.
- **Jamais sur le site** : coût de service, marge, break-even, marge MSP (données internes de la slide).
- Non décidé, affiché « à préciser à l'ouverture » : recharge de tokens en cours de mois.

## Approches

| Approche                                              | Compromis                                                | Décision    |
| ----------------------------------------------------- | -------------------------------------------------------- | ----------- |
| Restyler la page actuelle                             | Rapide, mais garde la triple répétition et le token flou | Écartée     |
| Refaire la page autour du token expliqué et du pilote | Plus de travail ; la page devient utile et cohérente     | **Retenue** |

## Sections

1. **Hero** : titre centré à deux tons, phrase « Tarifs prévus à l'ouverture. Aujourd'hui, c'est un pilote gratuit. », bouton « Démarrer un pilote ».
2. **Qu'est-ce qu'un token ?** : la règle 1 / 3 / 5 en grand, le report des tokens, et un exemple chiffré (1 app, 5 API, 10 IP = 30 tokens par test, × 30 jours = 900 tokens : l'offre Starter).
3. **Calculateur** : nombre d'IP, d'API et d'applications web → tokens par test, tokens par mois en test quotidien, offre adaptée (Starter jusqu'à 30 tokens par test, Pro jusqu'à 100, Entreprise au-delà). Remplace le curseur en tokens.
4. **Les offres** : Pilote, Starter, Pro, Entreprise, une seule fois, en colonnes ouvertes (filets, pas de cartes), avec pour chacune le périmètre testé chaque jour et un exemple.
5. **FAQ** : ce qu'est un token, ce qui se passe à court de tokens, tokens non utilisés, prix définitifs ou non, peut-on souscrire.
6. **Pilote** : le bloc de fin commun à l'accueil et à la page Technologie.

Retirés : tableau comparatif, curseur en tokens, « Explorer la démonstration » comme action principale.

## Contraintes

- Style de l'accueil (classe `.lp`, tokens CSS, en-têtes `.head`, titres à deux tons) ; plus de CSS Modules propres à la page pour ce qui est refait.
- FR / EN, accessibilité (calculateur utilisable au clavier, libellés), mouvement réduit.
- Aucune affirmation non tranchée : recharge et volume du pilote restent « à préciser ».
- Les montants affichés viennent d'un seul fichier de contenu.

## Laissé au constructeur

Mise en page exacte, bornes et valeurs par défaut du calculateur, rédaction des réponses de FAQ à partir de ce document.

## Révision : les offres d'abord

Retour d'Enzo : page peu convaincante. Diagnostic validé : prix trop tardifs, offres visuellement faibles, calculateur déconnecté des offres, sections toutes identiques. Nouvelle structure (on pourra ajouter des informations en dessous ensuite) :

1. Hero court, centré : titre et une phrase.
2. Les offres en grand, avec le sélecteur de périmètre (IP, API, applications web) au-dessus : l'offre adaptée s'allume dans la grille. Chaque offre a son action (pilote : candidature ; Entreprise : contact ; Starter et Pro : ouverture prochaine).
3. La règle des tokens en un bandeau compact sous les offres (IP 1 · API 3 · application web 5 · tokens reportés).
4. FAQ, puis bloc pilote.

## Révision : direction A « grille unifiée »

Choisie par Enzo parmi trois maquettes (A grille unifiée, B phrase calculatrice, C tableau comparatif).

- Hero court centré.
- Bandeau pilote encadré sous le hero : « Aujourd'hui : pilote gratuit de 90 jours », bouton principal.
- Les trois offres payantes (Starter, Pro, Entreprise) dans un seul bloc encadré à trois colonnes séparées par des filets verticaux, de même hauteur, chacune avec le même type de bouton en bas (« Commencer par le pilote » pour Starter et Pro, faute de liste d'attente ; « Nous contacter » pour Entreprise). L'offre adaptée est teintée, avec un filet bleu en haut et la mention « Adaptée à vous ».
- Sous la grille, une ligne centrée « Estimer pour mon périmètre : IP · API · Apps = N tokens / test » qui pilote la mise en avant.
- Puis la règle des tokens en une ligne, ce qui est inclus, la mention « hors taxes », la FAQ et le bloc pilote.

## Révision finale : premium, simple, rassurant

Validée par Enzo après essai sur la vraie page (les maquettes refaites à la main ne reflétaient pas le rendu du site).

1. Hero centré : « Simple. / Sans surprise. »
2. Quatre offres en colonnes ouvertes (filet en haut) ; seul le pilote est mis en avant (filet et libellé bleus, bouton principal). Starter et Pro : « Ouverture prochaine » ; Entreprise : « Nous contacter ».
3. Une ligne pour ceux qui hésitent (« Le pilote gratuit mesure votre périmètre réel »), puis les garanties en ligne de puces.
4. Tableau comparatif par offre (volume, produit, accompagnement). Les tokens du pilote se reportent aussi (confirmé par Enzo le 2026-12-04). Choix du rédacteur : multi-cluster réservé à Entreprise, comme sur la slide.
5. FAQ (la règle des tokens y est expliquée), puis bloc pilote.

L'estimateur est supprimé : les exemples de périmètre de chaque offre suffisent, et le pilote mesure le périmètre réel.

## Révision : modèle B (2026-12-04)

Retour d'Enzo : Starter et Pro ne différaient que par le volume, et le saut de Pro (249 €) à Entreprise (sur devis) était trop grand. Décision : quatre offres, Entreprise remplacée par Business avec un prix d'entrée public. La slide « Modèle commercial » a été refaite et validée sur ce modèle.

| Offre    | Prix              | Tokens / mois | Test quotidien | Environnements | Utilisateurs | Support     |
| -------- | ----------------- | ------------- | -------------- | -------------- | ------------ | ----------- |
| Pilote   | Gratuit, 90 jours | défini        | défini         | défini         | défini       | équipe      |
| Starter  | 99 €              | 900           | ≤ 30 tokens    | 1              | 3            | e-mail      |
| Pro      | 249 €             | 3 000         | ≤ 100 tokens   | 3              | 10           | prioritaire |
| Business | dès 699 €         | dès 9 000     | > 100 tokens   | illimités      | illimités    | dédié       |

- Business inclut aussi le multi-cluster et le canal MSP/MSSP (marge de 30 % : interne, jamais sur le site).
- 699 € correspond à un test quotidien jusqu'à 300 tokens (300 × 30 = 9 000) ; au-delà, volume et prix se discutent.
- **À implémenter avant l'ouverture des souscriptions** : la plateforme n'applique encore aucune limite d'environnements ni d'utilisateurs par offre.
