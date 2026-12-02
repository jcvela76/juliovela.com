# Fullscreen experience section

Date: 2026-12-01. Status: implemented and locally validated; unpublished draft awaiting user review.

## Scope

Give the existing Experience block a full-screen minimum height, excluding the sticky header, to separate it from Projects and Contact. Keep the nested working-method content, all approved copy, typography, colors, header, project identities and glass animation unchanged. Local draft only; no Make/public-site edits, publishing, deployment, dependencies, commit or push.

| Before | After | Why |
| --- | --- | --- |
| Experience height follows content alone | Minimum height of 100svh minus the current header | Keep Contact below the first Experience screen |
| Content stays at the top when extra space is available | Center the existing content vertically | Add balanced breathing room without extra decoration |
| Fixed fullscreen height could clip mobile copy | Minimum height with natural document growth | Preserve readable text on narrow/short screens |

The emil-design-eng review favors a CSS-only layout adjustment; no new motion, forced scroll snapping or hidden overflow. Anchor clearance and navigation remain unchanged.

## Validation plan

Run check:live, diff check and status after edits. Stop the owned local preview before check:final/check:all, then restore it for desktop/mobile visual review. Cover fullscreen minimum size, vertical centering, natural growth on short/narrow screens, no content clipping, anchor navigation, active indicator, cases and existing animation regressions. Physical Safari and screen-reader review remain pending.

## Validation and handoff

- `mise exec -- pnpm check:live`, `mise exec -- pnpm check:final`, and `mise exec -- pnpm check:all` passed: lint/typecheck/content checks, 72 unit/component tests, production builds and all 43 Chromium tests. No new dependencies.
- Added fullscreen/centering/natural-growth checks at 1920×1080, 320×568 and 844×390, and extended existing responsive navigation checks. Existing header, active indicator, case round trips, no-JavaScript, reduced-motion and glass entrance regressions pass.
- Visually checked 1440×900: the Experience block fills the area below the 68px header, with balanced vertical spacing and Contact outside the first screen. At 390×844 it grows naturally to approximately 993px; no content is clipped and Contact starts below the viewport. Reset temporary viewport overrides.
- `git diff --check` passed. Git remains on `codex/migration-docs-2026-08`, with earlier and current uncommitted changes preserved.
- Stopped the owned server before builds and restored `mise exec -- pnpm start:local` on loopback port 19100. No publication, deployment, Figma change, commit or push.
- Existing informational Browserslist/test-color notices remain. Physical-device Safari and screen-reader review remain pending.

Created this decision record. Updated `src/components/portfolio/profile.module.css` and `tests/browser/portfolio-profile.spec.ts`. No text or component markup was changed.

Suggested future commit subject: `style: give portfolio experience a fullscreen section`. No commit authorized or created.
