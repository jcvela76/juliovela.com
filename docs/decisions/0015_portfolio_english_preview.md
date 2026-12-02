# English portfolio — local draft

Date: 2026-12-01. Status: implemented and locally validated; English translation remains draft for editorial review, not approved for publication.

## Scope and decisions

- Add English to the complete local portfolio: header/navigation, hero, four project summaries and cases, NYT, working method, contact, accessible labels and draft metadata.
- Preserve Spanish URLs and copy. English home: `/drafts-preview/portfolio/en`; English cases: `/drafts-preview/portfolio/en/projects/[slug]`. Share components, original assets, colors, layout and motion; no additional dependencies.
- Translation preserves the existing claims, dates, job title, qualified project states and limitations. It is not a fresh audit of employment or project delivery. No new URLs, metrics, public claims or pending editorial notes are introduced.
- Keep native links and no-JavaScript navigation. EN/ES links switch the same case; home links retain the selected section when JavaScript is available. Keep existing fragment IDs stable in both languages. Use scoped `lang` attributes, localized metadata and accessible control names. No cookies or browser storage.
- Keep Vercel guards and noindex for both languages. Public home, blog, legal pages, metadata, Figma and production are outside scope.

## Design-engineering review

| Before | After | Why |
| --- | --- | --- |
| Spanish-only local preview | Parallel English routes with shared layout | Full bilingual content without visual divergence |
| No language control | Compact EN/ES links with full accessible names and 44px targets | Discoverable switching without dropdowns or new animation |
| Return position shared by all cases | Scope the in-memory origin by language | Avoid restoring an unrelated translated page's scroll position |

Apply emil-design-eng for keyboard focus, menu containment, touch targets and reduced-motion continuity. React review: retain server-rendered text, direct imports, small client boundaries and existing dependencies.

## Validation plan

Run check:live, git diff --check and status after edits. Stop the owned local preview before final build checks; run check:final and check:all. Check all English case round trips, both directions of language switching, section/home focus, mobile dialog, no-JavaScript fallback, translated copy, identity assets, noindex/guards and responsive bounds at desktop, tablet and mobile sizes. Restore the preview only with user authorization. Physical Safari and assistive-technology review remain separate.

No publication, deployment, commit, push, global runtime/profile changes or dependency installation.

## Validation outcome

- `mise exec -- pnpm check:live`: passed after the final code edit; lint without warnings/errors, typecheck, 79 unit/component tests in 19 files and content validation.
- `mise exec -- pnpm check:final`: passed, including production build.
- `mise exec -- pnpm check:all`: passed, including the repeated build/checks and all 69 Chromium tests. Both English routes are dynamic, local-only and noindex; the build generated 20 static pages overall.
- `git diff --check`: passed. `git status --short --branch`: existing branch `codex/migration-docs-2026-08`, with prior work and this slice uncommitted. No existing changes were reverted or staged.
- New coverage: seven unit/component checks and ten browser checks. Browser checks cover four English case round trips at 1440, 820, 390 and 320px, reciprocal language switching for every case, section focus, original identity assets, header bounds/touch targets, mobile dialog focus/scroll lock/home return, no-JavaScript switching, reduced motion, direct entry, refresh and unknown-case 404. Existing Spanish, motion and public-route regression tests remain green.
- Visual review of the built preview: English hero at 1440x900, 390x844 and 820x1180; English mobile fullscreen navigation at 390px; SPOOL English/Spanish case headers at 320x568; English NYT, working method and contact at 820px. No clipping or overlap observed in those views. All four case contents/assets were checked by browser automation, not all manually inspected at every size.
- One intermediate typecheck caught an unsupported Testing Library test option; corrected before all final successful runs. No application assertion was weakened. Existing informational Browserslist age and test color-environment notices remain unchanged.
- Stopped the owned preview before builds. With explicit user approval, restored `mise exec -- pnpm start:local` on loopback port 19100 after validation. Opened the English preview for review and reset the temporary browser viewport override.

## File accounting and follow-ups

Created ten files:
- This decision record.
- `src/lib/portfolio-locale.ts` and `src/lib/portfolio-copy.ts`.
- `src/components/portfolio/home-page.tsx`, `case-page.tsx`, `language-link.tsx` and `english.test.tsx`.
- `src/app/drafts-preview/portfolio/en/page.tsx` and `en/projects/[slug]/page.tsx`.
- `tests/browser/portfolio-english.spec.ts`.

Updated eleven existing draft files:
- Spanish home and case route files, now thin wrappers around shared server-rendered views.
- `src/lib/portfolio-projects.ts`.
- Portfolio `brand.tsx`, `header.tsx`, `hero.tsx`, `experience.tsx`, `footer.tsx`, `projects.tsx`, `project-navigation.tsx` and `portfolio.module.css`.

Assumptions: Spanish remains at the established root; English is an additional local route, not an automatic language redirect. No persisted language preference. Project names, job title, dates, factual scope, qualified statuses and visual identity remain unchanged. emil-design-eng informed the compact language controls, native keyboard behavior and unchanged motion; React guidance kept long-form text on the server and passed only locale/route primitives to client controls.

Follow-ups: editorial approval of English copy, physical iPhone/iPad Safari and assistive-technology review. No new delivery/launch/employment claim is established by this translation. Public routing, SEO and any deployment remain a separately authorized step.

Suggested future commit subject: `feat: add bilingual local portfolio preview`. No commit performed or authorized.
