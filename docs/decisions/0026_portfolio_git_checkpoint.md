# Published portfolio Git consolidation

Date: 2026-12-02 (America/New_York). Status: reviewed and validated for the local portfolio commit; no push or deployment.

## Authorization and scope

Julio requested review and preparation of a local commit of the published portfolio, including deployment and rollback documentation, with no push or further deployment. He separately authorized stopping the local preview for the required checks and restarting it afterward. Production is not involved in these checks.

- Consolidate the ES/EN portfolio, approved project assets, routing relocations, compatibility handlers, metadata, Analytics guard and tests already present in the frozen release source.
- Include the implementation decision trail, [release manifest](../checkpoints/portfolio-2026-12-02.manifest.json), [rollback runbook](0023_portfolio_release_checkpoint_rollback.md), [staged build](0024_portfolio_staged_production.md) and [production verification](0025_portfolio_production_release.md).
- Include the previously approved project-local `emil-design-eng` installation, its provenance lockfile and the existing AGENTS.md reference. Do not alter upstream skill content or install siblings.
- Preserve the ignored local recovery archive. Exclude generated output, dependencies, local provider state, environment files, secrets and temporary validation artifacts. Do not read restricted files to inspect or redact them.
- No application/design/content change, new dependency, Git push, remote refresh, PR/merge/rebase/tag, deployment, DNS or production mutation. Audit and encrypted-backup pauses remain unchanged; `project-audit-contexts` is outside scope.

## Review

- Starting branch: `codex/migration-docs-2026-08`; base HEAD `aff2f64bc55920a67b6fcd0731da7a208c8d7a56`; index initially empty. All 145 deployment-source files match the frozen manifest, with no source drift.
- Pending inventory before this record: 133 paths, including 24 documentation/manifest paths. Remaining changes are release source, tracked route removals paired with replacements, and three skill-governance files. No unrelated pending work was identified in that inventory.
- Nine removed routes/assets have byte-identical preserved counterparts. Other replacements cover shared document/Analytics handling, blog/disclosure home-link behavior and explicit legacy image routes. Route groups preserve the existing blog/legal URLs.
- Checked locale and public/draft destination helpers, production metadata, draft guards, mobile dialog focus/scroll handling, project return focus and glass entrance cleanup/reduced-motion handling. Preserve the approved design rather than introduce new visual changes during consolidation.

| Before | After | Why |
| --- | --- | --- |
| Approved UI source exists only in the working copy and release checkpoint | Same UI source, covered by the existing interaction tests, included in the local commit | Preserve the published behavior and establish Git provenance without redesign |
| Deployment and rollback evidence is uncommitted | Include the existing evidence and a current status pointer | Keep the release and recovery instructions discoverable together |

`emil-design-eng` was used as complementary interaction-review guidance. This is source/test review, not a new visual browser audit; live responsive verification remains recorded in 0025.

## Validation and outcome

- Fresh `mise exec -- pnpm check:final` and `mise exec -- pnpm check:all` passed. Results: lint without warnings/errors, typecheck, 103 unit/component tests, content validation, production builds with 33 generated entries and 111 Chromium browser tests. Entries include metadata/assets, not 33 public content pages.
- Browser coverage includes ES/EN, responsive layouts, keyboard order, mobile dialog, project return focus, glass entrance/scroll/reduced motion, public metadata, share images, preserved routes and local Analytics exclusion. These are local automated checks, not a new production or physical Safari audit.
- Existing non-blocking notices: stale Browserslist data and terminal color-environment conflict. No dependency update was made during consolidation.
- Staged review recognized 13 relocations rather than accidental route deletions. No unexpected source drift was found. One extra blank line at the end of decision 0006 was removed after the staged whitespace check caught it; no wording or application source changed.
- Bounded checks of pending text found no matching private-key/provider-token/credential-URL patterns, no excluded paths and no absolute local paths in the new documentation. This is not a comprehensive security audit. Relative documentation links resolve; generated build/test outputs and the recovery archive remain ignored.
- After all build/test commands completed, restarted `mise exec -- pnpm start:local` on loopback port 19100 under Julio's approval. ES and EN homes respond successfully with the correct HTML languages. No `next dev` process shared build output during validation.

## Handoff

- New in this consolidation step: this record. Updated: later-status pointer in decision 0023 and EOF whitespace in 0006. The commit also consolidates the previously pending source, tests, assets, skill integration and decision records; the frozen manifest/archive are unchanged.
- Commands: project-local runtime activation; read-only Git inventory/diffs; allowlisted checkpoint/hash and documentation checks; explicit-path staging; `mise exec -- pnpm check:final`; `mise exec -- pnpm check:all`; approved preview stop/restart; localhost HTTP smoke; staged and unstaged `git diff --check`; `git status --short --branch`; local Git commit only after all required checks pass.
- Commit subject: `feat: consolidate published bilingual portfolio and release runbook`. Obtain the resulting ID from Git; do not rewrite the frozen manifest to embed it. The manifest's old HEAD and unpublished status are historical checkpoint facts, superseded operationally by 0025 and this record.
- Scope assumption: a local commit of the published portfolio includes its already-approved skill/governance support and full implementation/release documentation. It does not authorize remote publication or any additional deployment.
- Remaining risks: a local commit is not an external backup; no remote fetch/push is performed, so ahead/behind is relative to the locally recorded upstream. Google indexing and production traffic are separate from these checks. Keep the earlier deployment and ignored recovery archive available; rollback remains an explicit, separately scoped production operation.

## Follow-up: existing browser tab retains the old icon

During consolidation Julio supplied a screenshot showing the previous favicon in an existing browser tab. Read-only public checks confirmed that ES and EN HTML both declare `/icon.svg` for icon/shortcut and `/apple-icon` for touch icons. The live SVG returns 200 and is byte-identical to the frozen Raw Code pastel asset (`#F2CCD1`, `#E8A1A9`, `#DB6E7B`); `/favicon.ico` returns 404 and is not declared by these pages.

The SVG response uses `Cache-Control: public, immutable, no-transform, max-age=31536000` while its declared URL is unchanged from the earlier identity. A retained browser favicon cache is therefore a likely explanation, not a browser-storage finding: no cache database, cookies or storage were inspected. The old icon was not reproduced as the current public SVG response.

Recommended separate correction: version the icon URL using an asset revision or content fingerprint so existing clients request the new asset; review and validate the metadata change before any separately authorized deployment. No code/metadata change, cache purge, browser-data clearing or redeployment is part of this commit. This follow-up does not change the released-source fingerprint.
