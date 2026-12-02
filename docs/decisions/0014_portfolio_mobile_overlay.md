# Mobile fullscreen navigation and home focus

Date: 2026-12-01. Status: implemented and validated locally; not published.

## Scope

Replace the mobile text menu trigger with three horizontal lines and show navigation in a fullscreen modal layer without moving the page. Keep tablet/desktop navigation (768px and above), hero composition and glass animation unchanged. Correct keyboard return to home by focusing the brand link rather than leaving focus on the full-page wrapper. No publication, deployment, dependencies or Make changes.

| Before | After | Why |
| --- | --- | --- |
| Native blue focus outline around the whole page after returning home | Focus restored to the brand link with the existing red focus treatment | Local, visible keyboard orientation |
| Text trigger and expanding header push content downward | Three-line trigger and native fullscreen dialog with close icon | Cover the viewport without reflow; make the background inert |
| Inline navigation with Escape only | Modal focus containment, Escape/close return, section focus and scroll restoration | Preserve keyboard access and reading position |

Apply emil-design-eng as complementary guidance: immediate navigation, no decorative opening animation, 44px controls, existing colors/typography. Native dialog handles modal isolation; retain a non-JavaScript navigation fallback.

## Validation plan

Run check:live, check:final, check:all, git diff --check and git status --short --branch, stopping the owned preview before builds. Add coverage for viewport coverage, unchanged background geometry, scroll lock, Tab/Shift+Tab, Escape, close icon, section navigation, repeated open/close, breakpoint changes and home focus. Visually review mobile and unchanged larger navigation; physical Safari remains pending.

## Results and handoff

- Created this record and `tests/browser/portfolio-mobile-menu.spec.ts`.
- Updated `src/components/portfolio/header.tsx`, `src/components/portfolio/portfolio.module.css`, `src/components/portfolio/portfolio.test.tsx`, `tests/browser/portfolio-navigation.spec.ts` and `tests/browser/portfolio-preview.spec.ts`.
- Native dialog provides fullscreen coverage and background isolation. Three-line trigger retains the accessible name “Menú”; X control is named “Cerrar menú”. Escape and X restore trigger focus; section links close the dialog, unlock scrolling and focus their destinations. Tab wraps within the modal. Resizing to 768px or above closes it and restores focus to visible navigation.
- Home navigation retains native anchors/history and then restores focus to the brand link, including repeated activation and returns from case pages. The full-page wrapper no longer shows the native blue outline.
- An intermediate browser run detected a sticky-header displacement caused by locking overflow on both html and body. Restricted the lock to the root scrolling element, preserving background geometry. Updated the old navigation assertion to inspect the persistent navigation after the modal closes.
- Final successful commands: `mise exec -- pnpm check:live`, `mise exec -- pnpm check:final`, `mise exec -- pnpm check:all`, `git diff --check`, and `git status --short --branch`. Lint, typecheck, content validation, production builds, 72 unit/component tests and 59 Chromium tests passed.
- New browser coverage: fullscreen modal at 390x844, 320x568 and 767x390; fixed page/header geometry, wheel scroll lock, focus containment, Escape, X, repeated use, section navigation and resize cleanup. Home focus checked at 390, 820 and 1440px. Existing case navigation, no-JavaScript fallback, reduced-motion and glass-animation regressions passed.
- Visually confirmed the new menu and keyboard return at 390x844, plus unchanged tablet 820x1180 and desktop 1440x900 composition. Screenshots saved outside the repository. Restored the preview with `mise exec -- pnpm start:local`; opened a fresh preview tab because the old tab retained a connection-error document from the build interval.
- Assumptions/follow-ups: mobile remains below 768px; no new opening animation. Physical iPhone/iPad Safari validation remains pending.
- Git status: existing modified/untracked work preserved on `codex/migration-docs-2026-08`; this slice is uncommitted. No dependencies, production changes, deployment, publication or push.
- Suggested future commit: `feat(portfolio): add fullscreen mobile navigation and restore home focus`.
