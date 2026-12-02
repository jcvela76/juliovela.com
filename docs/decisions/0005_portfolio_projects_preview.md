# Portfolio projects — local draft slice

Status: implemented and locally validated; draft awaiting user review, unpublished. Date: 2026-12-01.

## Scope and reference

Authorization: implement the projects section and four cases from the approved Make draft, desktop/mobile, with local preview and checks. Preserve the existing header, hero and glass animation. NYT, working-method and contact compositions are not part of this slice. No publishing, deployment, commit, push or production changes.

Source: Figma Make `zoqPedhwpreEqaqgTuiUuq`, version 13. The connector exposes resource links but cannot retrieve Make screenshots; the authenticated Files editor, Download code export and rendered preview were used instead. The original export was inspected, not executed. Copy is retained verbatim, including qualified development/prototype states. No external project URL, metric or new claim is introduced. Pending editorial confirmation remains outside the displayed cases.

## Assets and identities

Original files from Make are retained under `public/portfolio-draft/`: `7f239.png` (ItsEnjoyable), `e5294.png` and `2dd31.svg` (SPOOL icon and wordmark), `320e4.svg` (Flyve). Backgrounds: ItsEnjoyable `#fffdf1`, SPOOL `#29282b`, Geo Agro `#1c2a1f` with `#4f6f52` border, Flyve `#326c49`. Geo Agro intentionally retains Make's typographic “Agro AI” identity in Fraunces. No identity is redrawn or recolored.

Make's Inter and Fraunces font files are self-hosted for the new projects/case content only; the existing hero is unchanged. Font sources are the URLs declared by Make's stylesheet: `https://static.figma.com/font/Inter_1` and `https://static.figma.com/font/Fraunces_SOFT_WONK_opsz_wght__1`.

The font response is HTTP-gzip encoded TrueType, despite Make declaring woff2. The local files are correctly decompressed and labeled `.ttf`/`truetype`. The four identity assets remain byte-identical to the export. No dependency install was required.

## Implementation contract

- Native Next.js routes below `/drafts-preview/portfolio/proyectos/`; four known slugs, unknown slugs return 404. All routes retain the Vercel environment guard and noindex metadata.
- Server-rendered text and local assets; no new dependency or remote request at runtime.
- One semantic link per project row, no nested button. Visible keyboard focus, touch-compatible links, no new motion.
- Case headings receive focus after client navigation. Return links target the originating project row, with a working direct-entry/no-JavaScript fallback. Normal browser history remains available.
- Source layout uses one column on mobile and two at 800px for the new content; shared container and personal brand reuse existing components.

## Design-engineering review

| Component | Before | After proposed | Why | Priority |
| --- | --- | --- | --- | --- |
| Projects | Local placeholder | Original identity plus one editorial link per row | Implement approved Make hierarchy without extra buttons | Required |
| Cases | Not implemented locally | Two text sections, local logo, explicit status and return links | Preserve approved scope and make navigation clear | Required |
| Navigation | Home-only anchors | Native case URLs, heading/return focus and no-JS fallback | Keyboard access and direct links | Required |

Make's desktop list and desktop/mobile SPOOL case were visually inspected. The local review and final validation results are recorded below. Physical-device, Safari and screen-reader review remain follow-ups.

## Local visual review

Inspected the actual local desktop list and ItsEnjoyable/SPOOL cases at 1440×900, SPOOL/Geo Agro at 390×844, and Flyve at 320×568. Logos load without clipping, the original Geo Agro wordmark/font and border are retained, and text wraps naturally. The existing personal-brand type and hero remain unchanged. The 24px projects anchor offset needs a scoped specificity override because the existing site has a `section[id]` reset; no global CSS was changed.

| Before | After | Why |
| --- | --- | --- |
| Generic full-document brand navigation from cases | Client navigation only for the cross-route brand link | Keep the approved hero entrance from replaying |
| Return focus could override an explicit `#inicio` target | Restore card focus only for projects destinations/history | Respect the visitor's chosen destination |
| Global `section[id]` overrides the draft anchor margin | Scoped `.projects[id]` selector | Preserve Make's 24px context above the projects heading |
| An old card hash can survive in browser history after another project opens | Give the current case's saved origin priority over an old card hash; clear unrelated origins on direct entry | Restore the actual last-opened card, not the previous trip's card |

First complete run: `check:final` and standalone `test:browser` passed, with 69 unit/component tests and 23 Chromium checks. A further brand-return regression test and the anchor-specificity correction were then added. The expanded history regression exposed stale-anchor focus after opening a second project. A popstate-ordering approach did not resolve it; that approach was removed. The final implementation gives the actual saved origin priority and clears unrelated origins on direct case entry. The regression then passed against development and built previews.

## Final validation — 2026-12-01

- `mise exec -- pnpm check:live`: passed after the final code edit.
- `mise exec -- pnpm check:final`: passed, including lint without warnings/errors, typecheck, 69 tests in 17 files, content validation and build.
- `mise exec -- pnpm test:browser`: passed, 24 Chromium tests.
- `mise exec -- pnpm check:all`: passed again, including the same build/unit checks and all 24 Chromium tests.
- `git diff --check`: passed. Git remains on `codex/migration-docs-2026-08`, with uncommitted current and earlier work preserved.
- Browser coverage includes all four cases at 1440, 800, 390 and 320px; image loading/bounds, complete copy, heading focus, return focus/scroll, direct entry, history between different projects, modified clicks, no-JavaScript navigation, noindex, unknown-route 404, no hero replay, existing hero motion/reduced-motion tests, local Analytics and public-route smoke checks.
- Existing Browserslist data-age and test-runner color-environment notices remain informational; no package update was installed.
- No production or Figma mutation, deployment, publication, DNS change, commit or push occurred. The authorized local preview uses loopback port 19100. Any future deployed Analytics validation remains separate from this local-only slice.

## File accounting

Created: this decision; `src/lib/portfolio-projects.ts`; `projects.tsx`, `project-identity.tsx`, `project-navigation.tsx`, `projects.module.css`, `projects.test.tsx` in `src/components/portfolio`; the dynamic case `page.tsx` under `src/app/drafts-preview/portfolio/proyectos/[slug]`; `tests/browser/portfolio-projects.spec.ts`; four original identity assets and two fonts under `public/portfolio-draft`.

Updated: the existing local portfolio `page.tsx` and shared `brand.tsx`. Existing home, hero, glass, Analytics, site content and configuration were not changed in this slice. Earlier uncommitted work remains preserved.

Suggested commit subject after final green validation: `feat: add local portfolio projects and case previews`. No commit is authorized or performed.

## Header divider revision — 2026-12-01

User requested a full-page-width header divider in a color from the personal icon. Use the opaque bottom-stroke pastel `#DB6E7B`, retaining the 1px weight. Apply to the shared local home/case header only; other section rules and project identities remain unchanged. Move the divider onto the full-width header while keeping the original constrained inner container and total heights (102px mobile, 116px desktop). No motion or dependency is needed; the emil-design-eng and React review keep this a CSS/layout-only adjustment, without new interaction state.

| Before | After | Why |
| --- | --- | --- |
| Dark divider limited to the inner content width | Full-width 1px divider in the icon's `#DB6E7B` | Follow the requested visual change while preserving logo/menu alignment |

Validation for this revision passed: `mise exec -- pnpm check:live`, `mise exec -- pnpm check:final`, standalone `mise exec -- pnpm test:browser`, and `mise exec -- pnpm check:all`. The full suite includes 69 unit/component tests, content validation, build and 25 Chromium tests. Header assertions cover full viewport width, icon color, preserved height and mobile-menu behavior. Visually verified the updated built preview at 1920px and 390px, including the expanded mobile menu and an ItsEnjoyable case. Physical-device/Safari review remains unverified. The local preview was stopped before build checks and restarted afterward on loopback port 19100.

Updated six files: `header.tsx`, `portfolio.module.css`, the case `page.tsx`, both portfolio browser specs and this record. No new files in this revision. `git diff --check` passed; the existing dirty working tree on `codex/migration-docs-2026-08` is preserved. No Make/public-site mutation, deployment, commit or push. Suggested commit subject: `style: extend portfolio header divider in pastel brand color`.

## Projects divider removal — 2026-12-01

Remove only the top rule immediately before the projects introduction, as requested. The existing background change separates the hero and projects sufficiently. Preserve padding, project-card dividers, the pastel header divider, identities, copy and motion. This is a local draft-only change, guided by emil-design-eng's clarity and consistency principles; no new animation or dependency is needed.

| Before | After | Why |
| --- | --- | --- |
| Dark top rule before the projects introduction | No introduction rule; existing background transition retained | Remove redundant separation at the user's request |

Validation passed: `mise exec -- pnpm check:live`, `mise exec -- pnpm check:final`, `mise exec -- pnpm check:all`, and `git diff --check`. Results: lint without warnings/errors, typecheck, 69 unit/component tests, content validation, production build and 25 Chromium tests. The four project viewport tests verify no introduction border, unchanged 20px padding, white section background and retained card borders. Visually checked the local transition at 1440px and 390px. Physical-device/Safari review remains unverified. Existing informational Browserslist/color-environment warnings remain unchanged.

Updated: `projects.module.css`, `tests/browser/portfolio-projects.spec.ts` and this record; no files created. The local preview was stopped before builds and restarted afterward. Git remains on `codex/migration-docs-2026-08` with the existing uncommitted work preserved. No Make changes, publication, deployment, commit or push. Suggested commit subject: `style: remove redundant portfolio projects divider`.
