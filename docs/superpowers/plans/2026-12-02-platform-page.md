# Platform Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the 8-section Platform page with a short technical page of five open sections that mirrors the home page's visual system.

**Architecture:** `PlatformPage.tsx` becomes a thin composition of section files under `src/components/platform/sections/`. The two existing visuals (replay, fix diff) are kept as components. The closing block reuses the home `Pilot` section. Dead sections, dead CSS and `FinalCta` are deleted.

**Tech Stack:** React, TypeScript, CSS, Vitest

**Spec:** `docs/superpowers/specs/2026-12-02-platform-page-design.md`

## Global Constraints

- No cards, chips or icon boxes on the page. Open layouts, rules, plain text.
- Spacing only from existing tokens (`--sec-pad`, `--space-*`); font sizes from `--fs-*`.
- Every new string has an entry in `src/i18n/en.json` (the guard in `src/i18n/landing-i18n.test.ts` must pass).
- Reduced motion: visuals render in their final state (existing `useLoop` behaviour).
- Claims allowed on the page: only those in the spec. Removed: GitHub/GitLab integration, "50 Mo / 1 % CPU", RGPD/SOC 2/ISO 27001, the "Vision" tier, the journal, the history chart, the security list.
- Format with `npx --yes prettier@3.1.0` (the CI version). Commit messages `[TAG] Imperative sentence`.

## Review Focus

- English render of the page has no French strings left (title, scope table, labels).
- Page has exactly one `h1`, one `Pilot` block with `id="pilote"`, and no `.surface` or `.chip` elements.
- The "Exemple illustratif" mention stays next to both visuals (they are sample data).
- No horizontal scroll at 375 px (the two visuals stack, the scope table stays readable).
- `/fr/plateforme` links from nav, footer and the home Transparency section still resolve.

---

### Task 1: Page structure, content and tests

**Files:**

- Create: `src/components/platform/sections/PlatformHero.tsx`, `ProofFix.tsx`, `Architecture.tsx`, `Scope.tsx`, `visuals.tsx` (move `useLoop`, `ReplayVisual`, `FixVisual` here)
- Modify: `src/components/platform/PlatformPage.tsx` (composition only), `src/components/platform/PlatformPage.test.tsx`, `src/i18n/en.json`
- Delete: `src/components/site/FinalCta.tsx`

**Interfaces:**

- Consumes: `Pilot` from `../../home/sections/Pilot`, `ScrollText`, `Reveal`, `SplitTitle` from `../../site/motion`.
- Produces: `PlatformHero()`, `ProofFix()`, `Architecture()`, `Scope()`; `PlatformPage` renders `SiteNav`, `PlatformHero`, `ProofFix`, `Architecture`, `Scope`, `Pilot`, `SiteFooter` in that order.

- [ ] **Step 1: Write the failing tests** in `PlatformPage.test.tsx` (replace the existing test body):

  - `it("opens with one h1 and states what the reader gets")`: `h1` has text `Ce que vous recevez. Comment c'est construit.`; the nav link `Plateforme` has `aria-current="page"`.
  - `it("shows the proof and the fix as one flow, marked as an example")`: after `advance(6000)`, text `Injection SQL · api-users` and `services/users/repo.py` are present; `getAllByText("Exemple illustratif")` has length 2.
  - `it("lists the four building blocks without cards")`: `Agent Rust`, `Isolation gVisor`, `Orchestration Temporal`, `Zero-trust de bout en bout` present; `container.querySelectorAll(".surface, .chip")` has length 0.
  - `it("states the supported scope honestly")`: row `Pris en charge aujourd'hui` contains `Kubernetes`, `Docker`, `PostgreSQL`, `MySQL`, `MariaDB`; row `Prévu` contains `VM et Linux classiques`; `queryByText(/Hyperviseurs/)`, `queryByText(/GitLab/)`, `queryByText(/SOC 2/)`, `queryByText(/50 Mo/)` and `queryByText(/Design Partner/i)` are all null.
  - `it("ends on the pilot offer")`: inside `#pilote`, link `Démarrer un pilote` has href `/fr/candidature/pilot`.
  - `it("has an English version")`: render inside `LanguageProvider locale="en"`; `h1` matches `/What you get\.\s*How it's built\./`, and `Supported today` row label is present.

- [ ] **Step 2: Run** `npx vitest run src/components/platform` — Expected: FAIL (old headings and sections).

- [ ] **Step 3: Implement the section files.**

  - `PlatformHero`: `<section className="phero">` with label `La plateforme`, `SplitTitle` `h1` parts `[t("Ce que vous recevez."), { text: t("Comment c'est construit."), tone: "em" }]`, and a `lead` `Chaque faille arrive avec sa preuve et son correctif. Voici sur quoi le produit repose et ce qu'il couvre aujourd'hui.`
  - `ProofFix`: `<section className="sec proof">`; head with label `La preuve et le correctif` and two-tone `ScrollText` `Une faille, sa preuve,` / `son correctif déjà testé.`; two `<figure className="proof-step">` children, each with a number (`1`, `2`), a one-sentence caption, the visual, and `<figcaption className="src">Exemple illustratif</figcaption>`. Step 1 caption: `La requête, la réponse et ce qu'elle a permis d'obtenir sur le clone. Vous qualifiez la faille sur des faits.` Step 2 caption: `Le correctif est proposé, puis l'attaque est rejouée pour vérifier qu'elle échoue.` (Check the repos for a verified pull-request flow before adding any mention of one; if none is found, keep this wording.) End with a plain link `Voir comment nous protégeons votre production` to `/${locale}#securite`.
  - `Architecture`: `<section className="sec arch-sec">`; head label `Architecture`, two-tone title `Quatre briques,` / `une isolation stricte.`; an `<ol className="blocks">` of four `<li>` each with a number, `h3`, one sentence. Texts: Agent Rust → `Un agent en lecture seule chez vous, écrit en Rust.`; Isolation gVisor → `Chaque attaque tourne dans son propre noyau en espace utilisateur. Rien n'atteint l'hôte.`; Orchestration Temporal → `L'état de chaque analyse est sauvegardé en continu : après une panne, elle reprend là où elle s'est arrêtée.`; Zero-trust de bout en bout → `mTLS entre composants, politiques réseau Cilium, aucun accès permanent à la production.`
  - `Scope`: `<section className="sec">`; head label `Périmètre`, title `Ce qui est couvert` / `aujourd'hui.`; `<dl className="scope">` with two rows: `Pris en charge aujourd'hui` → `Kubernetes · Docker · PostgreSQL · MySQL · MariaDB`, note `Découverte de l'infrastructure et lecture seule du schéma des bases.`; `Prévu` → `VM et Linux classiques`.
  - `PlatformPage.tsx`: composition only, importing `./sections/*` and `Pilot`; keep `SmoothScroll`, `SiteNav page="platform"`, `SiteFooter`, `import "../home/home.css"`. Delete `FinalCta.tsx` and its import.
  - Add all new strings to `en.json` (faithful translations, e.g. `What you get.` / `How it's built.`, `Supported today`, `Planned`, `Illustrative example`).

- [ ] **Step 4: Run** `npx vitest run` — Expected: all pass, including the i18n guard.

- [ ] **Step 5: Commit** `git add -A src docs/superpowers && git commit -m "[UPDATE] Rebuild the platform page as a short technical page"`

### Task 2: Restyle with the home system and remove dead CSS

**Files:**

- Modify: `src/components/platform/platform.css`
- Delete: `src/components/site/final-cta.css` and its `@import` in `src/components/home/home.css`

**Interfaces:**

- Consumes: class names from Task 1 (`phero`, `proof`, `proof-step`, `arch-sec`, `blocks`, `scope`).
- Produces: no new interfaces.

- [ ] **Step 1: Measure first.** At 1440 px and 375 px, check (Playwright) that there is no horizontal scroll, `.surface`/`.chip` count is 0, and consecutive sections are separated by exactly `var(--sec-pad)` of padding (`64px` desktop, `48px` mobile). Expected before styling: FAIL on layout of the new classes.

- [ ] **Step 2: Style.** `.proof` is a two-column grid on desktop and one column below 980 px, with a number in `--accent` on `--fs-label`, a top rule (`1px solid var(--line)`) per step, and visuals without background or border. `.blocks` is a two-column list separated by `--line` rules, one column below 760 px. `.scope` rows use a rule between them, label left, value right, stacked below 760 px. `.phero` is centered like the home hero. Remove every rule that no longer has a matching class (`.feature*`, `.arch`, `.phases`, `.ic-box`, `.term`, `.chart`, and the `.surface`/`.chip` overrides local to this page). Keep `.replay`, `.diff` and their children.

- [ ] **Step 3: Delete `final-cta.css`**, remove its import, and confirm with `grep -rn "\.cta\b\|\.orb" src` that nothing else uses its selectors.

- [ ] **Step 4: Re-run the measurement** — Expected: no horizontal scroll at 1440/768/375, 0 `.surface`/`.chip`, section padding equals the tokens.

- [ ] **Step 5: Commit** `git commit -am "[UPDATE] Restyle the platform page with the home visual system"`

### Task 3: Verify and push

**Files:**

- Verify only.

- [ ] **Step 1: Visual check.** Full-page screenshots of `/fr/plateforme` and `/en/plateforme` at 1440 and 375 with reduced motion; read them and confirm: five sections in order, the two visuals stack on mobile, the English page has no French text, the final block matches the home closing.

- [ ] **Step 2: Run** `pre-commit run --all-files`, `npx tsc --noEmit`, `npx vitest run`, `npm run lint`, `npm run build` — Expected: all pass; lint keeps its 8 old warnings. Reset file modes if Synology flips them (`git status` must be clean).

- [ ] **Step 3: Push** `git push origin feat/landing-pro-polish`.
