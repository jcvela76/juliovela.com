# Portfolio experience, contact and footer — local draft

Date: 2026-12-01. Status: implemented and locally validated; unpublished draft awaiting user review.

## Scope and reference

User authorized continuation with experience, contact and footer. Implement only the isolated local portfolio; preserve the approved hero, glass, original project identities/cases, full-width pastel header rule and removed projects-introduction rule. No publication, deployment, dependency installation, Figma edits, commit or push.

Reference: Make `zoqPedhwpreEqaqgTuiUuq`, version 13. The Figma connector returned source resource links but cannot supply Make screenshots or readable source resources in this environment. Following that limitation, inspected the official Download code export's `src/App.tsx` and the live authenticated Make render on desktop and 390px mobile. The export was read, not executed. Copy and composition match. No new assets are required for these text-only blocks.

Experience includes the existing nested “Forma de trabajar” closure. Preserve the approved NYT title, dates and three contributions verbatim; no new professional claim or current-employment verification is implied. Contact is a native `mailto:me@juliovela.com` link, not a form or submission service. Footer retains only the original JULIO VELA text and divider; no invented social, legal or copyright links.

## Implementation and design review

Reuse local Inter, brand variables, shared container and existing header navigation. Server components and CSS modules suffice; no new client state, effects, motion or network requests. Retain native anchors, focusable section destinations and a semantic page footer outside main. Existing local-only guard/noindex remain in place. Remove the superseded review placeholders, keeping pending approval in this document rather than public-facing copy.

| Before | After | Why |
| --- | --- | --- |
| Experience placeholder | Approved NYT role and three concise contributions, then working method | Complete the selected Make composition without inventing facts |
| Contact placeholder | Original dark contact/footer with native email link | Clear destination; no unrequested form or backend |
| Placeholder borders and review copy | Existing Make spacing and backgrounds | Preserve editorial hierarchy and responsive reading order |
| Generic link focus on dark panel | Clearly visible light focus outline on email | Apply emil-design-eng accessibility guidance without adding motion |

The complementary React review favors server-rendered static content, direct imports and no extra dependencies. Physical-device, Safari, screen-reader and actual mail-client handling remain outside automated verification. No email will be sent during testing.

## Validation and handoff

First validation run passed check:live, check:final and check:all (72 unit/component tests and 30 Chromium tests). The first typecheck had rejected a Testing Library test option; it was corrected before that green run. Visual comparison then exposed a contact-heading overlap at 800px: Make's fixed desktop 56px type is wider than its tablet column. The local implementation now uses fluid heading sizing, retaining 40px at 390px and 56px at 1440px, with 36px at 320px and 40px at 800px. A browser regression assertion checks actual rendered text bounds, not only the heading box. This is an in-scope responsive correction; text and layout remain unchanged.

Created six files: this record; `experience.tsx`, `footer.tsx`, `profile.module.css`, `profile.test.tsx` under `src/components/portfolio`; `tests/browser/portfolio-profile.spec.ts`.

Updated three files: local portfolio `page.tsx`, `portfolio.module.css` (remove unused placeholder styles), and existing `portfolio-preview.spec.ts` (use the existing brand return link after removing the placeholder).

Final checks passed after the responsive correction:

- `mise exec -- pnpm check:live`: lint, typecheck, 72 tests in 18 files and content checks passed.
- `mise exec -- pnpm check:final`: all checks and production build passed.
- `mise exec -- pnpm check:all`: repeated checks/build and all 30 Chromium tests passed.
- `git diff --check`: passed. `git status --short --branch`: branch `codex/migration-docs-2026-08`, with current and earlier uncommitted work preserved.
- Visual review: experience and footer compared with Make at desktop and 390px; corrected 800px contact and 320px footer checked without overlap or clipping. Text-only sections add no static asset. Original header/hero/project assets were not modified.
- Browser tests cover all four case round trips, profile anchors and focus, closed mobile menu after navigation, visible email focus, native mailto destination, contact text bounds, no horizontal overflow, no-JavaScript navigation, no hero entrance replay, reduced motion, local Analytics and public-route smoke checks. No mail client was launched and no email sent.
- Existing informational Browserslist age and test color-environment notices remain; no dependency was updated. Physical-device/Safari, assistive-technology and mail-client handling checks remain pending.
- The built local preview is running on loopback port 19100. No Figma/source-site modification, publication, deployment, DNS change, commit or push occurred.

Suggested commit subject after green validation: `feat: complete local portfolio experience and contact`. No commit authorized.
## Follow-up: remove the contributions rule

2026-12-01: Julio approved removing only the rule above the NYT contributions ("Leadership and delivery" / "Liderazgo y entrega") in the shared ES/EN draft. Preserve copy, spacing rules, typography, fullscreen layout, header rule and the working-method separator. No publication or deployment.

| Before | After | Why |
| --- | --- | --- |
| Top border on the contributions list | No contributions border | Approved visual simplification; existing headings and layout provide hierarchy (emil-design-eng) |

Validation for this follow-up passed: `mise exec -- pnpm check:live`, `mise exec -- pnpm check:final`, `mise exec -- pnpm check:all`, `git diff --check` and `git status --short --branch`. Lint, typecheck, content validation, builds, 80 unit/component tests and 84 Chromium tests passed. Six new browser assertions cover both languages at 1440, 820 and 390px, preserving the working-method rule and first-item margin. The built preview was visually inspected at all six combinations: no contributions rule, clipping or overflow; other styling retained. With explicit approval, stopped the preview before builds and restarted `mise exec -- pnpm start:local` on loopback port 19100 afterward.

Files created: none. Files updated: `src/components/portfolio/profile.module.css`, `tests/browser/portfolio-profile.spec.ts`, and this record. Scope assumption: the approved removal applies to the shared bilingual contribution list at every breakpoint, not the other separators. Remaining follow-ups: physical Safari/VoiceOver review from the wider portfolio task. Existing informational Browserslist/color-environment notices remain; no dependencies changed. Branch `codex/migration-docs-2026-08` retains pre-existing and current uncommitted work. No staging, commit, push, publication or deployment. Suggested future commit: `style: remove NYT contributions divider`.
