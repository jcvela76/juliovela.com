# Balanced mobile and tablet hero

Date: 2026-12-01. Status: implemented and validated locally; not published.

## Scope

Supersedes the mobile-only positioning in decision 0011. Center the glass artwork horizontally and distribute the copy/artwork group vertically on mobile and tablet, using the existing stacked layout below 1024px. Keep text left-aligned, fullscreen minimum height, approved typography/copy, glass materials, angle and sequential animation. Desktop at 1024px and above, project cards and case pages are outside the change. No publishing, deployment, dependencies or Make edits.

| Before | After | Why |
| --- | --- | --- |
| Artwork sits toward the right, particularly small on tablet | Center it beneath the copy; frames up to 320x240px mobile and 400x320px tablet | Give the approved object a meaningful role in the composition |
| Copy begins high while unused space accumulates below | Vertically center the complete copy/link/artwork group with safe padding | Lower the text and distribute whitespace more evenly |
| Short screens cannot accommodate every element in one viewport | Preserve minimum height and natural document growth | Avoid clipping, overlap or shrinking readable text |

The emil-design-eng guidance is applied through layout and hierarchy only; no new animation, JS or dependencies. Assumption: tablet follows the existing stacked breakpoint, 768–1023px; wider layouts retain the desktop composition.

## Validation plan

Run check:live, check:final, check:all, git diff --check and git status --short --branch. Stop the owned preview before builds; restore it for mobile/tablet/desktop visual checks. Extend composition tests to assert centering, balanced spacing, no overflow, natural growth and the unchanged desktop frame. Retain all existing animation, reduced-motion, keyboard and case-navigation tests.

## Results and handoff

- Created this decision record; updated `src/components/portfolio/portfolio.module.css` and `tests/browser/portfolio-mobile-composition.spec.ts`.
- Passed `mise exec -- pnpm check:live`, `mise exec -- pnpm check:final`, and `mise exec -- pnpm check:all`: lint, typecheck, content validation, production build, 72 unit/component tests and 53 Chromium tests.
- Passed `git diff --check`; inspected `git status --short --branch`. Existing modified and untracked portfolio work remains uncommitted on `codex/migration-docs-2026-08`.
- Stopped the owned local preview before final builds and restored it with `mise exec -- pnpm start:local` at loopback port 19100 afterward.
- Visually checked the assembled glass artwork at 390x844 and 820x1180: centered artwork, lower copy, balanced composition and no clipping. Checked 1440x900 desktop: original two-column composition preserved. Saved mobile/tablet screenshots outside the repository for review.
- Automated composition coverage includes 320, 390, 767, 768, 820 and 1023px widths, plus unchanged desktop frames at 1024 and 1440px. Existing sequential entrance, scroll, reduced-motion and navigation coverage passed.
- Follow-up: review on physical mobile/tablet Safari remains pending; these checks use responsive browser viewports. Very short screens intentionally allow natural page growth.
- Suggested future commit message: `feat(portfolio): balance mobile and tablet hero composition`. No commit, push, publishing or deployment performed.
