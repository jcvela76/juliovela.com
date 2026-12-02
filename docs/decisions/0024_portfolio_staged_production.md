# Portfolio staged production build

Date: 2026-12-02 (America/New_York). Status: staged production build READY and validated; traffic switch NOT authorized.

Subsequent status: Julio separately authorized promotion and critical-failure rollback. The production release and post-promotion checks are recorded in [0025](0025_portfolio_production_release.md). The scope and results below describe the earlier staging step.

## Authorization

Julio reported: “Ya revisé Safari en el Preview y se ve bien. Prepara y valida el build de producción, sin cambiar todavía el tráfico ni tocar DNS.”

- Safari Preview review: user-confirmed satisfactory. Device models, OS/browser versions and individual test coverage were not provided; do not invent them or claim an agent-run Safari test.
- Build the exact checkpoint from [0023](0023_portfolio_release_checkpoint_rollback.md) for Vercel's production environment without assigning production domains. Validate its unique deployment URL.
- No promotion, rollback, production traffic switch, DNS/domain/protection configuration change, source/configuration edit, commit/tag/push, environment/credential inspection or raw provider log access.
- Privacy ES/EN approval remains valid for the frozen hash. The previous Preview stays available. Google Analytics remains deferred; audit/backup pauses and central audit-control boundaries remain unchanged.

## Baseline and build method

- Existing project/team verified through Vercel metadata and authenticated CLI `project inspect`: `juliovela-com` (`prj_yJPZyr9KllTSFRqyyAC86SKq3BDW`), `raw-codes-projects` (`team_hMbwDAAKaZtYIBzBwf9sSDwg`).
- Live production before staging: `dpl_HEEARiZzRij7XMTXuFXK9cHePNhm`, READY, with the five aliases recorded in 0023. Protection: `all_except_custom_domains`.
- Restore the allowlisted archive to an isolated temporary directory. All 145 files (6,100,661 bytes) match the checkpoint and current checkout. Source fingerprint: `fd59b332b73a3d27e79769eb02d9c51dc67a48f0b4f2d297c444060b9b50ab86`.
- Reuse installed Vercel CLI 58.9.0 with isolated Node 22.22.2. No global/runtime/dependency changes. Existing Vercel settings: Node 22.x, Next.js, `pnpm install --frozen-lockfile`, `pnpm build`.
- Installed CLI help confirms `deploy --prod --skip-domain` disables automatic promotion/aliasing. Use explicit project and scope, non-interactive JSON output and no-wait; do not use logs, pull, env, link, promote or alias commands.
- This is a remote production-target build, not a local `next build`; leave the local preview and its output undisturbed. Prior exact-source checks remain 103 unit/component and 111 Chromium passes. New evidence will be the remote build and staged-deployment validation, not an invented rerun of the local gates.

## Validation plan

Confirm READY, production target, no production aliases and unchanged live deployment/domains/protection. Check public home, four cases and privacy in ES/EN; metadata, canonicals, reciprocal language alternates, indexability, social images and sitemap; preserved blog/legal/image routes; unknown and portfolio-draft 404s. Exercise browser navigation/focus/menu/language at desktop, tablet and mobile sizes through existing authenticated access. Inspect only rendered/public responses and allowlisted metadata, no browser storage or raw logs. Analytics script availability is not proof of dashboard receipt.

Promotion remains a separate explicit approval for the exact validated staged deployment. The rollback target remains the existing live deployment, subject to reconfirmation at release.

## Outcome

### Build

- Deployment: `dpl_7BJWm3t6YUEEmeraEv9nmsXHfJ5p`.
- URL: [Spanish staged candidate](https://juliovela-enoyfvvef-raw-codes-projects.vercel.app/) · [English staged candidate](https://juliovela-enoyfvvef-raw-codes-projects.vercel.app/en).
- Target: `production`; state: READY; framework: Next.js. Time from building to ready: 87.836 seconds, from deployment metadata (not a user-perceived performance measurement).
- Source remains the 145-file checkpoint fingerprint above. No application file changed before or after the build. Base Git HEAD remains `aff2f64bc55920a67b6fcd0731da7a208c8d7a56`; the candidate includes uncommitted work and is not represented by HEAD alone.
- `deploy --dry --json` matched every manifest path and the byte total before upload. Executed once: `deploy --prod --skip-domain --project juliovela-com --scope raw-codes-projects --non-interactive --no-wait --format json`, from the isolated restored source. `inspect --wait --json` confirmed completion. No logs were requested.

### Remote validation

- 43 distinct routes/resources checked with authenticated GETs. The first checker passed 41 and incorrectly rejected both home pages because it required a trailing slash in the Spanish root alternate URL. A focused rerun normalizing equivalent root URLs passed both homes and verified exact `es`, `en`, `x-default` mappings. This was a checker assumption, not an application correction; there are no unresolved route-check failures.
- All 12 public portfolio documents (home, four cases, privacy in ES/EN): 200, correct HTML language, one H1, titles, canonical production URLs, three language alternates, social URLs and no draft navigation links. Application robots metadata is `index, follow`.
- All 12 portfolio social images: 200, PNG, 1200 × 630. Icon/Apple icon, robots, sitemap (17 canonical entries, no drafts), both blog indexes/articles, disclosures, legacy root/article Open Graph images and Vercel Analytics script return 200. Five portfolio draft/page/image paths and two unknown cases correctly return 404.
- The unique staged URL returns the platform `X-Robots-Tag: noindex`, while application metadata is indexable. This is not proof that the public domain will be indexable: recheck headers and HTML on the actual canonical domain after a separately approved promotion. Vercel documents its platform header behavior in [response headers](https://vercel.com/docs/headers/response-headers). Do not remove protection or manually assign domains to bypass this check.
- Browser: existing authenticated access worked without reading cookies/storage or introducing new authentication secrets. All 24 case-entry/return flows passed: four projects × ES/EN × 1440×900, 820×1180, 390×844. Case heading received focus and return restored the correct project card. No horizontal overflow or broken images in those views.
- Screenshots of all six home viewport/language combinations were inspected. Brand, glass illustration and layout are retained. Entry motion was observed, with assembled states after entry; no new timing benchmark or reduced-motion test is claimed (those remain covered by the prior exact-source suite).
- Mobile overlay opened and closed with Escape, restoring focus to its trigger; heading position and scroll were unchanged across open/close. Choosing Experience/Contact closed the menu and focused the requested section. ES/EN home and privacy language switches, privacy heading focus, return to contact and return home passed. Viewport override was reset afterward.
- The Vercel Analytics script responds, but actual aggregate dashboard receipt is not established by this test. No synthetic events or message submissions were sent. Google Analytics remains deferred.

### No traffic switch

- Authoritative assigned-alias query for the new deployment returned an empty list. The deployment summary includes an intended stable alias even with `--skip-domain`; that summary is not evidence of a completed assignment.
- Each existing alias was resolved separately after the build: `juliovela.com`, `www.juliovela.com`, `juliovela-com.vercel.app`, `juliovela-com-raw-codes-projects.vercel.app` and `juliovela-com-git-main-raw-codes-projects.vercel.app` all still point to `dpl_HEEARiZzRij7XMTXuFXK9cHePNhm`.
- Project domain list and SSO protection are identical before/after. No promotion, rollback, alias/domain/DNS mutation, Git publication or control-plane edit occurred. The old production deployment remains the rollback baseline.
- Unauthenticated GET to the staged home returns 302 to `vercel.com/sso-api`; authenticated browser/CLI access succeeds. Only status and redirect host/path were inspected, not cookies or redirect query parameters.

### Handoff and remaining approval

- Files created: this decision record; isolated temporary source extraction outside the repository. Updated: status pointer in decision 0023. Existing archive/manifest, source, config, lockfiles and local preview are unchanged.
- Commands: project runtime activation, Node/hash/archive verification, existing CLI help/project inspect/dry-run/deploy/inspect/curl, read-only Vercel project/deployment/alias queries, Git whitespace/status and documentation checks. No local install/build/gate rerun; remote build validation and browser/HTTP checks are the new evidence.
- The first dry-run could not reach Vercel from the restricted shell; it succeeded with authorized network access before the single deployment request. Final documentation checks cover relative links, whitespace, no absolute local paths and unchanged source fingerprint. These do not replace the prior application test suite.
- Git remains dirty on `codex/migration-docs-2026-08`, preserving prior work. No stage/commit/tag/push. Possible later documentation commit subject: `docs: record validated staged portfolio production build`; this is not a recommendation to commit unvalidated unrelated work.
- Ready for a separate decision to promote this exact staged deployment. Obtain explicit traffic-switch authorization and rollback scope first. Then verify public-domain access/indexability, `www` behavior, social URLs and actual Vercel receipt. Safari approval is user-reported on the prior identical-source Preview, not a fresh physical Safari execution on this URL.
