# Favicon staged production build

Date: 2026-12-02 (America/New_York). Status: staged production build READY and validated. No traffic switch authorized or performed.

Subsequent status: Julio separately authorized promotion and critical-failure rollback. The release and public-domain checks are recorded in [0030](0030_favicon_production_release.md). The scope below describes the earlier staging step.

## Scope and baseline

Julio authorized preparing and validating the production build of the favicon correction, without changing traffic or DNS and without a Git push. Follow the staged-production method in [0024](0024_portfolio_staged_production.md), using the source already verified in [0028](0028_favicon_vercel_preview.md).

- Source correction commit: `0c799d6693e0843b3ac653d41a6250bb6ebbf40b`. Current HEAD `11a8bba976d9e3c441b67324181e2771e430ce16` adds documentation only.
- Project/team verified: `juliovela-com` / `prj_yJPZyr9KllTSFRqyyAC86SKq3BDW`, `raw-codes-projects` / `team_hMbwDAAKaZtYIBzBwf9sSDwg`.
- Live baseline: `dpl_7BJWm3t6YUEEmeraEv9nmsXHfJ5p` serves apex, www and both stable Vercel aliases. The git-main alias remains on `dpl_HEEARiZzRij7XMTXuFXK9cHePNhm`; preserve that separate mapping.
- Attached domains: `juliovela.com`, `www.juliovela.com`, `juliovela-com.vercel.app`. Deployment protection: `all_except_custom_domains`.
- Isolated upload: the original 145-file allowlist plus `tests/browser/favicon.spec.ts`, exported from the correction commit. Expected 146 files, 6,104,010 bytes; SHA-256 of sorted relative paths + NUL + file contents: `18bddc09cbe301ef9609af05ce840540f7ee5a78ec5d9fa5be5e149a02fdb543`.
- Installed CLI 58.9.0 under project Node 22.22.2. Use `deploy --prod --skip-domain` with explicit project/team after project inspection and exact dry-run inventory comparison.

## Validation and boundaries

Confirm READY and production target; test ES/EN pages, metadata, versioned favicon bytes and draft exclusion through existing authenticated access. Check that the staged deployment has no assigned aliases and live aliases, domains and protection remain unchanged.

The exact application source already passed check:final/check:all (104 unit/component and 116 Chromium tests) before its commit. This task adds remote production-build verification, not an invented local gate rerun. Leave the active local preview undisturbed. No application/configuration changes, environment pulls, secret inspection, raw provider logs, protection changes, promotion, push or DNS changes. Promotion requires separate authorization; the live portfolio above is the immediate rollback baseline for a future approved favicon release.

## Outcome

### Build and source

- Deployment: `dpl_Bvg2aM8Wk2YoJjx6MXai38FYPttc`; [Spanish candidate](https://juliovela-jq0xrdlxs-raw-codes-projects.vercel.app/) · [English candidate](https://juliovela-jq0xrdlxs-raw-codes-projects.vercel.app/en).
- Target `production`, READY, Next.js. Build-to-ready duration: 64.58 seconds from metadata, not a visitor performance measurement.
- Exported the exact allowlist from commit `0c799d6` into a new isolated temporary directory. All 146 files match the checkout; byte count and aggregate fingerprint match the verified Preview above. Internal documentation, editorial drafts, environment files, credentials, dependencies and generated output were excluded.
- Installed CLI help confirms `--skip-domain` disables automatic promotion/aliasing. CLI project inspection verified project ID, team, Node 22.x, Next.js, frozen-lockfile install and `pnpm build`. Dry-run paths and byte total matched exactly.
- Created one deployment with `deploy --prod --skip-domain --project juliovela-com --scope raw-codes-projects --non-interactive --no-wait --format json`, plus non-secret source commit/fingerprint metadata. `inspect --wait --json` and deployment metadata both confirmed READY and production target. No provider logs were read.
- The initial project inspection could not complete inside the restricted shell; rerunning with approved network access succeeded before upload. No repeated deployment or application change was needed.

### Remote checks

- 21/21 authenticated HTTP checks passed: 14 ES/EN home, case, privacy and blog pages; versioned and legacy SVG; Apple icon; Vercel Analytics script; three guarded draft paths.
- All 14 documents: HTTP 200, expected HTML language, one H1 and exactly two icon/shortcut declarations using `/icon.svg?v=63151849dd76`. All 12 portfolio documents also have correct canonical production URLs, three language-alternate entries and `index, follow` application metadata.
- The protected unique deployment URL retains platform `X-Robots-Tag: noindex`. This is expected for staging, not evidence of public-domain indexability after a future promotion. Recheck the canonical domain only after separately approved traffic switching.
- Both SVG URLs serve the byte-identical approved icon with SVG content type. Apple icon and Analytics script return 200 with expected content types. The three draft paths correctly return 404. Analytics script availability does not establish dashboard receipt; no new tracking or synthetic events were configured.
- Browser smoke: existing authenticated access worked; ES → EN, reload, and EN → ES retained the versioned declarations. Visually inspected the served SVG and confirmed the three approved pastel Raw Code strokes. Left the Spanish candidate tab available; closed the temporary SVG tab. No browser-storage inspection or cache clearing.
- These checks validate the candidate's resource and metadata, not the favicon cache of Julio's existing normal-browser production tab. The canonical production site still uses its earlier build until separate promotion approval. No new physical Safari or full responsive-layout audit is claimed for this favicon-only staging task.

### Traffic and handoff

- Authoritative assigned-alias query for this candidate returned an empty list. All five baseline alias mappings remain identical; apex and www still serve `dpl_7BJWm3t6YUEEmeraEv9nmsXHfJ5p`. Attached domains and protection are unchanged.
- Created: this decision record and the isolated upload snapshot outside the repository. Updated application/configuration files: none. Local preview was not stopped or rebuilt. No Git stage/commit/push, promotion, rollback, DNS/domain/protection mutation, dependency or global-runtime change.
- Commands/actions: Git/source comparison and archive export; source hashing; CLI help, project inspect, dry-run, staged deploy, completion inspect and authenticated curl; browser smoke; read-only deployment/alias/domain/protection checks; final documentation/whitespace/source checks.
- Git: `codex/migration-docs-2026-08`, HEAD `11a8bba`, ahead 3 of the locally recorded upstream; this record is the only untracked change. No remote Git refresh is claimed. Suggested later documentation commit: `docs: record validated staged favicon production build`.
- Next boundary: obtain explicit approval to promote this exact READY production candidate and agree rollback scope. Current live portfolio deployment is the immediate rollback baseline; preserve the older original-site checkpoint as historical evidence. Until approval, public traffic stays unchanged.
