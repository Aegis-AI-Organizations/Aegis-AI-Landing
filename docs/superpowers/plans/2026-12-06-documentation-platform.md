# Documentation Platform Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Mettre le portail documentaire dans la DA Aegis, préparer son domaine et corriger les liens de la landing.

**Architecture:** Conserver Docusaurus 3.9.2 et les routes existantes. Remplacer la homepage et la feuille de style, modifier la configuration d'hébergement et corriger les deux helpers de liens partagés de la landing.

**Tech Stack:** Docusaurus, React, TypeScript, CSS, Vitest, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-06-documentation-design.md`

## Global Constraints

- FR/EN, DA existante, aucune nouvelle dépendance.
- Aucun changement aux autres DNS, aucun contournement TLS, aucun déploiement automatique.
- Ne pas confondre page importée et source propriétaire.
- Préserver les données locales, le CMS de la landing et les routes documentaires.

## Review Focus

- URLs FR/EN : racine correcte, pas de préfixe de dépôt.
- Certificat non prêt : ne pas annoncer une migration publique terminée.
- Navigation entre routes : absence de mélange de styles.
- Petits écrans : sidebar, tableaux et code sans débordement de page.
- Documentation distante : ne pas écraser les sources par une ancienne copie importée.

### Task 1: Domaine et liens

**Files:** `Aegis-AI-Documentation/docusaurus.config.ts`, `.github/workflows/documentation.yml`, `README.md`; `Aegis-AI-Landing/src/components/site/Chrome.tsx`, `src/components/home/chrome.test.tsx`.

**Interfaces:** conserver `docsUrl(locale: string)` et `apiDocsUrl(locale: string)`.

- [ ] Ajouter et exécuter des tests échouant pour les destinations : `docsUrl("fr")` = `https://docs.aegis-ai.fr/fr/`, `docsUrl("en")` = `https://docs.aegis-ai.fr/`. Vérifier les liens génériques rendus dans le header et le footer ; API = `/[fr/]docs/Swagger-API/aegis-ai-gateway-api/`.
- [ ] Corriger les helpers et configurer Docusaurus avec le domaine confirmé et `baseUrl: "/"`.
- [ ] Documenter le CNAME, le réglage GitHub Pages existant, la validation HTTPS et l'ordre de bascule. Ne pas ajouter un enregistrement déjà présent.
- [ ] Exécuter la suite landing et les vérifications de configuration du portail.

### Task 2: DA du portail

**Files:** `Aegis-AI-Documentation/src/pages/index.tsx`, `src/pages/index.test.tsx`, `src/css/custom.css`, `i18n/fr/code.json`, `static/img/logo.svg`, `docusaurus.config.ts`.

**Interfaces:** conserver les liens internes vers introduction, installation, architecture et API ; les composants Docusaurus gèrent le préfixe de langue.

- [ ] Vérifier par tests que les entrées démarrage, architecture et API restent accessibles.
- [ ] Réécrire la homepage avec les composants existants, sans badge de version ni promesse non établie.
- [ ] Appliquer les tokens de la landing aux pages et à leur navigation ; remplacer le logo par le bouclier utilisé sur le site.
- [ ] Exécuter `npm run test:run`, `npm run typecheck`, puis `npm run build` depuis le portail. Exécuter les tests landing après les changements de liens.
- [ ] Inspecter les captures homepage/guide/API à 390 et 1440 px, avec navigation client et mouvement réduit.
- [ ] Vérifier les ressources générées à la racine ; signaler toute limitation réseau ou TLS. Mettre à jour le graphe depuis `Repository`.

### Suite

Exécuter séparément `2026-12-06-documentation-content.md`, puis présenter les résultats et les points nécessitant activation distante. Pas de push ou merge sans demande.
