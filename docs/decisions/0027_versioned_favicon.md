# Versioned favicon URL — local correction

Date: 2026-12-02 (America/New_York). Status: implemented and validated locally; preview restarted; not committed or deployed.

Subsequent status: [0028](0028_favicon_vercel_preview.md) records the separately authorized local correction commit and protected Vercel Preview. The scope and results below describe the preceding local-only step; production remains unchanged.

## Scope and rationale

Julio authorized correcting and validating the favicon URL locally, with preview stop/restart if needed, but no push or deployment. The published portfolio is checkpointed in local commit `d475a60`; this correction is a separate, unpublished change.

The read-only diagnosis in [0026](0026_portfolio_git_checkpoint.md) found that production serves the approved Raw Code pastel SVG at `/icon.svg`, but declares the unchanged URL with an immutable one-year response cache. Julio's existing tab still showed the prior identity. Browser cache retention is a likely explanation, not a direct inspection of browser storage.

Version both `icon` and `shortcut` metadata URLs using a short SHA-256 fingerprint of the existing SVG. Keep the asset itself, Apple touch icon, layout, copy, Analytics, SEO canonicals and production configuration unchanged. A unit regression check must fail if the asset changes without a matching URL revision. Public browser checks must verify the rendered ES/EN declarations, versioned resource delivery and absence of an unversioned favicon declaration.

No dependencies, global runtime changes, cache purge, browser-data clearing, credentials/environment-file access, new Git commit, remote Git action, DNS or deployment. Keep the release manifest immutable: it identifies the already-published source, not this new local revision. Central audit documents and paused audit/backup tasks remain untouched.

## Validation plan

Stop the identified local preview before builds. Run `mise exec -- pnpm check:live`, `mise exec -- pnpm check:final`, `mise exec -- pnpm check:all`, `git diff --check` and `git status --short --branch`. Restart the validated build on loopback port 19100 under Julio's authorization. Report local evidence separately from the existing production tab: production cannot receive this correction until a separately approved deployment.

## Outcome and handoff

- Shared icon and shortcut metadata now use `/icon.svg?v=63151849dd76`, derived from the first 12 characters of the approved SVG's SHA-256. No duplicated icon asset or runtime hashing was introduced. The regression test ties both URLs to the asset contents so later changes cannot silently reuse this revision.
- `check:live`, `check:final` and `check:all` passed: lint without warnings/errors, typecheck, 104 unit/component tests, content validation, builds with 33 generated entries and 116 Chromium tests. Existing Browserslist-age and terminal-color notices remain non-blocking; dependencies were not changed.
- Five new browser tests verify server-rendered metadata without JavaScript across 14 ES/EN home/case/privacy/blog pages, reload and language navigation, and successful delivery of the byte-identical SVG through both versioned and legacy URLs. No competing unversioned icon declaration was found. The Apple icon URL is unchanged.
- Preview was stopped before builds and restarted afterward with `mise exec -- pnpm start:local` on loopback port 19100. Final HTTP checks on both homes confirmed the two versioned declarations and the exact approved SVG response.
- Evidence establishes local declarations and resource delivery, not replacement of a favicon in Julio's existing production browser profile. No cache database, cookies or browser storage were accessed or cleared. The public site remains on the previous release until a separately approved deployment.
- Files created: this record and `tests/browser/favicon.spec.ts`. Updated: `src/components/site-document.tsx` and `src/lib/seo.test.ts`. No other source/configuration changes; release checkpoint and original SVG remain unchanged.
- Commands: project runtime activation; Git inventory/diff/whitespace checks; SHA-256 check; approved preview stop; the three validation commands; approved preview restart; local-only HTTP verification. No staging, commit, push, deployment or DNS mutation.
- Assumption: correct the browser-tab icon references only; do not redesign or change Apple icons, structured-data publisher logos or unrelated branding. Residual follow-up: production requires its own authorized rollout and verification.
- Git: four pending paths on `codex/migration-docs-2026-08`, HEAD `d475a60`; the earlier local commit remains one ahead of the locally recorded upstream. Suggested next commit: `fix: version favicon URL to refresh cached brand icon`.
