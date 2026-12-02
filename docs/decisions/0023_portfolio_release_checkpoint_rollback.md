# Portfolio release checkpoint, privacy approval and rollback plan

Date: 2026-12-02 (America/New_York).
Status: privacy copy approved; local checkpoint prepared; production release NOT authorized.

Subsequent status: [0024](0024_portfolio_staged_production.md) records Julio's satisfactory Safari Preview review and authorization to prepare/validate a staged production build only. Traffic switching and DNS changes remain unauthorized.

Later release: [0025](0025_portfolio_production_release.md) records the separately authorized promotion, successful public checks and unchanged rollback target. The restrictions and baseline below describe the earlier checkpoint stage; they do not supersede that later authorization. Local Git consolidation is recorded in [0026](0026_portfolio_git_checkpoint.md).

## Authorization and boundaries

Julio approved the existing Spanish and English public privacy notice in the reviewed Preview and requested a checkpoint and production rollback plan. His instruction: “Aprobemos el aviso de privacidad y prepara el checkpoint y el plan de rollback para producción. Safari lo reviso yo en el Preview. Todavía no publiques ni cambies DNS.”

- Approval applies to `getPortfolioPrivacyCopy(locale, "public")` in `src/lib/portfolio-privacy.ts`, surfaced at `/privacidad` and `/privacy`, with the exact file hash in the manifest below. It does not approve future changes, new tracking, or new data-collection features.
- Content status: **approved, not published**. Historical draft comments and prior decision records are retained; this record supersedes their pending-approval status for this exact public privacy copy only. This records Julio's content approval, not a legal compliance certification.
- Safari: assigned to Julio on the protected Preview, still pending until he reports results. Earlier plans to review it after launch are superseded.
- No application/configuration changes, production build/deployment/promotion, domain/DNS/protection changes, Git stage/commit/tag/push, PR/merge/rebase, environment/credential inspection, raw provider logs, or provider payload archival are authorized by this preparation.
- Google Analytics and custom events remain deferred. Daily Personal Project Audit and the encrypted external backup stay paused. The old workstation remains a user-reported rollback resource, not checked here. `project-audit-contexts` remains untouched and is still the central cross-project control.

## Checkpoint identity

| Item | Frozen reference |
| --- | --- |
| Checkpoint | `portfolio-2026-12-02-fd59b332b73a` |
| Manifest | [Relative-path file manifest](../checkpoints/portfolio-2026-12-02.manifest.json) |
| Local recovery archive | `out/checkpoints/portfolio-2026-12-02-fd59b332b73a.tar.gz` (ignored by Git) |
| Archive SHA-256 | `05934f766c550069dc35246f48d9d1043e123d5e712146e9002700ccab70898c` |
| Source SHA-256 | `fd59b332b73a3d27e79769eb02d9c51dc67a48f0b4f2d297c444060b9b50ab86` |
| Source inventory | 145 regular files; 6,100,661 uncompressed bytes |
| Branch / base HEAD | `codex/migration-docs-2026-08` / `aff2f64bc55920a67b6fcd0731da7a208c8d7a56` |
| Preview deployment | `dpl_92f2Cxd9zD9WbEH8VDhgArhMUWRb`, READY, non-production |
| Preview | [ES](https://juliovela-g62klrzwe-raw-codes-projects.vercel.app/) · [EN](https://juliovela-g62klrzwe-raw-codes-projects.vercel.app/en) |

The checkpoint is the uncommitted source snapshot uploaded in [0022](0022_portfolio_animation_preview.md), **not base HEAD alone**. Every packaged file was compared byte-for-byte with the current checkout before archiving. Fingerprint calculation: lexically sorted relative paths; for each, hash UTF-8 path, one NUL byte, then raw contents. The manifest also records each file's SHA-256 and length.

This is a recoverable, content-addressed deployment-source checkpoint, not a Git commit/tag, full repository backup or prebuilt production artifact. It excludes internal docs, editorial drafts/prompts, environment files, authentication, dependencies, generated output and Git history. It preserves exactly the earlier upload inventory. The new approval/plan and manifest live separately under `docs/`. Toolchain remains mise 2026.8.1, Node 22.22.2 and pnpm 10.33.4; activation is `source ../activate.zsh` from the project root, with project commands through `mise exec -- pnpm ...`.

The archive is local-only, unencrypted and Git-ignored: it contains allowlisted application source/assets, not secrets. Do not remove `out/checkpoints` during cleanup. It is not the paused encrypted external backup and does not protect against loss of this workstation. A later Git checkpoint or external copy requires separate scope/authorization.

## Verified production recovery target

Read-only Vercel metadata checked on this date:

- Team: `raw-codes-projects` / `team_hMbwDAAKaZtYIBzBwf9sSDwg`.
- Project: `juliovela-com` / `prj_yJPZyr9KllTSFRqyyAC86SKq3BDW`.
- Current production: `dpl_HEEARiZzRij7XMTXuFXK9cHePNhm`, READY, target `production`.
- Deployment URL: `https://juliovela-7vterscn0-raw-codes-projects.vercel.app`.
- Reported aliases: `juliovela.com`, `www.juliovela.com`, `juliovela-com.vercel.app`, `juliovela-com-raw-codes-projects.vercel.app`, `juliovela-com-git-main-raw-codes-projects.vercel.app`.
- Latest production listing matches this target. The protected portfolio Preview has no production aliases.

This identifies a production recovery target, not a performed recovery drill or an indefinite availability guarantee. Immediately before release, recheck identity, health, retention, rollback eligibility and operator permission. If production changed, stop and refresh the baseline instead of reverting to a stale target. Do not delete this deployment.

## Release gates — all future operations require authorization

1. Julio completes Safari review in the Preview (iPhone/iPad as available): first load/reload, glass appearance and stagger, scroll reversal, portrait/landscape, fullscreen menu, case return and ES/EN. Record device/browser and result; do not label Chromium emulation as Safari.
2. Recheck source and approved privacy hashes against the manifest. Any source drift needs review and applicable gates; preserve unrelated working-copy changes. A future Git consolidation must include intended additions, relocations and deletions, not only tracked diffs. Never deploy base HEAD as if it contained the portfolio.
3. Obtain explicit authorization for a **staged production build without assigning production domains**. Build from the frozen source using the existing project/team and production environment. Do not relink the project, fetch secrets, disable protection or change DNS. Verify installed CLI help/options immediately before execution; no command is executed by this plan.
4. Validate that new production-target build before switching traffic: READY; correct ES/EN content; valid home, four cases and privacy per language; existing blog/legal and legacy image routes preserved; unknown cases and portfolio draft routes return 404; links/focus/menu/animation; social images; canonical/hreflang; sitemap without drafts; indexable public metadata; no accidental authentication on intended public domains. A protected staging URL may still have platform-level indexing protection; distinguish that from application metadata.
5. Obtain explicit approval naming the tested production deployment to receive traffic, plus the recovery target and authorization for rollback if a listed critical check fails. Until granted, neither promotion nor rollback is permitted. No DNS change is expected; serving-domain assignment changes within Vercel are nevertheless production mutations.
6. After an authorized promotion, verify the same deployment now owns the intended domains. Run public-domain smoke checks and confirm actual Vercel Analytics receipt using approved aggregate reporting, not raw logs/payloads or synthetic event submission. Lack of Analytics receipt alone is not proof of a site outage. Search Console/indexing requests require their own scope; do not perform them automatically.

Important: the current Preview deliberately emits `noindex`; its source chooses indexability using the deployment environment. Do not attach the production domains directly to the Preview artifact. The Vercel deployment skill and [promotion documentation](https://vercel.com/docs/deployments/promoting-a-deployment) distinguish rebuilding a Preview for production from promoting a previously tested staged production build. This plan chooses the latter so the production-target artifact can be checked before traffic moves.

## Production rollback runbook — prepared, NOT executed

**Trigger candidates:** sustained 5xx/blank home; broken ES/EN or critical case/navigation routes; mobile menu trapping visitors; unintentionally exposed drafts/private content; materially incorrect privacy/tracking behavior; wrong domain binding or production-wide accidental `noindex`. Stop rollout on these findings. An isolated aesthetic preference or delayed Analytics reporting should be triaged, not trigger an automatic rollback.

**Owner and approval:** Julio authorizes the production mutation; the authorized operator performs it. This document grants neither automatic rollback authority nor permission to modify DNS.

1. Record the failing deployment ID, affected URL, expected/observed behavior and time without secrets/raw logs. Confirm current team/project and that no promotion/rollback is still running. Do not run competing mutations.
2. Reconfirm that the target above is the last approved stable production version and available/eligible. If it differs or is unavailable, stop for direction; do not guess another deployment, use `git reset --hard`, redeploy current dirty source, or change DNS.
3. With explicit authorization, open the project's **Instant Rollback** action, select `dpl_HEEARiZzRij7XMTXuFXK9cHePNhm`, inspect the exact domains and confirm. An authenticated existing CLI may be used instead only after verifying its documented syntax and exact scope/target. No global installation or credentials in command arguments.
4. Wait for completion, then confirm production aliases point to that deployment and the original site's home, blog/article, privacy, disclosures, robots, sitemap and legacy social images respond as expected. The old site need not contain the new portfolio-only `/en` and case routes; their removal is an expected rollback tradeoff, not a reason to claim recovery failed.
5. Report recovery evidence and preserve both the failed deployment and the local checkpoint for investigation. Do not purge deployments/caches or make a corrective release without new authorization.
6. Check Vercel's post-rollback state: auto-assignment of production domains is disabled by Instant Rollback. Do not silently re-enable it or promote again. Plan a separately approved fixed release and verify domains before normal deployment behavior resumes.

Rollback restores a deployed build; it does not restore external services/data or perform a database rollback. No data migration, new backend or DNS change is part of this portfolio release plan. [Vercel Instant Rollback documentation](https://vercel.com/docs/instant-rollback) describes eligibility, environment/build behavior and disabled auto-assignment; these must be rechecked at execution time.

## Local source recovery, separate from production rollback

- Verify archive checksum against the manifest and inspect member paths first; accept only listed relative regular files, no absolute paths, traversal or symlinks.
- Extract into a **new empty temporary directory**, never over the current working tree. Recompute each file hash, total inventory and aggregate fingerprint; stop on any mismatch.
- This restores the deployment-source subset for comparison/rebuild. It does not restore docs/history/runtime installation/dependencies or recreate a Git commit. Do not install/build/deploy as an automatic continuation of extraction.
- Compare a recovered copy with the workspace; request a separately scoped restore before replacing anything. Preserve the current work and previous workstation.

## Evidence and handoff

- Prior exact-source validation: [0021](0021_portfolio_overlapping_entrance.md), `check:live`, `check:final`, `check:all`: 103 unit/component tests and 111 Chromium tests, lint/type/content/build passed. Not rerun for this documentation/artifact-only task.
- Prior Preview review in this chat: ES/EN at desktop/tablet/mobile; all four case-return flows; mobile menu and focus; 36 HTTP checks, zero failures. These are earlier results, not new Safari evidence.
- This task: source equality and fingerprint verified; archive and manifest created; production/Preview metadata inspected read-only. Archive SHA-256 passed; all 145 files were extracted into a new temporary directory and matched their individual hashes, the 6,100,661-byte total, the aggregate source fingerprint and the current checkout. This tests local source recovery, not a live production rollback. The temporary verification copy was retained without overwriting the workspace.
- Documentation checks passed: JSON parsing, four relative Markdown links, no absolute local paths, no trailing whitespace, `git diff --check`, `git status --short --branch`, unchanged HEAD, and `git check-ignore` for the archive. Commands used isolated Node for hashing/comparison, `tar` for archive creation/listing/extraction and read-only Git/Vercel inspection. No application gates/build/install were rerun because application/configuration source did not change; no new full-suite pass is claimed.
- New files: this decision, the manifest, and the ignored local archive. Updated: pointer in decision 0022. No app, tests, config, privacy wording or lockfile changes.
- Git: existing dirty working copy preserved on `codex/migration-docs-2026-08`; base HEAD unchanged, no stage/commit/tag/push. No commit is recommended as ready without separately authorized consolidation and applicable validation. Possible future documentation commit subject: `docs: record privacy approval and portfolio release checkpoint`.
- Residual risk: uncommitted work, local-only archive, pending physical Safari, future production build/verification and explicit launch authorization. Privacy content approval does not authorize publication.
