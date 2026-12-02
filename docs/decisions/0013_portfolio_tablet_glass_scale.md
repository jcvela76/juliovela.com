# Tablet glass scale and proximity

Date: 2026-12-01. Status: implemented and validated locally; not published.

## Scope and rationale

Refine decision 0012 only within the existing tablet breakpoint (768–1023px). Keep mobile, desktop, approved text, SVG geometry/materials and sequential animation unchanged. No dependencies, Make edits, publication or deployment.

| Before | After | Why |
| --- | --- | --- |
| Tablet artwork frame 400x320px | 480x384px, preserving aspect and centering | Increase the visible cube by 20% |
| 20px frame margin plus transparent SVG space separates cube from copy | -56px frame margin, overlapping only transparent space | Bring the visible cube closer without changing its viewBox or animation |

Apply emil-design-eng through static layout only. Retain natural growth on short screens and fullscreen minimum height. Verify visible layers stay below the project link, no clipping/overflow, and unchanged mobile/desktop dimensions.

## Validation plan

Run check:live, check:final, check:all, git diff --check and git status --short --branch. Stop the owned local preview for builds and restore it afterward. Visually check tablet and confirm mobile/desktop remain unchanged. Physical Safari remains a separate follow-up.

## Results and handoff

- Created this record; updated `src/components/portfolio/portfolio.module.css` and `tests/browser/portfolio-mobile-composition.spec.ts` only in this slice.
- Passed `mise exec -- pnpm check:live`, `mise exec -- pnpm check:final`, `mise exec -- pnpm check:all`, and `git diff --check`. Lint, typecheck, content validation, production builds, 72 unit/component tests and 53 Chromium tests passed.
- Composition tests confirm tablet visible layers remain safely below the link, closer than before, and within the frame at 768, 820 and 1023px. Mobile and desktop regression dimensions passed; existing animation and reduced-motion coverage passed.
- Visually checked 820x1180 tablet: larger centered cube with less separation. Confirmed 390x844 mobile and 1440x900 desktop retain their previous composition. No text or animation implementation changes.
- Preview stopped before builds and restored using `mise exec -- pnpm start:local` on loopback port 19100. Tablet screenshot saved outside the repository for review.
- Assumption: tablet means the existing 768–1023px layout, not a new device classification. Physical-device Safari review remains pending.
- Git status inspected: existing modified/untracked work remains on `codex/migration-docs-2026-08`, without commits or pushes. Nothing published or deployed.
- Suggested future commit: `style(portfolio): enlarge tablet glass and tighten spacing`.
