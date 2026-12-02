# Public portfolio routing preparation — local only

Date: 2026-12-02. Status: authorized local migration candidate, not published.

## Confirmed decision and scope

Julio confirmed Spanish at `/` and English at `/en`. Prepare home, four cases, localized privacy access, production metadata, reciprocal language links, sitemap and share images locally. Preserve the approved UI, content, original identities and motion. No deploy, push, commit, DNS, publication, GA4 or new custom tracking events.

Public candidates: `/`, `/en`, `/proyectos/{slug}`, `/en/projects/{slug}`; slugs are itsenjoyable, spool-mix, geo-agro and flyve. Privacy uses `/privacidad` and the existing English `/privacy` URL. `/blog`, `/es/blog`, article URLs and `/disclosures` remain. Blog home links follow their language. Do not mass-redirect old articles or change content publication status.

## Architecture and safety

Use language-specific root route groups and a shared document component, not request-header middleware or client-only lang changes. The groups do not change URLs. Public Spanish documents declare es and English documents en before JavaScript. Existing draft routes remain in an isolated root group so their tests/navigation and Vercel guards are preserved. Crossing public language roots is a full document navigation; verify anchor preservation, focus and case return explicitly.

Keep a `draft`/`public` surface parameter with draft defaults throughout the reused portfolio components. Public wrappers opt in explicitly. No environment-dependent global mutable routing state. The in-memory return position is scoped to both surface and locale. Preserve old home source outside the router for rollback reference; Git remains the rollback mechanism. Existing unrelated work must remain intact.

Public metadata uses HTTPS juliovela.com URLs, self canonicals, reciprocal es/en alternates and Spanish x-default. Public share images omit the local-draft label, while draft images retain it and remain Vercel-blocked. Public candidate pages remain noindex locally and on Preview; only Vercel production metadata is indexable. Unit checks simulate this boundary without deploying or enabling local analytics. Sitemap contains candidate public routes, never drafts, assets or redirects.

Privacy text remains an unpublished release candidate, based on the existing notice, with no new legal promises or telemetry-receipt claim. The public-facing variant omits local-review workflow language; the local draft retains it. Actual production Vercel receipt, production-only measurement policy, privacy final review and release approval remain separate follow-ups.

## Design and React review

| Before | After | Why |
| --- | --- | --- |
| Public root uses old homepage; portfolio only in local draft URLs | Shared approved portfolio rendered through explicit public wrappers | Reuse UI without duplicating styles or motion |
| All documents inherit English html language | Public route roots declare their own language | Correct initial document semantics, including without JavaScript |
| Draft-only social URLs and no canonical mapping | Public candidate metadata and separate share routes | Prepare crawler-accessible URLs without exposing drafts |

emil-design-eng guides preservation of keyboard focus and reduced motion. React review favors server-rendered roots and explicit serializable props; no new dependencies or analytics effects.

## Validation plan

Run check:live, check:final, check:all, git diff --check and git status. Add tests for actual public ES/EN HTML language, canonical/hreflang/OG, image responses, local noindex and simulated production indexing; valid/invalid cases; no draft links on public pages; privacy and old blog/legal continuity; keyboard, mobile menu, case returns and cross-language anchors at desktop/tablet/mobile. Existing draft tests remain. Keep draft guard tests and verify 404 on a temporary locally simulated Vercel preview without deployment or real tracking.

No preview was active initially. Temporary loopback preview/tests only. Physical Safari remains assigned to Julio after a separately authorized launch; not marked passed.

References: [Next.js route groups](https://nextjs.org/docs/14/app/building-your-application/routing/route-groups), [Google localized pages](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Outcome

Local validation passed after the corrections below. Suggested future commit: `feat: prepare public bilingual portfolio migration`.

- Commands passed: `mise exec -- pnpm check:live`, `mise exec -- pnpm check:final`, `mise exec -- pnpm check:all`, `git diff --check`, `git status --short --branch`.
- Final results: lint without warnings/errors; typecheck; 103 unit/component tests; content validation; production build with 33 generated entries; 105 Chromium browser tests. These build entries include metadata/assets and are not a count of public content pages.
- Additional whitespace check: 82 untracked source/test/decision files checked, no findings. Dependency installs and lockfiles were not changed. The existing stale Browserslist-data and terminal color-environment notices remain non-blocking maintenance items.
- Git: `codex/migration-docs-2026-08`, HEAD `aff2f64`, 0 ahead/0 behind the locally recorded upstream. Working tree remains modified/untracked, including earlier approved work and file relocations; no commit, fetch or push.
- Temporary test/simulation servers were closed. After validation, `mise exec -- pnpm start:local` serves the validated build on loopback port 19100 for Julio's review. No dev server is sharing build output.

### Migration details and review findings

- Created public home, case and privacy wrappers under language root groups; moved existing blog, disclosure and draft route files into the appropriate groups without changing their public URLs.
- Extracted the shared document into `src/components/site-document.tsx`. Added explicit public/draft destination helpers and forwarded the surface through existing portfolio navigation components. No styles, project copy, logos or glass motion changed.
- Added `src/lib/portfolio-public.test.tsx` and `tests/browser/portfolio-public.spec.ts`; updated affected import paths and existing public smoke expectations.
- Updated `src/lib/portfolio-seo.ts`, `src/app/sitemap.ts` and privacy candidate text. Added the shared social renderer and public `/social/{locale}/{page}` handler; draft images retain the unpublished label and guard.
- Updated the root SVG icon to the approved pastel Raw Code geometry and added a PNG Apple icon. Original home, privacy and Apple SVG sources are preserved outside active routes for reference. Nothing was committed or discarded from the earlier working tree.
- Preserved `/opengraph-image` and the article-specific image URL through explicit route handlers. Next.js 14 adds a suffix to file-based metadata image routes inside route groups; the extra HTTP compatibility check caught the resulting article-image 404, so the normal handler keeps the original address and image data. Root images no longer trigger metadataBase fallback warnings.
- The first browser run revealed a rapid-navigation focus race: a second restoration frame could refocus the previous project after the visitor had moved to another control. Restoration now yields to that explicit control focus. No timing delay was added to hide the issue.
- Root metadata URL expectations account for Next.js normalization of `https://juliovela.com/` to the same URL without the final slash. Canonical and reciprocal alternates remain consistent.
- Six screenshot comparisons (ES/EN at 1440×900, 820×1180 and 390×844, reduced motion) were pixel-identical between public and draft hero views. All six were visually inspected, as were three full-page English views and both home social images. This verifies preservation of the approved layout, not physical Safari compatibility.
- The existing draft-language test now waits for the case URL and heading focus before clicking its language link; previously it could click the still-mounted home language link during a transition. This adds assertions rather than suppressing a failure or inserting a sleep.
- A local HTTP-only process using Preview environment markers confirmed eight guarded portfolio draft/page/image URLs return 404 and nine public/page/image URLs return 200. It used the local build and did not deploy or execute browser analytics; it does not prove production telemetry receipt or remote build configuration.

### Remaining release boundaries

This remains a local release candidate. Privacy wording needs final publication review. Vercel receipt, Search Console, deployment-environment metadata and production-only measurement policy need a separately authorized release check. Existing Analytics guards were preserved, with no GA4 or custom events added. Physical Safari remains pending with Julio. No DNS, production, deployment, push or publication actions were taken.
