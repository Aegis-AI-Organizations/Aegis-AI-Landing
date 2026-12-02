# Closing Spacing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the homepage closing CTA and footer a balanced, token-based vertical rhythm.

**Architecture:** Keep the existing components and spacing scale. Change only the pilot and footer spacing rules, then verify their computed geometry in a real browser at desktop and mobile widths.

**Tech Stack:** CSS, Next.js 16, React, Playwright verification, Vitest

**Spec:** `docs/superpowers/specs/2026-12-02-closing-spacing-design.md`

## Global Constraints

- Do not change content, components, typography, animation, or horizontal layout.
- Use only the existing `--space-*` tokens.
- Desktop boundaries must both total 184 px; mobile boundaries must both total 128 px.
- The shared footer must remain visually valid on the homepage, platform, pricing, blog, and application pages.

## Review Focus

- At 1440 px, FAQ → CTA and CTA → footer content boundaries both measure 184 px.
- At 375 px, those same boundaries both measure 128 px.
- At 768 px, the tablet breakpoints also produce two 128 px boundaries.
- The CTA button remains centered and does not change size.
- Wrapped mobile conditions remain readable without overlap.
- Shared-footer pages retain a clear separation between their final content and footer.

---

### Task 1: Balance the closing rhythm

**Files:**

- Modify: `src/components/home/styles/pilot.css`
- Modify: `src/components/site/footer.css`
- Verify: `/private/var/folders/n_/s1s5rqc927s837p4x6n0_g340000gn/T/opencode/measure-spacing.mjs`

**Interfaces:**

- Consumes: `--space-4` through `--space-11` from `src/components/home/styles/base.css`
- Produces: balanced computed spacing at 1440 px and 375 px

- [ ] **Step 1: Record the failing geometry**

Run the browser measurement script at 1440 × 900 and 375 × 812. Assert the current values differ from the spec: pilot padding is 160/120 px and footer top padding is 80/80 px.

- [ ] **Step 2: Update the desktop spacing**

In `pilot.css`, set pilot block padding to `var(--space-11)` and internal gaps to 24 / 24 / 48 / 32 / 16 px using existing tokens. In `footer.css`, set top padding to `var(--space-8)`.

- [ ] **Step 3: Update the mobile spacing**

At `max-width: 980px`, set pilot block padding to `var(--space-9)`. At `max-width: 760px`, set footer top padding to `var(--space-7)`.

- [ ] **Step 4: Verify computed geometry and responsive layout**

Run the measurement script at 1440 px, 768 px, and 375 px, then capture the homepage at 1440 px and 375 px. Expected: pilot padding 120/80/80 px, footer top padding 64/48/48 px, boundary totals 184/128/128 px, centered CTA, and readable wrapped conditions.

Check `/fr/plateforme`, `/fr/pricing`, `/fr/blog`, and `/fr/candidature/pilot` at both widths for shared-footer regressions.

- [ ] **Step 5: Run repository checks**

Run:

```bash
pre-commit run --show-diff-on-failure --color=always --all-files
npx tsc --noEmit
npx vitest run
npm run lint
npm run build
graphify update .
```

Expected: all checks pass; lint may retain the existing migration warnings.

- [ ] **Step 6: Commit and push**

```bash
git add docs/superpowers src/components/home/styles/pilot.css src/components/site/footer.css
git commit -m "[FIX] Balance the closing page spacing"
git push origin feat/landing-pro-polish
```
