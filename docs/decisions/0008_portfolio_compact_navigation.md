# Compact portfolio header and navigation indicator

Date: 2026-12-01. Status: implemented and locally validated; unpublished draft awaiting user review.

## Scope and source

User requests the live site's header composition in the local portfolio: icon plus JULIO VELA only, menu on the right, and an underline following focus/active navigation. Inspected the live `https://juliovela.com/#about` header visually and through rendered DOM: approximately 68px height, 1152px maximum inner width, 32px desktop horizontal padding, compact uppercase 12px links, red underline and horizontal brand. Production is a read-only reference, not an edit target.

Interpret “copy identically” as the header discussed in this exchange, not replacing the approved portfolio content with the old website. Retain the approved Raw Code paths/pastels, full-width pastel separator, sticky behavior, current Spanish destinations and glass animation. Remove TECH SOLUTIONS only from the local shared portfolio brand (home and cases). Keep a right-side mobile menu trigger below 768px rather than importing the unrelated live site's section dots.

## Design-engineering review

| Before | After | Why |
| --- | --- | --- |
| Two-line brand in a 102/116px header | Horizontal icon/name in a 68px header | Match the compact live reference and remove the requested tagline |
| Large title-case links | Compact uppercase links aligned right from 768px | Match the live navigation hierarchy while preserving Spanish destinations |
| Underline follows only the last clicked hash | Section-aware active underline; keyboard focus/hover temporarily take precedence | Keep the indicator accurate while scrolling and navigating |
| Multiple possible visual underlines | One emphasized target, with focus outline retained | Separate keyboard focus from aria-current and avoid ambiguous navigation |

Apply emil-design-eng and the complementary React review. Keyboard focus is immediate; pointer-hover feedback may use a short transform transition, disabled for reduced motion. Reuse current CSS modules, tokens and event cleanup; no dependencies or storage. Use a readable muted navigation color rather than reproduce the live inactive small-text contrast weakness.

## Validation plan

Run check:live, diff check and status after edits; stop the owned preview before check:final/check:all, then restore the local preview. Verify brand absence of tagline and horizontal alignment; desktop/tablet/mobile header fit, sticky anchor clearance, active tracking on forward/reverse/manual scroll and bottom contact; keyboard focus/hover precedence, Escape, reduced motion, no-JavaScript navigation, all case round trips, and existing motion regressions. Physical Safari/screen-reader review remains pending. No deployment, publication, Figma edit, commit or push.

## Validation outcome

- Initial default checks/build passed, but the first browser run failed the five new navigation checks. Corrected hidden-mobile-navigation selectors and pointer/focus test setup. The focused rerun then exposed actual native Tab displacement with global scroll padding, plus the shared global 1ms reduced-motion override.
- Moved header clearance from root scroll padding to main/section/footer/card scroll margins. This preserves anchor clearance without excluding the sticky header from the browser's visible focus region. No-JavaScript expanded navigation uses its actual 216px clearance. The local underline explicitly disables transition duration for reduced motion.
- Final `mise exec -- pnpm check:live`, `mise exec -- pnpm check:final`, and `mise exec -- pnpm check:all` all passed after corrections: clean lint/typecheck/content validation, 72 unit/component tests, production builds, and all 40 Chromium tests.
- `git diff --check` passed. `git status --short --branch` retains `codex/migration-docs-2026-08` and earlier uncommitted work. No commit or push.
- New tests verify horizontal brand centers and absence of tagline on home/cases, menu alignment, forward/reverse manual scroll without URL mutation, one aria-current section, native Tab without changing scrollY, focus underline precedence, pointer hover/return and reduced motion at desktop/mobile sizes. Existing animation, reload, case round trips, no-JavaScript, profile/anchor-clearance and public smoke checks remain green.
- Visually checked desktop 1440px and mobile 390px in the in-app browser, plus automated 800px/320px coverage. The header is compact, sticky and horizontal; mobile retains its right-hand menu trigger. Native Tab moved from Proyectos to Experiencia at the same scrollY (1622), with the underline on focus and aria-current still representing the visible section. A locator-based press can itself reposition the viewport; native keyboard input was used to verify actual Tab behavior.
- React review: passive scroll listener, one scheduled frame, state stores only the active section, and all listeners/frames are cleaned up. No new dependencies or storage. Existing informational Browserslist/test-color notices were not resolved through package updates.
- Restored the built preview with `mise exec -- pnpm start:local` on loopback port 19100. Temporary viewport overrides were reset. Physical-device Safari and screen-reader checks remain pending; production and Figma were not edited.

## File accounting and handoff

Created this decision record and `tests/browser/portfolio-navigation.spec.ts`.

Updated seven files:

- `src/components/portfolio/brand.tsx`
- `src/components/portfolio/header.tsx`
- `src/components/portfolio/portfolio.module.css`
- `src/components/portfolio/portfolio.test.tsx`
- `tests/browser/portfolio-preview.spec.ts`
- `tests/browser/portfolio-profile.spec.ts`
- `tests/browser/portfolio-projects.spec.ts`

Suggested future commit subject: `feat: compact portfolio header and track active navigation`. No commit authorized or created.
