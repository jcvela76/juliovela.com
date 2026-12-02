# Portfolio entrance and persistent navigation

Date: 2026-12-01. Status: implemented and locally validated; unpublished draft awaiting user review.

## Scope

Correct the approved glass entrance and keep the portfolio header visible during scroll, on desktop and mobile. “Barra del navegador” is interpreted as the site's logo/menu header, not browser chrome. Preserve geometry, pastel glass, timing, content, full-width pastel rule and original project identities. No changes to Make, the public home, dependencies, deployment or publication.

## Behavior

- Fresh load/reload at the top plays the existing bottom/middle/top entrance once per document.
- Loading a section or restored scroll position leaves the unseen entrance pending. First arrival at the top plays it; subsequent anchor navigation does not replay it. This supersedes the blanket no-anchor-entry rule in decision 0003 only when the entrance has never started.
- A scroll event with no meaningful displacement at the top does not cancel entry. Actual scrolling away still hands control to the reversible scroll sequence. Reduced-motion and browser back/forward cache restoration retain static/no-replay behavior.
- Use CSS sticky positioning for the existing header, with an opaque existing background. Keep its space in document flow and compensate anchor scrolling for its height. Do not copy the public site's separate logo-reveal or theme-switching effects.
- Preserve mobile menu keyboard/Escape behavior, section focus, skip link, case round trips and no-JavaScript access.

## Design-engineering review

| Before | After | Why |
| --- | --- | --- |
| An unseen entrance is marked finished on section loads | Keep it pending until the first arrival at the top | Show the approved sequence without replaying it on every navigation |
| Any scroll event cancels entry | Ignore events while still at the top | Avoid accidental cancellation by zero-displacement browser events |
| Header scrolls away | Sticky header and matching anchor clearance | Keep navigation available without obscuring destinations |

Apply emil-design-eng as complementary guidance: no extra decorative motion, unchanged approved sequential timing, reduced-motion support and responsive/keyboard verification.

## Validation plan

Run check:live, diff whitespace and status after edits. Stop the owned local server before final builds; run check:final and check:all, including reload/deep-link/first-return/no-replay, zero-displacement scroll, real scroll interruption, desktop/mobile sticky clearance and existing regressions. Restore the authorized local preview and visually inspect desktop/mobile. Physical Safari and assistive technology remain separate follow-ups.

## Validation outcome

- `mise exec -- pnpm check:live`: passed, including lint without warnings/errors, typecheck, 72 unit/component tests and content validation.
- `mise exec -- pnpm check:final`: passed, including the production build.
- `mise exec -- pnpm check:all`: passed, including repeated default checks/build and all 35 Chromium tests.
- `git diff --check`: passed. `git status --short --branch`: branch `codex/migration-docs-2026-08`, earlier uncommitted work preserved. No commit or push.
- New browser coverage: desktop/mobile fresh entry and reload, harmless zero-displacement scroll, section reload then first return/no replay, browser-restored scroll then manual return, and first entry after a case opened directly from Projects.
- Extended profile coverage checks the header at viewport top and clear destination headings at 1440, 800, 390 and 320px, including a no-JavaScript case. Existing sequential/reversible motion, interruption, reduced motion, case round trips, local Analytics and public-route smoke tests still pass.
- Visually checked 1440px desktop and 390px mobile in the in-app browser: persistent opaque header, full-width pastel rule, readable Experience destination, menu closure and the pending entrance on first return. Temporary viewport override was reset. Geometry/materials/text were not changed.
- React review confirmed passive scroll handling, effect cleanup and transient animation values outside React render state; no new dependency or per-frame component renders.
- The old owned preview was stopped before builds. The validated preview was restored with `mise exec -- pnpm start:local` on loopback port 19100. No public-site or Figma mutation.
- Existing informational Browserslist age/test color-environment notices remain; no packages were installed or updated. Physical-device Safari and screen-reader checks remain pending.

## File accounting and handoff

Created this decision record. Updated six existing draft files:

- `src/components/portfolio/glass-slabs.tsx`
- `src/components/portfolio/header.tsx`
- `src/components/portfolio/portfolio.module.css`
- `tests/browser/portfolio-preview.spec.ts`
- `tests/browser/portfolio-profile.spec.ts`
- `tests/browser/portfolio-projects.spec.ts`

Suggested future commit subject: `fix: defer portfolio entrance and keep navigation visible`. No commit authorized or created.
