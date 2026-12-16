# Différencier `/kubernetes` et `/devops-infogerance` : remplacer la Transparency partagée

Date : 2026-12-16 · Statut : à valider par Enzo · Périmètre : `src/components/kubernetes/sections/KubernetesTransparency.tsx`, `src/components/devops-infogerance/sections/DevopsTransparency.tsx`, CSS associé

## Intention

Les deux pages persona (`/kubernetes`, `/devops-infogerance`) partagent aujourd'hui la section Transparency à l'identique : même `TransparencyDiagram` (schéma SVG abstrait), même narration en 3 temps « Vous connectez l'agent → Il clone / Il attaque → Vous recevez », copie simplement reformulée d'une page à l'autre. C'est précisément ce qui fait dire « pages recolorées, pas vraiment différentes ».

Option retenue avec Enzo (sur 3 proposées) : **Option C**. On garde Hero / Problems / Benefits / Pilot tels qu'ils ont été validés et alignés (ne pas rouvrir ce travail), et on remplace uniquement la zone « schéma + narration » de la Transparency par une section propre à chaque page, de nature structurellement différente :

- `/kubernetes` → **« Ce qu'Aegis lit, concrètement »** : un bloc technique façon terminal montrant un exemple anonymisé réaliste de ce que l'agent remonte, puis la vraie liste d'outils utilisés. Public technique (« pas de bordel ») : preuve par la précision, pas par le marketing.
- `/devops-infogerance` → **« Comment on isole chaque client »** : plusieurs lignes clients anonymisées, chacune avec son propre agent/scan, convergeant vers un tableau de bord unique. Public opérationnel (gérer N clients) : preuve par l'isolation, pas par la technique K8s.

Les deux nouveaux blocs sont ancrés dans les mécaniques réelles du produit (voir « Grounding » plus bas) : aucune métrique, aucun témoignage, aucun cas client n'est inventé. Les identifiants affichés (noms de service, tokens, namespaces) sont des exemples illustratifs anonymisés, explicitement annotés comme tels.

## Grounding (ce qui est vrai, d'après `Aegis-AI-Documentation`)

- **Agent** (Rust, chez le client, lecture seule) : lit uniquement des métadonnées — noms/versions de services, connexions entre eux, RBAC, network policies, versions d'image. Ne lit jamais le contenu des bases de données, des secrets, ni le trafic utilisateur. Rédaction à la source.
- **Deployer** (Go/Temporal) : construit un sandbox par scan dans un namespace dédié `aegis-war-room-<scan_id>`, avec une vraie `NetworkPolicy` (default-deny egress) et un `ResourceQuota`/`LimitRange`. Détruit après la session.
- **Pentest worker** (Python) : outils réels — `sqlmap`, Nikto, templates Nuclei taggés CVE, sondes SQLi/XSS basiques.

Ces faits sont déjà utilisés ailleurs sur le site (Benefits, Problems, FAQ) ; cette spec ne fait que leur donner une forme visuelle différente sur chaque page persona.

## Objectifs, non-objectifs

**Objectifs**

- Rendre `/kubernetes` et `/devops-infogerance` structurellement différentes dès le scroll, pas juste par le texte.
- Rester factuel : zéro métrique, cas client ou témoignage inventés.
- Ne pas casser les sections déjà validées et alignées (Hero, Problems, Benefits, Pilot) ni les colonnes de confiance (« Ce qu'Aegis reçoit » / « Ce qui ne quitte jamais ») ni la ligne de garanties + liens.

**Non-objectifs**

- Ne pas retravailler Problems/Benefits/Pilot : ils restent tels quels.
- Ne pas toucher à `TransparencyDiagram` ni à la section Transparency de la **home** (`src/components/home/sections/Transparency.tsx`), qui continue d'utiliser le schéma partagé tel quel.
- Ne pas traiter ici le point « correctif overclaim » déjà identifié sur `/technologie` et `/tarifs` (hors périmètre, décidé séparément).

**Point d'attention pour la relecture d'Enzo — exception à la règle « pas de carte »**

Le projet proscrit les blocs façon carte (fond + bordure + coin arrondi) pour les listes d'entrées (Audience, Problems, Benefits). Le bloc terminal proposé ci-dessous a un fond légèrement teinté et une bordure fine, **parce qu'il représente une sortie de terminal/code réelle**, pas une liste d'arguments encartée — c'est le même registre qu'un bloc de code dans une doc technique, pas une carte marketing. Si Enzo considère que ça reste trop proche d'une « carte », l'alternative de repli est indiquée à la fin de chaque section ci-dessous.

## Ce qui ne change pas sur les deux pages

- `<div className="flow-cols">` : les deux colonnes **« Ce qu'Aegis reçoit »** / **« Ce qui ne quitte jamais »** (contenu déjà spécifique à chaque page, déjà validé).
- `<div className="flow-foot">` : les puces de garantie (révocation, zero-trust, hébergé France) et les liens (« Lire l'architecture », « API publique », « Découvrir la technologie »).
- Le `<div className="head">` haut de section est **remplacé** (voir ci-dessous) : il introduit aujourd'hui le schéma qui disparaît, il doit annoncer le nouveau contenu.
- L'`id="securite"` de la section est conservé (ancre utilisée ailleurs, à vérifier en implémentation).

## `/kubernetes` — « Ce qu'Aegis lit, concrètement »

### Head (remplace le `head` actuel)

- `label` (eyebrow, classe `.label` existante) : `Sécurité` — inchangé, cohérent avec le reste du site.
- Titre deux tons (`ScrollText` ou `h2 two-tone`, comme aujourd'hui) :
  - Ton normal : « Ce qu'Aegis lit sur votre cluster. »
  - Ton atténué (`em`) : « Rien de plus, rien de moins. »
- Paragraphe côté (`.side p`) : « Pas une démo marketing : voici le format exact de ce que l'agent remonte, et les outils qui tournent sur la copie. »

### Bloc terminal (remplace `<div className="td-grid">`)

Bloc unique, pleine largeur, police `var(--mono)` (JetBrains Mono, déjà utilisé par `TransparencyDiagram`), fond légèrement teinté (`oklch(94% 0.008 250 / 0.03)` ou équivalent au token déjà utilisé par `.ic-box`), bordure fine `var(--line)`, pas de coin arrondi prononcé (style terminal, pas carte). Contenu :

```
service: checkout-api
image: checkout-api:2.4.1
rbac: role/edit namespace "prod" via ServiceAccount "checkout-sa"
networkPolicy: egress → payments-api:8443
```

Légende sous le bloc, petite taille, `var(--faint)` : « Exemple anonymisé — la structure que l'agent lit, jamais le contenu. »

### Liste des checks réels (sous le bloc terminal, remplace les `zones`)

Trois entrées plates (même registre que Problems/Benefits : icône 22px au-dessus, titre `h3`, texte — **pas de carte**), en grille à 3 colonnes desktop / 1 colonne mobile (même breakpoint que `.benefits-grid`, 760px) :

1. Icône `ShieldAlert` — **« Audit RBAC & exposition »** — « Rôles trop permissifs, network policies absentes, ingress exposés publiquement. »
2. Icône `Bug` — **« CVE connues »** — « Templates Nuclei taggés CVE sur les images et services détectés. »
3. Icône `Terminal` — **« Injections & XSS »** — « Sondes sqlmap sur les endpoints SQL détectés, probes XSS basiques. »

_(Titres/textes à vérifier en implémentation avec la technique de line-wrap déjà utilisée ailleurs — grid-search Playwright sur une plage de largeurs — pour garantir un nombre de lignes cohérent entre les 3 colonnes, par le contenu, jamais par une astuce CSS.)_

### Repli si le bloc terminal est jugé trop « carte »

Remplacer le fond teinté + bordure par un simple bloc `<pre>`-like sans fond ni bordure, juste la police mono et une indentation, séparé du reste par une ligne `border-top` fine (même traitement que `.flow-col` aujourd'hui).

## `/devops-infogerance` — « Comment on isole chaque client »

### Head (remplace le `head` actuel)

- `label` : `Sécurité` — inchangé.
- Titre deux tons :
  - Ton normal : « Un agent par client. »
  - Ton atténué (`em`) : « Un scan isolé par client. »
- Paragraphe côté : « Chaque client a son propre agent et son propre scan. Rien n'est mutualisé entre eux — seul le tableau de bord l'est. »

### Bloc terminal multi-lignes (remplace `<div className="td-grid">`)

Même traitement visuel que le bloc K8s (mono, fond teinté léger, bordure fine), mais show **plusieurs lignes** au lieu d'un seul exemple, pour représenter le multi-client :

```
client-a   agent:ag_7f2c1e   scan:aegis-war-room-c8a1   → détruit après session
client-b   agent:ag_93d08a   scan:aegis-war-room-f03e   → détruit après session
client-c   agent:ag_1b77aa   scan:aegis-war-room-9c2d   → détruit après session
```

Légende sous le bloc : « Exemple anonymisé — format des identifiants, pas de vrais clients. »

Sous le bloc, une ligne de convergence visuelle simple (pas de schéma complexe) : une flèche vers le bas + texte, ou icône `LayoutDashboard` centrée avec légende : **« Résultats consolidés dans un seul tableau de bord. »**

### Liste des garanties d'isolation (sous le bloc terminal)

Trois entrées plates, même registre que ci-dessus :

1. Icône `KeyRound` — **« Agent et token dédiés »** — « Aucun identifiant partagé entre vos clients. »
2. Icône `Boxes` — **« Scan isolé, par client »** — « Chaque scan tourne dans son propre namespace, détruit après la session. »
3. Icône `LayoutDashboard` — **« Un seul endroit pour tout voir »** — « Vous suivez tous vos clients depuis un tableau de bord unique. »

_(Même remarque que pour K8s : vérifier le line-wrap par le contenu avant de valider les textes finaux.)_

### Repli si jugé trop « carte »

Même repli que pour K8s : bloc `<pre>`-like sans fond/bordure, séparateur `border-top` fin.

## Système transverse

- **CSS** : nouveau fichier partagé `src/components/home/styles/persona-transparency.css` (ou extension de `transparency.css` si Enzo préfère un seul fichier), importé dans `home.css` comme les autres (`problems.css`, `benefits.css`). Classes scoping : `.k8s-read` / `.devops-isolation` pour éviter toute collision avec les classes `.zone`/`.td-grid` qui restent utilisées par la home.
- **i18n** : tout le texte français passe par `t()`, chaque nouvelle chaîne doit avoir son entrée dans `src/i18n/en.json` (anglais fidèle, pas de reformulation).
- **Mouvement** : `Reveal` sur le bloc terminal et sur chaque entrée de liste, comme le reste des sections persona (délai échelonné `i * 0.08`).
- **Accessibilité** : le bloc terminal est du texte, pas une image — lisible par un lecteur d'écran tel quel ; prévoir un `aria-label` du type « Exemple de données lues par l'agent » sur le conteneur si le balisage (`<pre>`/`<code>`) ne suffit pas à donner le contexte.
- **Mobile** : bloc terminal en scroll horizontal si une ligne dépasse la largeur à 375 px (`overflow-x: auto`, comme on ferait pour un vrai bloc de code), plutôt que de forcer un retour à la ligne qui casserait l'alignement des colonnes `client-x / agent:... / scan:...`.

## Laissé au constructeur

- Les valeurs exactes de padding/gap du nouveau bloc (cohérentes avec les tokens `--space-*` existants).
- Le choix final entre le bloc teinté et le repli `<pre>` si la relecture d'Enzo tranche en faveur du repli.
- La mise à jour de `KubernetesPage.test.tsx` / `DevopsPage.test.tsx` : les assertions sur l'ancien texte (« Il clone », « consolidées dans un seul tableau de bord », etc. dans le contexte Transparency) sont à remplacer par des assertions sur le nouveau contenu.
- Vérification du line-wrap des 3 entrées de chaque liste de checks/garanties sur toute la plage de largeurs (technique Playwright déjà utilisée dans ce projet), avant de figer la copie finale.

## Vérification attendue

- `npx vitest run`, `npx tsc --noEmit`, `npx eslint` sur les dossiers touchés — tous verts.
- Captures 1440 px / 2000 px / 390 px des deux nouvelles sections, FR et EN.
- Confirmation qu'aucun chiffre, logo ou témoignage client n'apparaît (vérification anti-objectif).
- Relecture d'Enzo sur : le choix bloc teinté vs `<pre>`, le texte exact des deux titres deux-tons, et les 3+3 entrées de check/garantie avant implémentation finale.
