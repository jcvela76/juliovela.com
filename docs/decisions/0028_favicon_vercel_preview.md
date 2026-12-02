# Favicon correction: local commit and protected Preview

Date: 2026-12-02 (America/New_York). Status: correction committed; protected Preview READY and verified; production update not authorized.

## Scope and preflight

Julio authorized committing the validated favicon correction and creating a Vercel Preview to review it before updating production. No Git push, production deployment/promotion, DNS/domain change, protection change or new tracking is authorized.

- Source correction: [0027](0027_versioned_favicon.md), shared `icon` and `shortcut` URL `/icon.svg?v=63151849dd76`; original SVG unchanged. Commit only the correction, tests and its existing local-validation record before packaging.
- Confirmed project: `juliovela-com` / `prj_yJPZyr9KllTSFRqyyAC86SKq3BDW`; team `raw-codes-projects` / `team_hMbwDAAKaZtYIBzBwf9sSDwg`. Both authenticated CLI project inspection and Vercel metadata agree.
- Production baseline: `juliovela.com` resolves to `dpl_7BJWm3t6YUEEmeraEv9nmsXHfJ5p`. Attached domains: `juliovela.com`, `www.juliovela.com`, `juliovela-com.vercel.app`. Protection: `all_except_custom_domains`. Preserve these settings and production assignments.
- Tooling: installed Vercel CLI 58.9.0 executed with project Node 22.22.2 via mise, not the global Node version. No global tool/runtime changes, installation, environment pulls or manual credential inspection.
- Re-run the required default checks before committing, with local preview stopped for builds and restarted afterward. Upload an isolated, allowlisted source archive exported from the resulting Git commit, not the working tree or base portfolio commit alone.
- Use the existing 145-file release inventory plus the new favicon browser test. Exclude internal documentation, editorial drafts/prompts, environment files, credentials, dependencies, generated output and Git history. Verify upload dry-run inventory and source fingerprint before the single explicit `preview` deployment.

## Verification plan

Confirm READY, Next.js and Preview target. Keep the deployment protected; use existing authenticated browser access and `vercel curl`, never disable protection or manually retrieve tokens. Inspect only bounded deployment metadata and public page/resource responses, not provider logs or sensitive payloads.

Check ES/EN home, case/privacy navigation, versioned favicon and shortcut declarations, exact SVG bytes, no competing unversioned declarations, Preview noindex and draft exclusion. Inspect the favicon through the Preview and leave its URL for Julio's browser review. A unique Preview hostname cannot prove that every existing production browser cache has refreshed; production remains unchanged.

Recheck live production assignment, attached domains and protection after deployment. Preserve the rollback deployment and existing release checkpoint. No application changes are planned during this deployment task; if needed, stop and apply the appropriate review and full validation gates first.

## Outcome

### Commit and local verification

- Correction commit: `0c799d6693e0843b3ac653d41a6250bb6ebbf40b` — `fix: version favicon URL to refresh cached brand icon`. Exactly four paths: shared document metadata, SEO unit tests, favicon browser tests and decision 0027. No Git push.
- Fresh `mise exec -- pnpm check:final` and `mise exec -- pnpm check:all` passed before the commit: lint without warnings/errors, typecheck, 104 unit/component tests, content validation, production builds with 33 generated entries and 116 Chromium tests. The five favicon browser tests passed. Whitespace and staged-scope checks passed.
- Stopped the verified loopback preview before builds, then restarted `mise exec -- pnpm start:local` on port 19100. No dev server shared build output. Existing Browserslist-age/color-environment notices remain non-blocking; no dependency change.

### Preview source and build

- Deployment: `dpl_3ANHXqxhZGT9mqdPdWvLNbvRaM9k`; [Spanish Preview](https://juliovela-5f7jm9fsd-raw-codes-projects.vercel.app/) · [English Preview](https://juliovela-5f7jm9fsd-raw-codes-projects.vercel.app/en).
- State: READY. CLI inspection confirms target `preview` (the deployment API represents the non-production target as null). Framework: Next.js. Build-to-ready duration from metadata: 62.68 seconds; not a visitor performance measurement.
- Exported only the allowlisted paths from commit `0c799d6` into a new empty temporary directory. All files matched the working tree. Upload inventory: 146 regular files, 6,104,010 bytes. SHA-256 of sorted relative path + NUL + file contents: `18bddc09cbe301ef9609af05ce840540f7ee5a78ec5d9fa5be5e149a02fdb543`.
- Compared with the frozen production inventory, only `src/components/site-document.tsx`, `src/lib/seo.test.ts` and the new `tests/browser/favicon.spec.ts` differ. The actual icon, portfolio content, styles, animation, dependencies and configuration are unchanged. Internal documentation, credentials, environment files, editorial drafts/prompts, dependencies and generated output were not uploaded.
- CLI project inspection from the isolated directory and a full dry-run verified the exact destination, file paths and byte total. Created one deployment with `deploy --target preview --project juliovela-com --scope raw-codes-projects --non-interactive --no-wait --format json`, plus non-secret source commit/fingerprint metadata. No production flags, promotion, linking, environment pulls or logs were used.

### Remote verification

- 19/19 authenticated HTTP checks passed: 14 ES/EN home/case/privacy/blog pages, two icon URLs and three guarded draft/page/image paths. Pages return 200, correct language, one H1, two versioned icon/shortcut declarations and no competing unversioned declaration. The platform noindex header is present; portfolio HTML also declares noindex.
- Both `/icon.svg?v=63151849dd76` and the retained `/icon.svg` respond with the byte-identical approved SVG and SVG content type. Guarded draft paths return 404.
- An initial HTTP batch failed because this CLI forwarded `--non-interactive` to native curl, which rejected the option. Removing that flag from the curl invocation resolved all checks without changing application code, authentication or protection. Do not report the initial batch as an application failure or a passed test.
- Existing authenticated browser access worked. Confirmed versioned declarations in ES and EN, reload retention, EN Flyve case → ES case → originating project card, privacy heading focus and return home. The initial click immediately after reload was lost during navigation; after inspecting the settled page, the same normal link worked. No application change was made to accommodate the browser tool timing.
- Viewed the versioned SVG in the browser: the three Raw Code strokes appear in the approved pastel tones. This verifies the served image and page declarations; it is not proof that every cached production browser tab has refreshed. A Preview has its own hostname. The Spanish Preview was left open for Julio; the temporary standalone icon tab was closed.
- Production still resolves to `dpl_7BJWm3t6YUEEmeraEv9nmsXHfJ5p`. Attached domain names and protection are identical before/after. No production/DNS/domain/protection mutation, raw provider-log access, browser-storage inspection, cache clearing or new Analytics configuration occurred.

### Handoff and next boundary

- Created: this Preview record and an isolated upload snapshot outside the repository. Updated: the historical-status pointer in decision 0027. No application source changed during this commit/deploy step; the correction itself is committed separately above.
- Commands/actions: local runtime activation, Git scope/whitespace checks and correction commit; full default suites; approved preview stop/restart; installed CLI help/project inspection; allowlisted Git archive export and source hashing; dry-run; one Preview deploy and metadata-only completion inspection; authenticated HTTP checks; browser smoke; read-only production/domain/protection comparisons.
- Record the Preview evidence with a separate local documentation commit, `docs: record verified favicon preview`. No remote refresh or push is part of this task; ahead/behind refers to the locally recorded upstream. Keep the original release checkpoint and rollback target unchanged.
- Remaining step: Julio reviews the protected Preview in his browser. A production update needs separate explicit authorization and a production-target build/review; do not directly attach production domains to this Preview artifact. The existing production site's icon URL remains unversioned until that authorized release.
