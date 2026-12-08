# Page Technologie : remplir la page et la renommer

Date : 2026-12-02. Statut : validé par Enzo (remplissage 1, 2, 3 et renommage).

Suite de `2026-12-02-platform-page-design.md`. La page refaite fait vide (un titre et deux lignes par section, de grandes zones noires) et le nom « Plateforme » est vague.

## Décisions

- **Nom** : « Technologie » (EN « Technology »). Choix du rédacteur parmi les options proposées (Technologie, Sous le capot, Architecture), sur sa recommandation.
- **URL** : `/{lang}/technologie`. `/{lang}/plateforme` redirige en permanence (308) vers la nouvelle URL. Navigation, pied de page, lien de la section Transparence, métadonnées et tests mis à jour. Le dossier `src/components/platform/` devient `src/components/technology/`.
- **Preuve et correctif** : une seule fenêtre large à deux volets (1 · la preuve à gauche, 2 · le correctif à droite), avec une barre de titre de constat, un texte plus grand, et une seule mention « Exemple illustratif » sous la fenêtre.
- **Architecture** : un schéma HTML/CSS au lieu d'une simple liste. « Chez vous » : l'agent Rust en lecture seule ; une frontière ; « Chez Aegis · France » : Temporal orchestre des bacs à sable gVisor qui attaquent le clone isolé ; liens annotés mTLS et Cilium. Chaque nœud porte le numéro de sa ligne de légende ; les quatre phrases existantes deviennent la légende. Disposition verticale sur mobile.
- **Périmètre** : trois lignes. Infrastructure découverte (Kubernetes, Docker : pods, services, namespaces, ingress, conteneurs, ports, volumes) ; bases de données en lecture seule du schéma (PostgreSQL, MySQL, MariaDB : tables et colonnes, jamais le contenu) ; prévu (VM et Linux classiques).

## Approches

| Approche                                    | Compromis                                                 | Décision    |
| ------------------------------------------- | --------------------------------------------------------- | ----------- |
| Agrandir textes et espacements seulement    | Rapide, mais la page reste sans visuel fort               | Écartée     |
| Visuels porteurs (fenêtre, schéma, tableau) | Plus de travail, la page gagne une raison d'être regardée | **Retenue** |

## Contraintes

Celles de la spec précédente : aucune carte ni pastille décorative, tokens d'espacement, FR/EN, mouvement réduit, aucune affirmation non démontrée. Les nœuds du schéma et la fenêtre sont des visuels de produit, pas des cartes de contenu.

## Révision : même langage visuel que l'accueil

Retour d'Enzo : la page ne respectait pas le style de l'accueil. Validé : recomposer la page uniquement avec les briques de l'accueil.

- Hero comme l'accueil (titre centré à deux tons, bouton pilote) avec la vraie console (`ConsoleDemo`, vue « Les failles trouvées ») comme visuel.
- Chaque constat : en-tête « titre à gauche, label et phrase à droite », puis les trois temps numérotés (preuve, correctif, validation) dans le style des étapes de la Transparence.
- Architecture : le schéma de la Transparence (`TransparencyDiagram`, désormais paramétrable par ses libellés) annoté 1 à 4, et la liste numérotée par zones à gauche.
- Périmètre : deux colonnes à puces (`flow-col`), « Pris en charge aujourd'hui » et « Prévu ».
- La fenêtre de constat et le schéma à boîtes faits main sont retirés.

## Révision 2 : style commun, visuels propres

Retour d'Enzo : la révision précédente recopiait l'accueil. Validé : même style (typographie, couleurs, espacements, mise en page ouverte, titres à deux tons) mais des visuels propres à la page, rien de réutilisé tel quel depuis l'accueil (ni console, ni schéma de la Transparence).

1. Hero : titre centré et frise « la vie d'une session » (Lecture → Clone → Attaques → Preuve → Correctif → Destruction du clone), qui se remplit à l'entrée dans l'écran.
2. Anatomie d'un constat : extrait de rapport en mono, sans cadre, relié par des traits fins à quatre légendes (ce qui a été exploité, la preuve, le correctif, la validation).
3. Architecture en couches : coupe verticale de chez vous jusqu'au clone, avec la frontière (mTLS, Cilium) ; la couche survolée est mise en avant.
4. Périmètre : deux colonnes, « Aujourd'hui » et « Prévu », noms en grand et détail dessous.
5. CTA pilote commun.

## Révision 3 : expliquer le fonctionnement

Validé par Enzo. Quatre sections ajoutées, toutes appuyées sur le code des dépôts :

- Installation : Helm (DaemonSet), Docker sans privilèges, service systemd ; commandes reprises du README de l'agent. L'agent se connecte vers Aegis (canal sortant).
- Ce que l'agent lit et masque : exemple avant / après conforme à `redact_environment_value_with_redactor` (clés contenant PASS, SECRET, TOKEN, KEY, AUTH → `[REDACTED]` ; mot de passe des URL de connexion remplacé).
- Un agent inoffensif : non-root, lecture seule, `cap-drop=ALL`, binaire statique unique.
- Les attaques : les trois rôles d'Agent-Crew (orchestrateur, expert, exécutant en lecture seule), Temporal et gVisor, cible unique le clone.

Corrections : frise du hero plus lisible et alignée, architecture en deux colonnes avec une frontière plus visible, colonne « Prévu » complétée.
