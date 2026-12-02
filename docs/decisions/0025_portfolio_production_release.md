# Portfolio production release

Date: 2026-12-02 (America/New_York). Status: promoted to production; public verification passed; rollback not required.

## Authorization

Julio explicitly authorized promoting the validated staged candidate to production, verifying ES/EN, SEO and Analytics, and rolling back to the previous deployment if a critical check fails. DNS changes remain prohibited.

- Candidate: `dpl_7BJWm3t6YUEEmeraEv9nmsXHfJ5p`, production target, READY, validated in [0024](0024_portfolio_staged_production.md).
- Rollback target: `dpl_HEEARiZzRij7XMTXuFXK9cHePNhm`, READY, still serving `juliovela.com` at the preflight check. Follow [0023](0023_portfolio_release_checkpoint_rollback.md).
- Team/project: `raw-codes-projects` / `juliovela-com` (`team_hMbwDAAKaZtYIBzBwf9sSDwg` / `prj_yJPZyr9KllTSFRqyyAC86SKq3BDW`).
- All 145 source files still match checkpoint SHA-256 `fd59b332b73a3d27e79769eb02d9c51dc67a48f0b4f2d297c444060b9b50ab86`. Promote the existing artifact; do not rebuild or upload new source.
- Privacy notice approved in 0023; Safari Preview accepted by Julio in 0024. No new source, tracking features, GA4, blog/LinkedIn content publication, Git commits/pushes, credentials/environment access or raw logs. Audit/backup pauses and central audit-control boundaries remain unchanged.

## Critical checks and recovery

Confirm correct production deployment/domain assignment; unauthenticated ES/EN home, cases and privacy; no production-wide noindex/authentication; preserved blog/legal/social routes; draft exclusion; functional navigation/menu/language and no materially incorrect privacy/tracking behavior. A confirmed critical failure triggers the authorized rollback to the exact previous deployment, followed by original-site smoke checks. Recheck a suspicious transport/test-harness result before declaring an application defect. Delayed aggregate Analytics reporting alone is not a critical site failure.

Use public HTTP/browser checks and bounded aggregate Analytics queries. Do not submit synthetic Analytics payloads or inspect individual sessions, cookies, storage, secrets or raw provider logs. Report script delivery separately from dashboard receipt. No DNS, protection, domain-list or unrelated settings changes.

## Outcome

### Promotion and rollback readiness

- Promoted the existing candidate once through Vercel's promotion API at approximately 13:57 ET (18:57 UTC). No new upload, build or source modification was performed.
- Live: [Spanish](https://juliovela.com/) and [English](https://juliovela.com/en). Independent alias resolution confirms the candidate serves `juliovela.com`, `www.juliovela.com`, `juliovela-com.vercel.app` and `juliovela-com-raw-codes-projects.vercel.app`.
- The branch-specific alias `juliovela-com-git-main-raw-codes-projects.vercel.app` remains on the previous deployment. This was not manually reassigned: the promotion concerns production, not a Git branch update.
- The previous READY deployment remains available as the exact rollback target. No confirmed critical failure occurred and no rollback was requested or executed.
- No DNS, protection or unrelated configuration was changed. Protection remains `all_except_custom_domains`.

### Spanish, English and responsive navigation

- Public-browser checks passed all 24 case-entry/return flows: four projects, both languages, desktop 1440×900, tablet 820×1180 and mobile 390×844. Opening a case focused its heading; returning focused its originating project card. No horizontal overflow or broken images were found in these views.
- Visually inspected screenshots of ES desktop, EN tablet and EN mobile home. The approved brand, glass illustration and composition remain present. No new motion timing benchmark or reduced-motion test is claimed; those remain covered by the earlier identical-source suite.
- Language switching, privacy navigation/heading focus, return to contact, mobile menu opening, Escape/focus return, section selection/overlay closure and return home passed. The viewport override was reset and the public site left open for Julio.
- Safari remains Julio's accepted Preview review, not a new agent-run Safari production test.

### Public HTTP and SEO

- 46/46 unauthenticated checks passed, with no failed checks: 12 public portfolio documents, 12 social images, 12 supporting/legacy resources, seven expected 404s and three `www` redirects.
- All ES/EN home, case and privacy documents return 200 with correct language, one H1, title/description, canonical production URL, exact reciprocal `es`/`en`/`x-default` alternates and social image URL. HTML robots is `index, follow`; public-domain responses do not carry `noindex`. No draft navigation links were found.
- All 12 social cards return PNG at 1200×630. Robots, sitemap (17 production entries, no drafts), icons, existing blog indexes/articles, disclosures and legacy Open Graph images respond correctly. Portfolio draft paths and unknown cases return 404. `www` redirects retain the tested paths on the canonical apex domain.
- These checks establish technical accessibility/indexability, not actual Google indexing, rankings or Search Console processing.

### Vercel Analytics

- The Analytics script is delivered. The rendered SDK script uses the rewritten path `/c5ddb93e22fb2d54/script.js` and identifies `@vercel/analytics/next` 2.0.1; looking only for the conventional path would incorrectly miss it. The conventional script endpoint also responds successfully.
- Actual aggregate receipt was confirmed in the Vercel dashboard with Production, Last 24 Hours and hostname `juliovela.com` selected. Snapshot: one visitor and 56 pageviews; received pages included `/`, `/en`, all four English case routes and `/privacidad`.
- These aggregates include verification traffic. They are not a claim of organic traffic or exactly 56 new post-release visits. No individual sessions or event payloads were inspected, and no synthetic event submissions were made.
- The connected pageview-count API returned 404; the authenticated dashboard provided the receipt evidence instead. No Analytics configuration was changed. Custom events are not configured and Google Analytics remains deferred.

### Handoff

- Files created: this release record. Updated: historical-status pointer in decision 0024. No application, configuration, lockfile, source checkpoint or archive changes.
- Commands/actions: project-local runtime activation; checkpoint SHA-256 verification; installed Vercel CLI help; bounded deployment/project/alias metadata; one promotion request; public curl/Node/jsdom verification; browser interaction and aggregate dashboard review; documentation checks and `git diff --check` / `git status --short --branch`.
- No install or local build/gate rerun: the existing frozen artifact was promoted. The prior 103 unit/component and 111 Chromium passes remain previous exact-source evidence, not tests rerun during this release.
- Git remains dirty on `codex/migration-docs-2026-08`, HEAD `aff2f64bc55920a67b6fcd0731da7a208c8d7a56`, preserving the uncommitted portfolio and documentation work. No stage, commit, tag or push. The released source is identified by the checkpoint fingerprint, not HEAD alone.
- Assumptions/limits: reuse the approved frozen candidate; user-reported Safari acceptance retains its original scope; Analytics aggregates include review traffic. No remaining critical issue was observed in the specified checks. Ongoing search indexing and real-world traffic are not guaranteed by release validation.
- Suggested later documentation commit subject: `docs: record portfolio production release and verification`. Do not bundle or commit unrelated work without review. Audit and backup pauses remain unchanged; central audit-control documents were not edited.
