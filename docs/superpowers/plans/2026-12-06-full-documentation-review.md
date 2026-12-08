# Full documentation review implementation plan

> **For agentic workers:** Use executing-plans inline. Parallel agents are limited to independent, read-only source investigations; one final review after integration.

**Goal:** Review every guide and API operation, provide French and English content, and identify unsupported product claims without changing product behavior.

**Architecture:** Preserve the approved Docusaurus theme and routes. Maintain imported pages in owner repositories and synchronized snapshots; use the existing local snapshot build until owner branches are published. Correct OpenAPI sources, never generated MDX by hand.

**Tech stack:** Docusaurus, Markdown/MDX, OpenAPI, existing Node/Vitest tooling.

**Spec:** User request: “repasse sur tous”, following the explicit requirement for all pages FR/EN, API documentation, and coverage of implemented features.

## Global constraints

- No push, merge, deployment, secret disclosure or infrastructure tests.
- Preserve existing changes and the approved visual design.
- Document existing behavior; distinguish implemented, partial, planned and externally unverified.
- Do not equate complete source review with live end-to-end certification.

## Review focus

- Remote imports must not overwrite reviewed owner corrections.
- Missing French files must not silently fall back to English.
- API auth, roles, routes, request/response shapes must match handlers.
- Commands must match repository scripts and deployment permissions.
- Aspirational security, telemetry and remediation claims must be qualified.

## Tasks

- [ ] Inventory every guide, translation and API operation; keep a coverage table with source evidence.
- [ ] Read-only investigations: API/contract; Brain/workers/Crew; Infra/Proto; Agent/Dashboard. Parent owns edits and reconciles findings.
- [ ] Correct every affected guide and FR equivalent, including owner sources where imported; record reviewed-without-change pages too.
- [ ] Compare all Gateway routes with OpenAPI; correct specification and add missing implemented operations with verified contracts.
- [ ] Generate localized API documentation from source specifications, with tests for route/translation coverage.
- [ ] Run full portal tests, typecheck, generation, FR/EN build, full local link checks and browser checks.
- [ ] Update graph; final independent review; report exact coverage and remaining source/deployment uncertainties.

## Execution record

- Existing feature branches and all uncommitted changes are preserved.
- No new paid-model or live-service requests; source investigations are read-only.
- Publication remains a separate decision even after this review.
