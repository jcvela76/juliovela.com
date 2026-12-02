# English copy and keyboard order — local draft

Date: 2026-12-01. Status: implemented and locally validated; unpublished draft.

## Scope

Apply only the five English phrase revisions accepted in the preceding review, in SPOOL Mix, Geo Agro and Flyve. Preserve Spanish copy, all claims/statuses, original identities, dimensions, colors and motion. Correct desktop/tablet keyboard order in both languages to match the unchanged visual order: brand, projects, experience, contact, language. No publication, deployment, Figma edits, dependency changes, commit or push.

## Design-engineering review

| Before | After | Why |
| --- | --- | --- |
| Language precedes section links in DOM but follows them visually | Section navigation precedes language controls in DOM | Native Tab/Shift+Tab follows the visible order without positive tabindex or custom key handling |
| Literal English phrases in three cases | The five accepted English revisions | Improve naturalness without introducing facts |

Apply emil-design-eng for predictable native keyboard behavior; no new motion. Keep mobile dialog markup and focus handling intact. Preserve the mobile header row with explicit grid placement, including the no-JavaScript fallback.

## Validation plan

Compare Spanish copy and motion source hashes before/after. Add exact-copy assertions and real-browser Tab/Shift+Tab checks at desktop/tablet widths for both locales, with mobile and no-JavaScript regression checks. Run check:live, check:final, check:all, git diff --check and git status --short --branch. Stop the owned local preview before builds, then restore the requested preview. Inspect corrected English cases and unchanged header composition visually. Physical Safari remains a separate follow-up.

## Validation outcome

- All required commands passed after the final code change: `mise exec -- pnpm check:live`, `mise exec -- pnpm check:final`, `mise exec -- pnpm check:all`, `git diff --check` and `git status --short --branch`.
- Lint without warnings/errors, typecheck, content checks, 80 unit/component tests in 19 files, builds and 78 Chromium tests passed. Added one exact-copy test and nine browser tests. Native Tab/Shift+Tab matches the visual order at 768, 820 and 1440px in both locales; mobile keyboard/menu and no-JavaScript layout checks also pass. Existing bilingual, project, motion and public-route regression coverage remains green.
- Before/after SHA-256 comparisons match for the complete Spanish project block, `portfolio-copy.ts` (including all Spanish home/profile text), `glass-slabs.tsx` and `portfolio-motion.ts`. No identity asset was edited.
- Live browser measurements before/after show identical rectangles for every visible header control at 1440, 820 and 390px. Native Tab at 820px confirmed Projects → Experience → Contact → ES after the brand, with a visible focus outline.
- Visually reviewed the corrected SPOOL case at 820px, Flyve at 390px and Geo Agro at 1440px; no text clipping/overlap observed. Font, color, spacing and identity styles remain unchanged; the longer accepted English titles naturally wrap to additional lines.
- The owned preview was stopped before builds and restored afterward with `mise exec -- pnpm start:local` on loopback port 19100. The English home remains open for review; temporary viewport overrides were reset.
- Existing informational Browserslist age and test color-environment notices remain unchanged; no packages installed. Physical Safari and assistive-technology checks remain pending.

## File accounting

Created: this record and `tests/browser/portfolio-tab-order.spec.ts`.

Updated: `src/lib/portfolio-projects.ts`; `src/components/portfolio/header.tsx`, `portfolio.module.css`, `english.test.tsx`; `tests/browser/portfolio-english.spec.ts`.

Assumptions: accepted English phrases apply to the existing local bilingual draft; desktop/tablet keyboard correction applies to both languages without changing Spanish copy. emil-design-eng guided native focus order; the React review confirmed no new effects, state, event handlers or dependencies were needed.

Git remains on `codex/migration-docs-2026-08` with earlier and current uncommitted work preserved. No stage, commit, push, deployment, publication or Figma/public-site change.

Suggested future commit subject: `fix: polish English portfolio copy and keyboard order`.
