# Supported Stack Marquee Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the hero stack claim match implemented product support and slow its marquee smoothly on hover without stopping.

**Architecture:** Keep the existing CSS marquee and duplicated list. React obtains its CSS `Animation` through Web Animations API and eases `playbackRate` between `1` and `0.2`; reduced-motion disables the CSS animation entirely.

**Tech Stack:** React, TypeScript, CSS animations, Web Animations API, Vitest

**Spec:** `docs/superpowers/specs/2026-12-02-supported-stack-marquee-design.md`

## Global Constraints

- No dependency or layout change.
- Display only Kubernetes, Docker, PostgreSQL, MySQL, and MariaDB.
- Hover slowdown takes 500 ms and never reaches zero.
- Reduced-motion keeps the marquee static.

## Review Focus

- Pointer leave during an unfinished slowdown reverses smoothly from the current rate.
- Repeated pointer enter/leave cancels the previous animation frame.
- Unavailable Web Animations API leaves the normal CSS marquee running.
- Component unmount cancels the pending frame and removes listeners.
- English and French labels remain covered by the translation guard.

---

### Task 1: Correct and smooth the marquee

**Files:**

- Modify: `src/components/home/sections/Hero.tsx`
- Modify: `src/components/home/styles/hero.css`
- Modify: `src/components/home/hero.test.tsx`
- Modify: `src/i18n/en.json`

**Interfaces:**

- Consumes: the CSS animation on `.marquee-track`
- Produces: `useMarqueeSlowdown(section: RefObject<HTMLElement | null>): void`

- [ ] **Step 1: Write failing tests**

Add tests that assert:

- the hero label is `Périmètre pris en charge aujourd’hui`;
- the duplicated marquee contains exactly two of each approved technology and none of the removed technologies;
- after pointer enter, mocked `Animation.updatePlaybackRate` receives an intermediate rate and finishes at `0.2`;
- pointer leave returns the rate to `1`;
- reduced motion does not attach speed controls.

- [ ] **Step 2: Run the focused test**

Run: `npx vitest run src/components/home/hero.test.tsx`

Expected: FAIL because the old claim/list remains and hover pauses through CSS.

- [ ] **Step 3: Implement the content and slowdown**

In `Hero.tsx`, replace `TECHS`, update the translated label, and add `useMarqueeSlowdown`. Use `track.getAnimations()[0]`, `Animation.updatePlaybackRate`, one cancellable `requestAnimationFrame`, a 500 ms ease-out interpolation, targets `0.2` and `1`, and listener cleanup.

In `hero.css`, remove the hover pause rule and add a reduced-motion media query that disables `.marquee-track` animation.

In `en.json`, translate the new label as `Supported today` and remove the now-unused old label.

- [ ] **Step 4: Run focused and full verification**

Run:

```bash
npx vitest run src/components/home/hero.test.tsx
pre-commit run --show-diff-on-failure --color=always --all-files
npx tsc --noEmit
npx vitest run
npm run lint
npm run build
graphify update .
```

Expected: focused and full tests pass; lint retains at most the existing migration warnings.

- [ ] **Step 5: Verify in Chromium**

At 1440 px, measure `Animation.playbackRate` before hover, halfway through hover, after 500 ms, and after pointer leave. Expected sequence: `1`, between `0.2` and `1`, `0.2`, `1`; the track position keeps changing throughout.

- [ ] **Step 6: Commit and push**

```bash
git add docs/superpowers src/components/home/sections/Hero.tsx src/components/home/styles/hero.css src/components/home/hero.test.tsx src/i18n/en.json
git commit -m "[FIX] Show the supported stack and slow its marquee"
git push origin feat/landing-pro-polish
```
