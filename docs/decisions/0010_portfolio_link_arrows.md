# Portfolio link arrows without underlines

Date: 2026-12-01. Status: implemented and locally validated; unpublished draft awaiting user review.

## Scope

Remove only the separate underline beneath the hero and contact arrows. Preserve label underlines, skip-ink, color, thickness, offset, hover/focus states, spacing, destinations and accessible names. Project-card SVG arrows already have no underline and remain unchanged. No publication, deployment, Make edits, dependencies or commits.

| Before | After | Why |
| --- | --- | --- |
| The anchor decorates both the label and its separate arrow | Apply the same decoration only to a label span | Remove the isolated dash while preserving link recognition |

Following emil-design-eng, this is a static typographic correction, not a new interaction or animation. React review retains native anchors and aria-hidden decorative arrows, without new state or effects.

## Validation plan

Run check:live, check:final, check:all, git diff --check and git status --short --branch. Stop the owned preview before builds and restore it for the requested desktop/mobile review. Add regression assertions for label-only decoration, original spacing and focus. Physical-device Safari remains outside this local browser check.

## Validation and handoff

- Passed `mise exec -- pnpm check:live`, `mise exec -- pnpm check:final`, `mise exec -- pnpm check:all`, and `git diff --check`: lint without warnings/errors, typecheck, content validation, 72 unit/component tests, production builds and 45 Chromium tests.
- Initial sandboxed browser validation could not bind the local port (EPERM). Repeated the full final suite with the required local-process permission; all checks passed.
- Visually checked hero and email links at 1440x900 and 390x844. Both arrows have no underline; text underlines remain. Browser assertions preserve offset, skip-ink, spacing, hero hover color, keyboard focus, destinations and project-title decoration. No horizontal overflow in the tested widths.
- Stopped the owned preview before builds, then restored `mise exec -- pnpm start:local` on loopback port 19100. Reset temporary browser viewport override.
- Updated `hero.tsx`, `footer.tsx`, `portfolio.module.css` and `profile.module.css` in `src/components/portfolio`. Created `tests/browser/portfolio-link-arrows.spec.ts` and this decision record.
- Git remains on `codex/migration-docs-2026-08` with earlier and current uncommitted changes preserved. No publication, deployment, commit or push. Physical-device Safari remains pending; informational Browserslist and test-color notices remain unchanged.
- Assumption: the approved change concerns the two text-glyph arrows identified in the preceding review; project SVG arrows are already undecorated and untouched.

Suggested future commit subject: `style: remove underlines from portfolio link arrows`. No commit created.
