# Landing Aegis AI : passage au niveau « grands noms de la tech »

Date : 2026-12-01 · Statut : validé par Enzo · Périmètre : `src/components/landing/` (page `/[lang]`)

## Intention

La landing actuelle (refonte « prisme », en prod sur aegis-ai.fr) a un bon concept mais une exécution qui ne fait pas encore « grande boîte ». L'objectif : qu'un CTO ou un investisseur qui arrive sur la page se dise « c'est une vraie boîte » dans les cinq premières secondes. Références citées : Apple, Notion, n8n.

Ce que ces références ont en commun et qu'on vise :

- une idée par écran, titres très grands, beaucoup d'air ;
- le produit montré et mis en scène comme un objet ;
- typographie et espacements sur une échelle stricte ;
- retenue : un seul accent, peu d'effets, mouvement court et motivé ;
- une progression narrative qui mène au CTA.

## Objectifs, non-objectifs, anti-objectifs

**Objectifs**

- Restructurer la page en 7 temps (ci-dessous) et resserrer chaque section.
- Mettre le prisme (hero) et la console (section 4) en vedette, façon dévoilement produit.
- Remplacer l'absence de preuve sociale par de la transparence technique.
- Unifier l'échelle typographique, la grille, les espacements et le mouvement.

**Non-objectifs**

- Pas de nouvelle direction artistique : on garde le fond sombre, le bleu accent (`--accent`), Space Grotesk / Inter / JetBrains Mono, le prisme copie/production et la console de démo existante (option A validée ; option B « fond clair » écartée).
- Pas de refonte des pages Tarifs, Journal, Plateforme, Candidature, ni du CMS.
- Pas de changement du Dashboard.

**Anti-objectifs (échec même si « ça marche »)**

- Faux signaux de confiance : aucun logo client, témoignage ou chiffre d'usage inventé (Aegis n'a ni partenaire ni accompagnement à ce jour).
- Effets gratuits qui ralentissent la page ou ne servent pas le message.
- Régression d'accessibilité (`prefers-reduced-motion`, navigation clavier des onglets, contrastes) ou du bilinguisme FR/EN.

## Contraintes

- Next.js 16 avec breaking changes : lire `node_modules/next/dist/docs/` avant d'écrire du code (cf. `AGENTS.md`).
- Styles scopés sous `.lp` dans `landing.css` / `console.css` pour ne pas toucher aux autres pages.
- Animations avec GSAP + ScrollTrigger et Lenis (`SmoothScroll`), déjà en place dans `motion.tsx`. Toute animation doit avoir un repli `prefersReducedMotion()`.
- i18n : chaînes françaises passées à `t()`, traductions dans `src/i18n/en.json`. Toute nouvelle chaîne doit avoir sa version anglaise.
- CI : `npm run lint`, `npm run build`, `npm run coverage` (Vitest). Les tests de `landing.test.tsx` doivent être mis à jour, pas supprimés.
- Commits `[TAG] Impératif`, travail sur branche + PR (pas de push direct sur `main`).

## Approches considérées

|     | Approche                                                                                        | Compromis                                                                                              | Décision    |
| --- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ----------- |
| A   | Garder l'univers actuel et le pousser au niveau (resserrer, re-hiérarchiser, mettre en scène)   | Moins spectaculaire qu'une refonte, mais rapide et sûr ; le concept du clone est déjà différenciant    | **Retenue** |
| B   | Nouvelle direction artistique (fond clair façon Apple/Notion, sections sombres pour le produit) | Plus frappant, mais refonte complète et Dashboard/blog à réaligner ; trop risqué après la deadline MVP | Écartée     |

Sous-choix validés avec Enzo via maquettes :

- Hero : **centré, prisme en vedette** (style Apple), préféré à « deux colonnes resserré » et à « console en vedette ».
- Console : **dévoilement** (la console arrive inclinée et se redresse au scroll), préféré au « guide latéral épinglé ».

## Le déroulé (8 sections → 7 temps)

### 1. Hero — centré, prisme en vedette

- Badge `Bêta privée · 3 places` (pastille verte animée), titre deux tons centré « Attaquez le clone. / Jamais la production. » (2e ligne en `--muted`), sous-titre ≤ 2 lignes : « Des agents IA testent en continu une copie isolée de votre infrastructure, et vous livrent la correction. », un bouton principal « Démarrer un pilote » (`/candidature/pilot`) + un lien texte « Voir la console › » (ancre `#console`).
- Le prisme (`PrismScene`) passe **sous** le texte, en grand, centré, avec un halo bleu radial discret. Le cycle d'état existant (recherche → faille critique → corrigée) est conservé, mais **les trois bulles d'annotation et les trois KPI du hero sont retirés**.
- Bandeau d'outils compatibles : conservé, plus discret (taille et contraste réduits), en bas du hero.
- Le hero **n'est pas épinglé**. Pendant qu'il sort de l'écran, le prisme amorce sa séparation (copie qui monte, production qui descend), animation liée au scroll sans épinglage. La section 3 garde son propre `PrismScene` et reprend l'histoire là où le hero l'a laissée ; la section 2 reste entre les deux. _(Choix du rédacteur, suite à la relecture.)_

### 2. Le problème — une phrase, des chiffres lisibles

- Fusion de « Contexte » (3 cartes de stats) et « Pourquoi maintenant ».
- Une seule phrase très grande, révélée au scroll (`ScrollText`) : « Un audit photographie votre infrastructure un jour par an. Les 364 autres, vous avancez sans filet. »
- En dessous, sur une ligne, les trois statistiques actuelles (277 jours, 4,45 M$, 68 %) en texte lisible (plus de monospace gris clair), chacune avec sa source. Plus de cartes encadrées.

### 3. Comment ça marche — 3 temps

- Même mécanique épinglée autour du prisme, mais **3 étapes au lieu de 4** : Copier → Attaquer → Corriger (« Les failles » et « La correction » fusionnent : la faille est montrée avec sa preuve puis sa correction déjà testée).
- Une idée par écran, scroll épinglé plus court.

### 4. Le produit — la console dévoilée

- Titre centré : « Tout ce qui se passe. / Dans une seule console. », label `La console Aegis`.
- La `ConsoleDemo` arrive inclinée en 3D (perspective, `rotateX`, échelle réduite), puis se redresse et occupe toute la largeur utile au fil du scroll, avec un halo accent sous la fenêtre.
- Sous la console, des onglets en pastilles pour les 5 vues existantes (`CONSOLE_VIEWS` : vue d'ensemble, infrastructure, attaques en direct, failles, rapport). Rotation automatique tant que l'utilisateur n'a pas interagi ; elle s'arrête au premier clic. Onglets accessibles au clavier (rôles `tablist`/`tab`).
- Les pastilles n'affichent que le titre de la vue. La description existante de chaque vue (« Votre niveau de risque, en un coup d'œil. »…) s'affiche dans une légende centrée sous la console, qui change avec l'onglet actif. _(Choix du rédacteur.)_
- Pas de scroll épinglé ici : la section 3 est la seule section épinglée de la page. Le dévoilement est une animation liée au scroll, sans épinglage.

### 5. Transparence — remplace « Sécurité »

- Titre : « Offensif sur la copie. / Transparent sur tout le reste. » + phrase assumée : « Pas encore de logos à vous montrer. Alors on vous montre exactement comment ça marche. »
- Schéma de flux horizontal : Votre production → (lecture seule, métadonnées) → Agent Aegis (Rust, périmètre verrouillé) → (reconstruit) → Clone isolé (sandbox gVisor, détruit après chaque session) ← attaques IA.
- Deux colonnes :
  - **Ce qu'Aegis reçoit** : nom et version des services, connexions entre eux.
  - **Ce qui n'en sort jamais** : contenu des bases de données, secrets et identifiants, trafic des utilisateurs.
- Ligne de garanties en pastilles : arrêt d'urgence en un clic, zero-trust de bout en bout, conforme RGPD, **hébergé en France** (confirmé), + liens « Lire l'architecture ↗ » (docs) et « API publique ↗ », + lien vers `/[lang]/plateforme`.
- **Frontière de confiance (confirmée par Enzo)** : l'agent Rust tourne **chez le client**, en lecture seule. Le clone, les attaques, la console et les rapports tournent **sur l'infrastructure Aegis, hébergée en France**. Le schéma matérialise deux zones : « Chez vous » (production + agent) et « Chez Aegis · France » (clone isolé, agents IA, console). Les résultats et preuves ne « sortent » donc pas de chez le client : ils sont produits sur le clone, côté Aegis. La colonne de gauche devient **« Ce qu'Aegis reçoit »** : nom et version des services, connexions entre eux. Les preuves sont mentionnées dans la zone Aegis (« produites sur le clone, jamais sur votre production »).
- Contenu repris des garanties actuelles et de `PlatformPage.tsx` ; aucune affirmation nouvelle hors hébergement France et frontière ci-dessus.

### 6. Le pilote — offre + CTA final fusionnés

- Bloc unique avec halo accent : label `Programme pilote · 3 places`, titre « Vos premières failles, / le jour même. », texte « 90 jours gratuits sur votre infrastructure. Sans engagement, sans carte bancaire. Les rapports restent à vous. » (sans carte bancaire : confirmé).
- Bouton principal « Démarrer un pilote » + lien « Parler à l'équipe › » → `mailto:contact@aegis-ai.fr` avec objet prérempli (« Pilote Aegis AI »). L'adresse existe (routage Cloudflare actif).
- Frise en 4 temps sous le bloc : Jour 1 · 2 h installation guidée / Jour 1 · 30 min copie prête / Jour 1 premières failles / Jours 2 → 90 vous gardez tout.
- La section « CTA final » distincte disparaît **de la landing uniquement** : `FinalCta` reste utilisé par `PlatformPage.tsx`, hors périmètre. _(Choix du rédacteur.)_

### 7. FAQ puis footer

- FAQ conservée, alignée sur la nouvelle grille, **avec une correction validée par Enzo** : la réponse à « Où en est le produit ? » affirmait « Trois entreprises l'utilisent pendant 90 jours », ce qui est faux. Nouvelle réponse : « Aegis est en bêta privée. Nous ouvrons trois places de pilote gratuit, pendant 90 jours, pour façonner le produit avec les premières équipes. »
- Footer : ajouter la page LinkedIn entreprise à côté de GitHub **si l'URL est fournie** ; sinon rien.

## Système transverse

- **Typographie** : une échelle unique et documentée en tokens (`--fs-display`, `--fs-h2`, `--fs-h3`, `--fs-lead`, `--fs-body`, `--fs-small`, `--fs-label`) avec `clamp()` ; titres en Space Grotesk 500, interlettrage serré sur les grandes tailles.
- **Grille et espacement** : conteneur unique (`.wrap`, 1200 px), échelle d'espacement en tokens ; un espacement vertical de section constant (sauf sections épinglées).
- **Couleur** : un seul accent (bleu `--accent`) pour l'action et l'emphase ; vert/orange/rouge réservés aux états (succès, alerte, critique) ; on retire les reliquats cyan et Orbitron s'ils subsistent sur la landing.
- **Mouvement** : courbe `--out` par défaut, entrées ≤ 600 ms, rien de décoratif en boucle hors prisme et indicateur « live » ; chaque animation de scroll a un état statique propre sous `prefers-reduced-motion`.
- **Mobile** : chaque section vérifiée à 375 px ; sur mobile, le dévoilement 3D de la console et le scroll épinglé se dégradent en version statique empilée.

## Laissé au constructeur

- Les valeurs exactes de l'échelle typographique et d'espacement, des durées et du halo.
- Le découpage en composants et le nettoyage du CSS devenu mort.
- Le texte anglais des nouvelles chaînes (traduction fidèle du français).
- Les textes français non fournis ici (étape « Corriger » fusionnée, ligne de chaque statistique, libellés du schéma) : à écrire à partir des formulations existantes, sans nouvelle affirmation, et à faire relire par Enzo dans la PR. _(Choix du rédacteur.)_
- La mise à jour des tests existants pour la nouvelle structure.

## Vérification attendue

- `npm run lint`, `npm run build`, `npm run coverage` au vert.
- Captures 1440 px et 375 px de chaque section, FR et EN, comparées avant/après.
- Contrôle `prefers-reduced-motion` et navigation clavier des onglets console et de la FAQ.
