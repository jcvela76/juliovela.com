# Mobile hero glass composition

Date: 2026-12-01. Status: implemented and locally validated; unpublished draft awaiting user review.

## Scope

Only below the existing 768px breakpoint, bring the glass artwork closer to the hero copy and give it slightly more presence. Preserve fullscreen minimum height, approved text, links, slab geometry, angle, glass colors and sequential entrance/scroll animation. Desktop, tablet and case pages remain unchanged. No dependencies, publishing, deployment, Make edits, commit or push.

| Before | After | Why |
| --- | --- | --- |
| Auto top margin pushes mobile artwork to the bottom of the hero | Fixed 16px gap after the Projects link row | Keep the artwork visually connected to the copy |
| Mobile SVG frame is 160x116px | Frame is 220x160px, with the same viewBox and aspect preservation | Modestly increase visible slab size without changing the approved object |

Following emil-design-eng, use a mobile-only CSS override, without new motion or JavaScript. Retain normal document growth on short screens instead of clipping content to a fixed viewport height.

## Validation plan

Run check:live, check:final, check:all, git diff --check and git status --short --branch. Stop the owned preview before builds, restore it for visual review. Check mobile spacing, no overlap/overflow and fullscreen minimum; verify tablet/desktop dimensions are unchanged and existing motion, reduced-motion and case-navigation regressions pass.

## Validation and handoff

- Passed `mise exec -- pnpm check:live`, `mise exec -- pnpm check:final`, `mise exec -- pnpm check:all` and `git diff --check`: lint without warnings/errors, typecheck, content validation, 72 unit/component tests, production builds and 50 Chromium tests.
- New composition checks cover 320x568, 390x844 and 767x900; existing non-mobile frame dimensions are asserted at 768px and 1440px. Existing entrance/reload/scroll sequencing, reduced-motion, no-JavaScript and all case round-trip tests pass.
- Visually reviewed the assembled artwork at 390x844: the 220x160px SVG frame starts at approximately y=519, 16px after the link row; hero height remains 776px below the 68px header. No horizontal overflow. Reviewed desktop at 1440x900; its composition remains unchanged. At 320x568 the document grows naturally (hero approximately 675px) without squeezing or clipping the copy; artwork remains below the initial fold on that short screen.
- The only application file updated is `src/components/portfolio/portfolio.module.css`, adding a mobile-only override. Created `tests/browser/portfolio-mobile-composition.spec.ts` and this decision record. No component markup, case files or motion logic changed.
- Stopped the owned preview before builds and restored `mise exec -- pnpm start:local` on loopback port 19100. Reset temporary browser viewport overrides.
- Assumption: mobile uses the existing below-768px breakpoint; tablet and desktop retain their previous styling. Physical Safari review remains pending. Existing informational Browserslist and test-color notices remain unchanged.
- Git remains on `codex/migration-docs-2026-08` with earlier and current uncommitted changes preserved. No publication, deployment, commit or push.

Suggested future commit subject: `style: bring mobile hero glass closer to copy`. No commit created.
