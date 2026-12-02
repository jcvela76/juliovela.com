# Portfolio SEO and minimum measurement — local draft

Date: 2026-12-02. Status: draft, authorized local preparation; not published.

## Scope and boundaries

Prepare Spanish/English metadata for the home and four cases, using only existing portfolio claims. Provide local social previews with the approved Raw Code symbol/colors. Preserve visible copy, layout, animation, production metadata, public routes, robots and sitemap. Keep the portfolio and social endpoints unavailable on Vercel and keep noindex/nofollow. No GA4, tracking activation, new dependencies, deployment, publishing, commit or push.

The measurement deliverable is a plan, not new event instrumentation. Existing Vercel Analytics behavior remains unchanged. This record supplements [the analytics plan](../120_analytics_and_tracking_plan.md); it does not modify the central audit project.

## SEO preparation

Localized titles/descriptions live in `src/lib/portfolio-seo.ts`. Absolute titles avoid the inherited Tech Solutions title template. Open Graph/Twitter metadata is explicit, localized and uses locally generated 1200×630 PNG cards instead of the public site's old identity. Application/publisher labels are scoped to Julio Vela. No new career outcomes, metrics or employer endorsement are implied.

Canonical, hreflang and og:url are deliberately absent from the draft. No invented production URLs or local URLs are submitted to search engines. Local image URLs are explicitly loopback-only, never production URLs. Before publication, replace the local metadata base and social-image paths with approved public URLs.

### Proposed public route map — not approved or implemented

| Page | Spanish proposal | English proposal |
| --- | --- | --- |
| Home | `/` | `/en` |
| ItsEnjoyable | `/proyectos/itsenjoyable` | `/en/projects/itsenjoyable` |
| SPOOL Mix | `/proyectos/spool-mix` | `/en/projects/spool-mix` |
| Geo Agro | `/proyectos/geo-agro` | `/en/projects/geo-agro` |
| Flyve | `/proyectos/flyve` | `/en/projects/flyve` |

Approval must settle the default language and replacing the existing English home. Preserve `/blog`, current article URLs, `/privacy` and `/disclosures`; inventory existing indexed URLs before deciding redirects. Do not redirect every old page to home.

For each approved public pair: self-referencing canonical in its own language, reciprocal `es` and `en` hreflang including itself, absolute HTTPS URLs and matching localized og:url. Optional x-default only after selecting a language fallback. Set the document html lang server-side per public locale (the draft currently inherits English html and scopes Spanish with lang on its content wrapper). Add only approved, indexable 200-status public pages to sitemap. Keep draft paths blocked and noindex; do not remove the local guard to publish the draft routes.

Before release: review localized favicon/Apple icon and localized privacy access, approve metadata/social cards, validate canonical/hreflang/robots/sitemap on the actual deployment, confirm Search Console ownership and sitemap receipt. Structured Person/ProfilePage data is optional future work using verified facts only. Search Console is separate from GA4. No ranking or indexing guarantee.

## Minimum Vercel measurement plan — not activated

Goal: understand which work attracts interest and whether visitors choose to contact Julio. Begin with aggregate page views/visitors, referrers, device categories and language inferred from approved route paths. A case page view already records arrival; do not add a duplicate case-view event.

| Proposed event | Trigger | Allowed properties | Interpretation |
| --- | --- | --- | --- |
| `project_open` | User activates a project card | `project`: one of the four fixed slugs; `language`: es/en | Intent to open a case, not proof it loaded |
| `contact_click` | User activates the email link | `language`: es/en; `placement`: footer | Contact intent, not an email sent or lead received |
| `language_switch` | User activates ES/EN | `from`, `to`: es/en; `page`: home or fixed project slug | Language preference action, not a new unique visitor |

Future implementation: use existing @vercel/analytics, one handler per activation, support native keyboard activation, and avoid parent/child double dispatch. Leave automatic pageviews to the SDK; no manual duplicate pageviews or events on mount/scroll/animation. An anchor change is not a distinct page view. Never block navigation for analytics. Confirm custom-event entitlement/limits in the actual Vercel plan before enabling; pageviews-only is a valid baseline if unavailable.

Production-only target policy: require the Vercel production environment and approved production host. Suppress local, preview, staging and draft paths. The current root guard excludes local/development but permits other Vercel environments; changing that guard is a future implementation step, not completed in this plan. Confirm dashboard environment filtering during verification. Do not send QA events into production to test this slice.

Privacy: no names, email addresses, message bodies, user IDs, arbitrary URL/query/hash values, free text or provider payloads in custom properties. Review pageview URL/referrer handling and campaign parameter allowlisting before launch; do not assume the SDK removes every sensitive query. Do not introduce session replay, advertising IDs, cookies or cross-site tracking. Reconcile privacy wording and add accessible privacy navigation in ES/EN before launch; assess actual consent requirements separately. GA4/GTM remain pending and absent.

Review manually after a full week of authorized production traffic: case interest by project/language, contact-click counts and language switches. Small samples are directional, not conversion claims. No scheduled automation is enabled. Existing paused audits remain paused.

## Verification and release gates

Local: unit tests for 10 localized metadata sets, title-template isolation and draft boundaries; browser tests for actual rendered metadata/social PNG responses, invalid endpoints, unchanged public metadata and sitemap exclusion. Existing tests cover responsive UI and absence of local analytics. Run check:live, check:final, check:all, git diff --check and git status --short --branch. No active preview was listening on 19100 at the initial check; Playwright owns its temporary server.

Later, separately authorized deployment: confirm public URLs and indexability, redirects, social crawlers, Search Console receipt, production-only Analytics loading, real aggregate dashboard receipt, and event deduplication using a non-production verification strategy. Local tests do not establish delivery to Vercel.

## Design-engineering rationale

| Before | After | Why |
| --- | --- | --- |
| Draft inherits old social identity | Static localized cards with the existing Raw Code paths and pastel colors | Consistency without changing the website UI or inventing project logos |
| Generic draft descriptions | Concise per-language and per-project descriptions | Clear summaries without adding claims |

emil-design-eng informs cohesion and restraint; no motion or interaction work is needed.

## Sources

- [Next.js 14 metadata](https://nextjs.org/docs/14/app/api-reference/functions/generate-metadata)
- [Google localized pages](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Vercel custom events](https://vercel.com/docs/analytics/custom-events)

## Validation outcome

- `mise exec -- pnpm check:live`, `mise exec -- pnpm check:final` and `mise exec -- pnpm check:all` passed: lint without warnings/errors, typecheck, 84 unit/component tests, content validation, production builds and 87 Chromium tests. An initial sandbox-only run could not bind loopback (EPERM); both full gates were rerun successfully with permission for the temporary local server.
- All ten rendered metadata sets and PNG endpoints passed with JavaScript disabled. Social images are 1200×630 and carry X-Robots-Tag noindex. Invalid locales/cases return 404. Existing public title/canonical, robots and sitemap checks pass; draft URLs remain excluded.
- Visually inspected the Spanish home card and English Geo Agro card: readable text, no clipping, existing Raw Code geometry and pastel colors. Other cards were response/dimension-tested, not individually visually reviewed. Responsive desktop/tablet/mobile regression tests passed; no visible page markup, styles, motion or project identity assets changed.
- No local Analytics loading in the existing regression checks. No new events sent, no dashboard receipt claimed, no GA4/GTM added. Vercel environment behavior is unchanged.
- Temporary browser-test and image-inspection servers were closed. No preview was running when this task began. Existing informational Browserslist age and test color-variable notices remain; no dependency updates were made.

## File accounting and handoff

Created: this record; `src/lib/portfolio-seo.ts`; `src/lib/portfolio-seo.test.ts`; `src/app/drafts-preview/portfolio/social/[locale]/[page]/route.tsx`; `tests/browser/portfolio-seo.spec.ts`.

Updated: `src/components/portfolio/home-page.tsx` and `src/components/portfolio/case-page.tsx` (metadata only).

Assumption: preparation does not approve a public route migration or tracking activation. Metadata copy and cards remain drafts. Public URL approval, public social assets without draft labels, canonical/hreflang activation, document-language routing, favicon/privacy review, Search Console and actual Vercel receipt remain release follow-ups.

Git remains on `codex/migration-docs-2026-08` with earlier and current uncommitted changes preserved. No staging, commit, push, publication or deployment. Suggested future commit: `feat: prepare bilingual portfolio SEO and measurement plan`.
