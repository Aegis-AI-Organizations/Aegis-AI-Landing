# Pricing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the pricing page around the validated token model (daily testing, 1/3/5 tokens per target) and the free pilot, in the home page visual system.

**Architecture:** `pricingContent.ts` stays the single source for amounts and copy (FR/EN objects) and gains the token matrix and a pure `recommend(perTest)` helper. `Pricing.tsx` becomes a thin composition of section files under `src/components/pricing/sections/`, closing with the shared home `Pilot`. Styles move from `Pricing.module.css` to a global `pricing.css` scoped under `.lp`.

**Tech Stack:** React, TypeScript, CSS, Vitest

**Spec:** `docs/superpowers/specs/2026-12-03-pricing-page-design.md`

## Global Constraints

- Offers exactly as the validated slide: Pilote (free, 90 days, 3 places), Starter 99 € / 900 tokens / up to 30 tokens per test, Pro 249 € / 3 000 tokens / up to 100 tokens per test, Entreprise on quote.
- Token matrix mirrors `Aegis-AI-Brain/src/grpc_services/billing.py`: IP 1, API 3, web app 5. A month is 30 daily tests.
- Never display cost, margin, break-even or MSP margin.
- Prices shown as "planned at subscription opening"; top-up stays "à préciser".
- No cards, chips or CSS Modules on the rebuilt page; spacing from `--space-*`, `--sec-pad`.
- FR / EN; calculator inputs labelled and keyboard-usable; reduced motion respected.
- Prettier 3.1.0; commits `[TAG] Imperative sentence`.

## Review Focus

- Calculator with all inputs at 0 shows a prompt, not "Starter".
- Exactly 30 and exactly 100 tokens per test map to Starter and Pro (inclusive bounds).
- Non-numeric, negative or huge input is clamped (0 to 999) and never yields NaN.
- English page has no French left (plans, calculator, FAQ).
- `/fr/pricing` metadata no longer mentions "Scale / Business".

---

### Task 1: Content, calculator logic and page rebuild

**Files:**

- Modify: `src/components/pricing/pricingContent.ts`, `src/components/pricing/Pricing.tsx`, `src/components/pricing/Pricing.test.tsx`, `src/app/[lang]/pricing/page.tsx`
- Create: `src/components/pricing/sections/{PricingHero,Tokens,Calculator,Plans,PricingFaq}.tsx`, `src/components/pricing/pricing.css`
- Delete: `src/components/pricing/Pricing.module.css`

**Interfaces:**

- Produces: `TOKEN_COST = { ip: 1, api: 3, webapp: 5 }`, `DAYS_PER_MONTH = 30`, `tokensPerTest({ ip, api, webapp }): number`, `recommend(perTest: number): "starter" | "pro" | "entreprise" | null`, `plans` (ids `pilote`, `starter`, `pro`, `entreprise` with `price: number | null`, `tokens: number | null`, `perTest: number | null`).

- [ ] **Step 1: Failing tests** in `Pricing.test.tsx` (shared landing test env): `tokensPerTest({ip:10,api:5,webapp:1}) === 30`; `recommend(0) === null`, `recommend(30) === "starter"`, `recommend(31) === "pro"`, `recommend(100) === "pro"`, `recommend(101) === "entreprise"`; page shows `99 €`, `249 €`, `900`, `3 000` tokens, `Sur devis`, `Gratuit`, no `699` and no `Scale`; calculator defaults to 30 tokens / test, 900 / month, Starter; changing API to 30 gives Entreprise; inputs clamp `-5` to 0; `#pilote` link to `/fr/candidature/pilot`; English render shows `Per test` style labels without French; no `.surface`/`.chip` in `main`.
- [ ] **Step 2: Run** `npx vitest run src/components/pricing` — Expected: FAIL.
- [ ] **Step 3: Implement** content, helpers and sections; delete the CSS Module; update page metadata.
- [ ] **Step 4: Run** `npx vitest run` — Expected: PASS.
- [ ] **Step 5: Verify in Chromium** at 1440 / 768 / 375 (FR and EN): no horizontal scroll, calculator works, layout aligned on the `.head` grid.
- [ ] **Step 6: Full checks** `pre-commit run --all-files`, `npx tsc --noEmit`, `npm run lint`, `npm run build`; then commit `[UPDATE] Rebuild the pricing page around tokens and the pilot` and push `feat/landing-pro-polish`.
