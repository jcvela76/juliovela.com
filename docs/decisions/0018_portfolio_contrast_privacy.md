# Portfolio contrast and privacy access — local draft

Date: 2026-12-02. Status: authorized local implementation; unpublished.

## Scope

Apply the first recommended preproduction corrections: increase contrast for small red text on soft gray, and provide privacy access in both portfolio languages. Preserve the hero, glass motion, original identity assets, project/career copy, published privacy page, tracking and all public routes. No production deployment, publication, dependency changes, commit or push.

The user plans to check physical Safari after a separately authorized launch. Keep that check pending, not passed; a preproduction preview remains preferable when available. This does not authorize a deployment or waive the other migration checks in [0017](0017_portfolio_seo_measurement.md).

## Before / after

| Before | After | Why |
| --- | --- | --- |
| Small red text #E11D2E on #F5F6F7: 4.394:1 | Scoped text token #D91B2C: 4.684:1 for eyebrow, experience/method labels and navigation hover/focus | Meet 4.5:1 for normal text without changing brand colors, glass, header divider or red text on white |
| Footer has no privacy destination | Native 44px-minimum link to a localized draft privacy page, reciprocal language navigation and return to contact | Discoverable information and keyboard/touch access without adding a modal |

Apply emil-design-eng for restrained visual changes, predictable focus and native links. React review: keep copy/server components on the server; one small client effect focuses the privacy heading after navigation, no data fetching, analytics, storage or new dependencies.

## Privacy content boundaries

Use the existing public `src/app/privacy/page.tsx` as the factual baseline: personal site, direct email contact, optional Vercel Web Analytics, no GA4/ad tracking or account/form/payment features. Summarize and translate into a separately labeled local draft; explain that local Analytics is disabled and custom events are only planned. Do not silently replace the published policy or claim that telemetry is currently received.

Routes are internal only: `/drafts-preview/portfolio/privacidad` and `/drafts-preview/portfolio/en/privacy`. Both keep the same Vercel exclusion guard and noindex metadata as the portfolio. No public privacy URL decision is made here.

The legal-release-review skill limits claims to evidenced behavior: no invented operator entity/address, jurisdiction, retention period, email provider, transfer mechanism or blanket compliance/consent guarantee. This is privacy-information preparation, not legal clearance. Applicability and provider configuration remain a release review before publishing the updated notice. GA4 remains pending. No cookie-banner requirement is assumed either way.

## Validation plan

- Unit coverage for both languages, links, content boundaries and Vercel exclusion.
- Browser checks at 1440, 820, 390 and 320px: computed contrast, navigation hover/focus, privacy route, heading focus, reciprocal language switch, return, no overflow, no local Analytics and no-JavaScript navigation.
- Preserve prior tests; update selectors that assumed the footer had only one link.
- Run check:live, check:final, check:all, git diff --check and git status --short --branch. No preview was listening on port 19100 at the initial check. Use temporary local servers only for testing and visual inspection.
- Compare hashes of brand, glass animation, project/home copy and published privacy source before/after.

## Sources

- [WCAG contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [Vercel Analytics privacy](https://vercel.com/docs/analytics/privacy-policy)

## Outcome

- `mise exec -- pnpm check:live`, `mise exec -- pnpm check:final` and `mise exec -- pnpm check:all` passed: lint without warnings/errors, typecheck, 92 unit/component tests, content validation, builds and 96 Chromium tests. No packages installed. Existing informational Browserslist age and runner color-variable notices remain.
- Nine new browser tests verify the computed contrast and privacy flow in ES/EN at 1440, 820, 390 and 320px; native keyboard activation, heading focus, reciprocal language switch, focus on return to contact, no overflow, no-JavaScript navigation and no local Analytics requests pass. The public policy remains accessible and draft URLs remain out of the sitemap.
- Eight new unit/component tests verify localized content, footer destinations, noindex and exclusion from all Vercel environments. Existing portfolio interaction, project, identity and animation tests pass.
- Visually inspected ES mobile footer (390px), EN tablet footer (820px), ES desktop privacy (1440px) and EN narrow privacy (320px): no clipping or overlap. The new footer link aligns with the existing signature. No interaction animation was added.
- Before/after SHA-1 checks are identical for `brand.tsx`, `glass-slabs.tsx`, `portfolio-motion.ts`, `portfolio-projects.ts`, `portfolio-copy.ts` and the published `src/app/privacy/page.tsx`.
- React review found no additional data fetching or third-party code. The focus-only client effect runs on entry/language change. Legal-release-review constrained copy to observed functionality and kept review status explicit; no legal compliance claim or new tracking activation was introduced.
- Temporary test and visual-inspection servers were closed. Safari on physical devices remains explicitly pending with the user; Chromium does not substitute for that check.

## File accounting and handoff

Created: this record; `src/lib/portfolio-privacy.ts`; `src/components/portfolio/privacy-page.tsx`, `privacy-heading-focus.tsx`, `privacy.module.css`, `privacy.test.tsx`; the ES `privacidad/page.tsx` and EN `en/privacy/page.tsx` draft routes; `tests/browser/portfolio-contrast-privacy.spec.ts`.

Updated: `src/components/portfolio/portfolio.module.css`, `profile.module.css`, `footer.tsx`, `language-link.tsx`, `profile.test.tsx`; `src/lib/portfolio-locale.ts`; `tests/browser/portfolio-profile.spec.ts`.

Assumption: the current step addresses contrast and privacy access, not public-route activation or deployment. Privacy text remains a review draft. Follow-ups: confirm public language/routing choice, prepare public SEO and privacy notice, validate the migration and actual Vercel receipt, and obtain explicit release authorization. GA4 remains deferred.

Git remains on `codex/migration-docs-2026-08`, with earlier and current uncommitted changes preserved. No stage, commit, push, publication or deployment. Suggested future commit: `fix: improve portfolio text contrast and bilingual privacy access`.
