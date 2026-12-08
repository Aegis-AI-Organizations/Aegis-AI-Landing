# Documentation Content Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Aligner les contenus documentaires avec le produit et les parcours réellement disponibles.

**Architecture:** Réviser les pages transversales maintenues dans le portail, puis corriger les écarts identifiés dans les sources de services importées. Préserver les routes et les traductions.

**Tech Stack:** Markdown/MDX, Docusaurus, code source Rust/Go/Python/TypeScript, tests existants.

**Spec:** `docs/superpowers/specs/2026-12-06-documentation-design.md`

## Global Constraints

- FR/EN, aucune capacité ou garantie de sécurité inventée.
- Les fichiers importés sont modifiés dans leur dépôt propriétaire.
- Ne pas éditer à la main la référence OpenAPI générée.
- Ne pas déclarer vérifié un déploiement dont seule l'intention est visible dans le code.

## Review Focus

- Instructions copiées : chemins, images, jeton et stockage persistent réellement utilisables.
- Droits : installation administrateur distincte des permissions du service.
- mTLS et isolation : distinguer configuration, couverture et garanties impossibles.
- Correctifs, facturation et limites : disponibilité réelle, pas promesse de la landing.
- Traductions et liens relatifs : préserver les mêmes parcours dans les deux langues.

### Task 1: Pages transversales

**Files:** `Aegis-AI-Documentation/docs/Overview/{introduction,system-architecture,lifecycle,digital-twin,security-model,project-status}.md` et leurs équivalents dans `i18n/fr/docusaurus-plugin-content-docs/current/Overview/`.

**Interfaces:** liens documentaires existants et statuts étayés par les sources.

- [ ] Confronter les affirmations aux workflows Brain, agent, gateway, crew, workers et manifests Infra ; noter les écarts et faits non établis.
- [ ] Corriger les pages et les traductions en distinguant mécanisme implémenté, travaux en cours et projet. Éviter les tests de correspondance exacte de prose.
- [ ] Vérifier les liens, le rendu des diagrammes et le build dans les deux langues.

### Task 2: Installation et sources propriétaires

**Files:** `Aegis-AI-Documentation/docs/Agent/install-infrastructure.md` et traduction ; pages de service réellement concernées dans leurs dépôts `docs/{en,fr}/`, identifiées par `docusaurus.config.ts`.

**Interfaces:** variables agent, image Docker, chart Helm, installateur et parcours dashboard existants.

- [ ] Comparer les instructions au code actuel ; tester syntaxe et prérequis sans installer un agent sur une infrastructure réelle.
- [ ] Corriger les instructions, les droits et les limitations documentées. Pour chaque page importée modifiée, conserver la correction dans son dépôt source et vérifier sa présence dans le build final.
- [ ] Exécuter les vérifications documentaires disponibles, le typecheck et le build FR/EN, puis mettre à jour le graphe.
- [ ] Rapporter précisément les pages vérifiées et les zones restant à contrôler ; ne pas présenter cette passe comme une validation de toutes les pages ou de la production.
