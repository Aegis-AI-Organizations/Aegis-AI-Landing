# Landing pro polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restructure the Aegis landing (`/[lang]`) into 7 tighter sections with a centered prism hero, a scroll-revealed console, a transparency section and a merged pilot offer, without changing the art direction.

**Architecture:** All work stays in `src/components/landing/` (`LandingPage.tsx`, `landing.css`, `Chrome.tsx`, `landing.test.tsx`) plus `src/i18n/en.json`. Each section is a function component in `LandingPage.tsx`; motion uses the existing GSAP/ScrollTrigger/Lenis helpers in `motion.tsx`. Only section 3 (Story) stays pinned.

**Tech Stack:** Next.js 16 (read `node_modules/next/dist/docs/` before writing code), React 19, GSAP + ScrollTrigger, Lenis, Vitest + Testing Library, plain CSS scoped under `.lp`.

**Spec:** `docs/superpowers/specs/2026-12-01-landing-pro-design.md`

## Global Constraints

- Work on branch `feat/landing-pro-polish`; open a PR, never push to `main`.
- Commit messages: `[TAG] Imperative sentence` with TAG in ADD/FIX/UPDATE/FEAT/DOC/CHORE/TEST.
- Keep the art direction: dark `--bg`, single accent `--accent` (blue), Space Grotesk / Inter / JetBrains Mono. Green/orange/red only for states.
- No invented trust signal: no client logo, testimonial, usage number. Only claims already in the code, plus "Hébergé en France" and the trust boundary below.
- Trust boundary (confirmed): Rust agent runs at the customer, read-only. Clone, AI attacks, console and reports run on Aegis infrastructure in France.
- Every French string passed to `t()` needs an entry in `src/i18n/en.json`.
- Every scroll/auto animation needs a static fallback when `prefersReducedMotion()` is true or the viewport is `< 981px` (`window.matchMedia("(min-width: 981px)")`).
- Styles stay scoped under `.lp`. Do not touch Pricing, Blog, Platform (except keeping `FinalCta` exported for it), Candidature or the CMS.
- CI must stay green: `npm run lint`, `npm run build`, `npm run coverage`.
- Run a single test file with: `npx vitest run src/components/landing/landing.test.tsx`.
- Footer LinkedIn link: out of scope until a company page URL is provided (spec §7).

## Review Focus

- English visitors: any new French string missing from `en.json` silently shows French on `/en` → guarded by the i18n test in Task 1.
- `prefers-reduced-motion: reduce`: hero split, console tilt and console auto-rotation must not run; content must be fully visible → tests in Task 3 and Task 6.
- Narrow screens (< 981px): no scroll-linked hero split, console shown flat and full-size → tests in Task 3 and Task 6.
- Keyboard users on the console tabs: ArrowLeft/ArrowRight move selection and focus, and auto-rotation never moves focus or resumes after interaction → tests in Task 6.
- "Parler à l'équipe" must be a working `mailto:` with an encoded subject in both locales → test in Task 8.

---

### Task 1: Foundation (type/spacing tokens, trigger lookup in tests, i18n guard)

**Files:**

- Modify: `src/components/landing/landing.css` (`.lp` token block lines 10-44, typography lines 80-125, `.lp .sec` line 320)
- Modify: `src/components/landing/landing.test.tsx` (ScrollTrigger mock + every `triggers[n]` usage)
- Create: `src/i18n/landing-i18n.test.ts`

**Interfaces:**

- Produces (CSS): tokens `--fs-display`, `--fs-h1`, `--fs-h2`, `--fs-h3`, `--fs-lead`, `--fs-body`, `--fs-small`, `--fs-label`, `--space-1` … `--space-8`, `--sec-pad`; class `.lp .display` (hero title size). `.h1/.h2/.h3/.lead/.label/.small` read from the tokens.
- Produces (tests): helper `triggerFor(selector: string): TriggerConfig` in `landing.test.tsx`, which returns the recorded ScrollTrigger config whose `trigger` element matches `selector`. Later tasks look up triggers with it instead of an index.

- [ ] **Step 1: Write the i18n guard test** in `src/i18n/landing-i18n.test.ts`. Read every `src/components/landing/*.tsx` file except tests with `fs`. Extract every `t("…")` literal, including multi-line calls, with the regex `/\bt\(\s*"((?:[^"\\]|\\.)*)"\s*,?\s*\)/g`. Unescape each literal with `JSON.parse('"' + s + '"')` and assert that each one is a key of `en.json`. The failure message should list the missing keys.
- [ ] **Step 2: Run it.** `npx vitest run src/i18n/landing-i18n.test.ts`. Expected: PASS, or FAIL listing keys that are already missing. If keys are missing, add their English translations to `en.json` until it passes. These are fixes to existing bugs.
- [ ] **Step 3: Refactor the test helper.** Add `trigger?: Element` to `TriggerConfig`. Add `const triggerFor = (sel: string) => triggers.find((c) => c.trigger instanceof Element && c.trigger.matches(sel))!`. Replace `triggers[0]` with `triggerFor(".story")`, `triggers[1]` with `triggerFor(".tour")` and `triggers[2]` with `triggerFor(".steps")`. Run the landing tests. Expected: PASS, with no behaviour change.
- [ ] **Step 4: Add the tokens.** The scale is the builder's call, with these anchors: `--fs-display: clamp(44px, 6.4vw, 88px)`, `--fs-h1: clamp(36px, 3.8vw, 52px)` (current), `--fs-h2: clamp(30px, 3.4vw, 48px)`, `--fs-lead: clamp(17px, 1.3vw, 19px)`, and one `--sec-pad` used by every non-pinned section. Add `.lp .display { font-size: var(--fs-display); line-height: 1.02; letter-spacing: -0.04em; }`. Remove any remaining Orbitron or cyan values from the landing CSS.
- [ ] **Step 5: Verify.** Run `npm run lint && npx vitest run src/components/landing src/i18n`. Expected: PASS.
- [ ] **Step 6: Commit.** `git commit -m "[UPDATE] Add landing type scale tokens and i18n guard"`

### Task 2: Problem section (replaces Context)

**Files:**

- Modify: `src/components/landing/LandingPage.tsx` (`Context`, ~lines 194-254), `landing.css` (`.stats`, `.stat`, `.mani` rules)
- Modify: `src/components/landing/landing.test.tsx`, `src/i18n/en.json`

**Interfaces:**

- Produces: `function Problem()` rendered in place of `<Context />`.

- [ ] **Step 1: Write the failing test** `it("states the problem in one sentence with sourced figures")`. Assert that:
  - the text `Un audit photographie votre infrastructure un jour par an.` is present;
  - so is `Les 364 autres, vous avancez sans filet.`;
  - `container.querySelectorAll(".facts .fact")` has length 3;
  - the sources `IBM Cost of a Data Breach, 2023` (×2) and `Verizon DBIR, 2024` appear;
  - `container.querySelector(".stat")` is `null`.
- [ ] **Step 2: Run it.** Expected: FAIL (`.facts` not found).
- [ ] **Step 3: Implement `Problem()`.** Use a centered `ScrollText` (`as="p"`, class `manifesto`, font size `var(--fs-h1)`) with the parts `t("Un audit photographie votre infrastructure un jour par an.")` and `{ text: t("Les 364 autres, vous avancez sans filet."), tone: "em" }`. Below it, add `<div className="facts">` with 3 `.fact` items. Each item shows the number (`CountUp`, values 277 / 4.45 / 68 as today), the unit, a single readable line in `--fs-body` / `--fg-2`, and its `.src`. Fact lines:

  - « jours en moyenne avant de détecter une intrusion. »
  - « de coût moyen pour une brèche. »
  - « des violations viennent d'une simple erreur. »

  There are no cards, no `trackSpot` and no "Pourquoi maintenant" block. Delete the `Context` component and its dead CSS. Add the EN strings.

- [ ] **Step 4: Update the old pointer test.** In `"keeps the prism under attack and reacts to the pointer and scroll"`, remove the `.stat` / `--x` assertions. The magnetic CTA and `.hdr.scrolled` assertions stay. Run all landing tests and the i18n guard. Expected: PASS.
- [ ] **Step 5: Commit.** `git commit -m "[UPDATE] Turn the context section into a single problem statement"`

### Task 3: Centered hero with prism showcase

**Files:**

- Modify: `src/components/landing/LandingPage.tsx` (`Hero`, ~lines 41-192), `landing.css` (`.hero*`, `.anno*`, `.hero-kpis`, `.marquee`)
- Modify: `src/components/landing/landing.test.tsx`, `src/i18n/en.json`

**Interfaces:**

- Consumes: `PrismScene({ ref, attackEvery, states, lift })`, `triggerFor` (Task 1), `.display` (Task 1).
- Produces: hero root `<section className="hero">` containing `.hero-copy` (centered) and `.hero-stage`. The hero registers one ScrollTrigger with `trigger` = the hero section, but only on wide screens without reduced motion.

- [ ] **Step 1: Write the failing tests.**
  - `it("presents a centered hero with one primary action")`:
    - the h1 matches `/Attaquez le clone\.\s*Jamais la production\./`;
    - the text `Des agents IA testent en continu une copie isolée de votre infrastructure, et vous livrent la correction.` is present;
    - within `.hero`, exactly one link matches `/Démarrer un pilote/` and has href `/fr/candidature/pilot`;
    - a link named `Voir la console` has href `/fr#console`;
    - `.hero .anno` and `.hero-kpis` are both `null`.
  - Replace `"animates the hero prism through search, finding and fix"` with tile-state assertions:
    - after `advance(3300)`, `.hero .plate.clone .tile.crit` exists;
    - after `advance(2500)` more, `.hero .plate.clone .tile.fixed` exists.
  - `it("starts splitting the prism as the hero scrolls away")`: call `act(() => triggerFor(".hero").onUpdate?.({ progress: 1 }))`, then assert that `.hero .scene` has the style property `--lift` equal to `"240px"`.
  - `it("keeps the hero still on small screens and with reduced motion")`: set `window.matchMedia` so that `(min-width: 981px)` is false, render, and assert that `triggers.find((c) => c.trigger?.matches(".hero"))` is `undefined`. Repeat with min-width true and `(prefers-reduced-motion: reduce)` true.
- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Implement.**
  - Center the copy: badge, then `SplitTitle as="h1" className="h1 display" lines`, with the second part `{ text: t("Jamais la production."), tone: "em" }` rendered in the muted tone.
  - Add the new lead, then `PilotButton` and a `btn ghost` link `Voir la console` to `/${locale}#console`.
  - Put `PrismScene` in `.hero-stage` below the copy, larger and centered, with a radial accent halo (CSS pseudo-element).
  - Keep the existing 3-phase timer, which now only drives `states`. Delete the annotations, the attack counter and the KPIs.
  - Add a `useEffect`: if wide and motion is allowed, `ScrollTrigger.create({ trigger: heroEl, start: "top top", end: "bottom top", scrub: true, onUpdate: s => scene.style.setProperty("--lift", \`${150 + s.progress \* 90}px\`) })`, and kill it on cleanup.
  - Keep the tools marquee below, with smaller and fainter text.
  - Add the EN strings for the new lead.
- [ ] **Step 4: Update `"keeps the prism under attack…"`.** It takes `getAllByRole("link", { name: /Démarrer un pilote/ })[1]`. Point it at the hero CTA via `within(container.querySelector(".hero")!)`. Run all landing tests and the i18n guard. Expected: PASS.
- [ ] **Step 5: Commit.** `git commit -m "[UPDATE] Center the hero around the prism"`

### Task 4: Story in three steps

**Files:**

- Modify: `src/components/landing/LandingPage.tsx` (`Story`, ~lines 256-390), `landing.test.tsx`, `src/i18n/en.json`

**Interfaces:**

- Consumes: `triggerFor(".story")`.
- Produces: `Story` with 3 `.cap` elements and 3 progress bars, still pinned (`start: "top top", end: "bottom bottom"`). The section height in CSS shrinks in proportion (4 → 3 steps).

- [ ] **Step 1: Rewrite the story test.**
  - Progress `0.4`: `.cap.on` contains `Des agents IA l'attaquent, jour et nuit.`
  - Progress `0.75`: `.cap.on` contains `Vous recevez la faille et sa correction, déjà testée.`, `.callout.on` exists, and `.tile.crit` exists in `.story`.
  - Progress `0.95`: `.prcard.on` exists, `.story .tile.fixed` exists, and `.callout.on` is `null`.
- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Implement.**
  - Use 3 caps. Caps 1 and 2 are unchanged.
  - Cap 3:
    - k `03 · La correction`
    - title `Vous recevez la faille et sa correction, déjà testée.`
    - text `Seulement les failles réellement exploitables, preuve à l'appui. Aegis vérifie la correction sur la copie avant que vous ne l'appliquiez.`
    - chip `.sev.ok` `Aucun impact sur la prod`
  - Compute `step = Math.min(2, Math.floor(p * 3))` and the bars with `p * 3 - i`.
  - In step 2, compute `sub = p * 3 - 2`. If `sub < 0.5`, the state is `crit` with `.callout.on`; otherwise it is `fixed` with `.prcard.on`. Keep this in state as `fix: boolean`.
  - Attacks run while `step === 1 || (step === 2 && !fix)`.
  - Delete the obsolete "Les failles" cap and its EN entries, and add the new ones.
- [ ] **Step 4: Run all landing tests and the i18n guard.** Expected: PASS.
- [ ] **Step 5: Commit.** `git commit -m "[UPDATE] Tell the story in three steps"`

### Task 5: Shared link helpers (API docs, contact)

**Files:**

- Modify: `src/components/landing/Chrome.tsx:15-20`
- Modify: `src/components/landing/landing.test.tsx`

**Interfaces:**

- Produces:

  - `export function apiDocsUrl(locale: string): string`, which returns `https://aegis-ai-organizations.github.io/Aegis-AI-Documentation${locale === "fr" ? "/fr" : ""}/docs/Swagger-API/aegis-ai-gateway-api/`.
  - `export const CONTACT_EMAIL = "contact@aegis-ai.fr"`.
  - `export function contactHref(subject: string): string`, which returns `` `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}` ``.

- [ ] **Step 1: Write the failing tests.**
  - `apiDocsUrl("fr")` ends with `/Aegis-AI-Documentation/fr/docs/Swagger-API/aegis-ai-gateway-api/`.
  - `apiDocsUrl("en")` has no `/fr`.
  - `contactHref("Pilote Aegis AI")` is `"mailto:contact@aegis-ai.fr?subject=Pilote%20Aegis%20AI"`.
- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Implement** the three exports.
- [ ] **Step 4: Run them.** Expected: PASS.
- [ ] **Step 5: Commit.** `git commit -m "[ADD] Add API docs and contact link helpers"`

### Task 6: Console reveal with pill tabs

**Files:**

- Modify: `src/components/landing/LandingPage.tsx` (`Tour`, ~lines 392-554), `landing.css` (`.tour*` rules), `landing.test.tsx`, `src/i18n/en.json`

**Interfaces:**

- Consumes: `ConsoleDemo({ view, onNavigate })`, `CONSOLE_VIEWS`, `useInView` (from `motion.tsx`).
- Produces: `<section className="tour" id="console">`, which is no longer pinned. It contains a centered head, `.tour-dash` (the console), a `role="tablist"` named `Vues de la console` with 5 `role="tab"` pills, and a `.tour-caption` that shows the active view's description.

- [ ] **Step 1: Replace the tour test with these tests.**
  - `it("switches the console view from the pills and shows its caption")`:
    - click the tab `Les failles trouvées`;
    - it has `aria-selected="true"` and `tabindex="0"`, and the other tabs have `tabindex="-1"`;
    - the heading `Failles trouvées` is present;
    - `.tour-caption` has the text `La preuve, puis la correction prête à appliquer.`;
    - `lenisScroll` was not called.
  - `it("rotates views on its own until the visitor interacts")`:
    - `advance(6100)`: the `Votre infrastructure` tab is selected;
    - click `Le rapport`, then `advance(13000)`: `Le rapport` is still selected.
  - `it("moves between pills with the arrow keys")`:
    - focus the `Vue d'ensemble` tab and press `ArrowRight`: `Votre infrastructure` is selected and has `document.activeElement`;
    - press `ArrowLeft` twice: `Le rapport` is selected (the selection wraps around);
    - auto-rotation is then stopped (`advance(7000)` changes nothing).
  - `it("does not rotate or tilt the console with reduced motion")`:
    - with matchMedia `(prefers-reduced-motion: reduce)` true, `advance(13000)` leaves `Vue d'ensemble` selected;
    - `gsap.fromTo` was not called with `.tour-dash`.
- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Implement.**
  - Center the head: label `La console Aegis` and `ScrollText` with « Tout ce qui se passe. / Dans une seule console. ».
  - Under it, put the console wrapped in `.tour-stage` with an accent halo.
  - Below the console, add the pill tablist (titles only), then `.tour-caption` with the active step's `text`.
  - Use a roving `tabIndex`. ArrowLeft and ArrowRight wrap around and move the focus.
  - Add a `interacted` ref, set to true on click, keyboard or `ConsoleDemo.onNavigate`.
  - Run auto-rotation with `setInterval(…, 6000)` once `useInView(section)` is true, unless `interacted` is set or reduced motion is on. It changes `view` only, never the focus.
  - Reveal on wide screens without reduced motion: `gsap.fromTo(dash, { rotateX: 24, scale: 0.86, y: 60 }, { rotateX: 0, scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "center center", scrub: 0.6 } })`.
  - Remove the pinned progress trigger, `select`'s `scrollTo` and the side list. Delete their CSS.
  - The tablist label changes from `Étapes de la console` to `Vues de la console`. Add its EN entry.
- [ ] **Step 4: Run all landing tests and the i18n guard.** Expected: PASS.
- [ ] **Step 5: Commit.** `git commit -m "[UPDATE] Reveal the console with pill tabs"`

### Task 7: Transparency section (replaces Guarantees)

**Files:**

- Modify: `src/components/landing/LandingPage.tsx` (`Guarantees`, ~lines 556-632), `landing.css` (`.guarantees`, `.more` rules), `landing.test.tsx`, `src/i18n/en.json`

**Interfaces:**

- Consumes: `docsUrl`, `apiDocsUrl` (Task 5).
- Produces: `function Transparency()` rendering `<section className="sec" id="securite">` (the anchor id is kept).

- [ ] **Step 1: Write the failing test** `it("opens the hood instead of showing logos")`. Assert that:
  - the heading text includes `Offensif sur la copie.` and `Transparent sur tout le reste.`;
  - the text `Pas encore de logos à vous montrer. Alors on vous montre exactement comment ça marche.` is present;
  - the zone labels `Chez vous` and `Chez Aegis · France` are present;
  - the column headings `Ce qu'Aegis reçoit` and `Ce qui ne quitte jamais votre infrastructure` are present;
  - `Hébergé en France` is present;
  - the link `Lire l'architecture` has href `docsUrl("fr")`, the link `API publique` has href `apiDocsUrl("fr")`, and `Découvrir la plateforme` has href `/fr/plateforme`;
  - `queryByText(/Ce qui sort de chez vous/)` is `null`.
- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Implement `Transparency()`** with the exact copy below. Delete `Guarantees` and its dead CSS, and add the EN strings.
  - Head: `ScrollText` with « Offensif sur la copie. » and the em part « Transparent sur tout le reste. ». Side text: « Pas encore de logos à vous montrer. Alors on vous montre exactement comment ça marche. »
  - Diagram (`.flow`, horizontal on wide screens, stacked below 981px), with two zones:
    - zone **« Chez vous »**: node « Votre production » / « Aucun trafic d'attaque », then the edge « Lecture seule · métadonnées », then node « Agent Aegis » / « Rust · périmètre verrouillé »;
    - zone **« Chez Aegis · France »**: node « Clone isolé » / « Sandbox gVisor · détruit après chaque session », node « Agents IA » / « Attaquent uniquement le clone », node « Console » / « Preuves et corrections, produites sur le clone ».
  - Columns:
    - « Ce qu'Aegis reçoit »: « Le nom et la version de vos services », « Les connexions entre eux ».
    - « Ce qui ne quitte jamais votre infrastructure »: « Le contenu de vos bases de données », « Vos secrets et identifiants », « Le trafic de vos utilisateurs ».
  - Chips: « Arrêt d'urgence en un clic », « Zero-trust de bout en bout », « Conforme RGPD », « Hébergé en France ».
  - Links: « Lire l'architecture ↗ » (new tab, `rel="noreferrer"`), « API publique ↗ » (new tab), « Découvrir la plateforme » (`Link`).
- [ ] **Step 4: Run all landing tests and the i18n guard.** Expected: PASS.
- [ ] **Step 5: Commit.** `git commit -m "[ADD] Replace guarantees with a transparency section"`

### Task 8: Pilot offer merged with the final CTA

**Files:**

- Modify: `src/components/landing/LandingPage.tsx` (`Pilot` ~lines 634-750, default export ~lines 829-847), `landing.css` (`.steps`, `.cta` rules), `landing.test.tsx`, `src/i18n/en.json`

**Interfaces:**

- Consumes: `contactHref` (Task 5), `PilotButton`, `triggerFor(".steps")`.
- Produces: `Pilot` as a single `.surface.offer` block with an id of `pilote`. `FinalCta` stays exported and unchanged for `PlatformPage.tsx`, but is no longer rendered by `LandingPage`.

- [ ] **Step 1: Write the failing test** `it("ends on one pilot offer with a way to reach the team")`. Assert that:

  - the label `Programme pilote · 3 places` is present;
  - the text `90 jours gratuits sur votre infrastructure. Sans engagement, sans carte bancaire. Les rapports restent à vous.` is present;
  - inside `#pilote`, the link `Démarrer un pilote` has href `/fr/candidature/pilot`;
  - the link `Parler à l'équipe` has href `mailto:contact@aegis-ai.fr?subject=Pilote%20Aegis%20AI`;
  - `queryByText("Les attaquants n'attendent pas votre prochain audit.")` is `null`;
  - after `triggerFor(".steps").onUpdate({ progress: 1 })`, `.step.on` has length 4.

  Add an EN variant: in the English render, `Talk to the team` has href `contactHref("Aegis AI pilot")`.

- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Implement.**
  - The block has the accent halo, the label, `ScrollText` with « Vos premières failles, » and the em part « le jour même. », the text above, then the `PilotButton` and a `btn ghost` `<a href={contactHref(t("Pilote Aegis AI"))}>` labelled « Parler à l'équipe ».
  - The 4-step timeline goes below, with the existing items and rail logic.
  - Remove `<FinalCta />` from `LandingPage`. Add the EN entries: `"Pilote Aegis AI": "Aegis AI pilot"` and `"Parler à l'équipe": "Talk to the team"` (if not already present).
  - In `"toggles the mobile menu and drives the pilot timeline"`, remove the timeline assertions (now covered by this task's test) and rename it `"toggles the mobile menu"`.
- [ ] **Step 4: Run all landing tests and the i18n guard.** Expected: PASS.
- [ ] **Step 5: Commit.** `git commit -m "[UPDATE] Merge the pilot and final call to action"`

### Task 9: FAQ correction

**Files:**

- Modify: `src/components/landing/LandingPage.tsx` (`Faq` items ~line 745), `landing.test.tsx`, `src/i18n/en.json`

- [ ] **Step 1: Write the failing test** `it("does not claim customers it does not have")`. Assert that:
  - the text `Aegis est en bêta privée. Nous ouvrons trois places de pilote gratuit, pendant 90 jours, pour façonner le produit avec les premières équipes.` is in the document (the answer is in the DOM even when collapsed);
  - `queryByText(/Trois entreprises l’utilisent/)` is `null`.
- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Replace the answer.** Replace the EN entry too: delete the old key and add the new one, translated faithfully.
- [ ] **Step 4: Run all landing tests and the i18n guard.** Expected: PASS.
- [ ] **Step 5: Commit.** `git commit -m "[FIX] Stop claiming pilot customers in the FAQ"`

### Task 10: Rhythm, mobile and visual verification

**Files:**

- Modify: `src/components/landing/landing.css`
- Create (outside the repo, not committed): `/tmp/aegis-shots/compare.mjs`

- [ ] **Step 1: Unify the layout.** All non-pinned sections use `.sec` with `var(--sec-pad)` and `.wrap`. Headings use only `.display/.h1/.h2/.h3`. Remove any dead selectors left over: `.stat`, `.mani`, `.anno`, `.hero-kpis`, `.tour-list`, `.tour-grid`, `.guarantees`, `.more`. Keep `.cta` and `.orb`: `FinalCta` still uses them on the Platform page. Check with `grep` that each removed class no longer appears in any `.tsx` file.
- [ ] **Step 2: Mobile check.** Below 981px:
  - the hero stacks with the prism scaled to fit;
  - the story is unpinned and stacked (existing behaviour);
  - the console shows flat at full width and the pills scroll horizontally;
  - the transparency diagram stacks vertically;
  - the timeline stacks.
- [ ] **Step 3: Run the full CI suite.** `npm run lint && npm run build && npm run coverage`. Expected: all PASS.
- [ ] **Step 4: Take screenshots.** Using Playwright against `npm run dev`, capture `/fr` and `/en` at 1440×900 and 375×812, every viewport-height step, once normally and once with `reducedMotion: "reduce"`. Check visually that no section is empty, no text overlaps, there is no horizontal scroll at 375px, and reduced motion shows every section's content.
- [ ] **Step 5: Commit, push and open the PR.** Commit with `git commit -m "[UPDATE] Unify landing rhythm and mobile layout"`, run `git push -u origin feat/landing-pro-polish`, then open a PR to `main`. The PR asks Enzo to review the new French copy, listed in the PR description: the hero lead, the problem facts, the "Corriger" step, the transparency copy and the FAQ answer.
