# Local Analytics guard

Status: local implementation authorized on 2026-11-30; no publication or deployment.

## Diagnosis and scope

The shared root layout mounts `@vercel/analytics/next` unconditionally. In a local production build, the installed SDK selects production mode and requests `/_vercel/insights/script.js`; `next start` does not provide that Vercel service endpoint and returns 404. The home/blog smoke checks must continue to reject console errors.

The correction will render Analytics only when the server-side system marker `VERCEL` is `1`, excluding `VERCEL_ENV=development`. Preview, production and custom Vercel deployment environments retain the existing SDK behavior; plain local builds and development sessions do not mount the SDK. No credential or environment file changes are required. Vercel-hosted execution relies on its normal system environment markers being available.

References: [Analytics mode detection](https://vercel.com/docs/analytics/package), [Vercel system markers](https://vercel.com/docs/environment-variables/system-environment-variables).

## Boundaries and validation

- Do not change the approved header, hero, animation, styling, text, project placeholders or Make.
- Add regression coverage for local and Vercel environments, and browser checks for no local Analytics requests or script elements on home, blog and the portfolio draft.
- Preserve the existing smoke assertions; do not mock, fulfill or suppress the missing endpoint.
- Stop the owned preview before builds. Run `check:live`, `check:final`, standalone `test:browser`, `check:all`, `git diff --check` and `git status --short --branch`; restore the local preview afterwards.
- No dependency installation, production access, deployment, push or commit.

## Validation results — 2026-11-30

- Reproduced the failure before the fix with three targeted browser tests on the previous local build: home, blog and the portfolio draft each returned exactly `404 /_vercel/insights/script.js`.
- `check:live`: passed (lint without warnings/errors, typecheck, 63 unit/component tests in 16 files, content validation).
- `check:final`: passed, including production build.
- Standalone `test:browser`: 17/17 Chromium tests passed.
- `check:all`: passed independently, repeating all checks and 17/17 browser tests. The original four public smoke checks remain unchanged and now pass.
- The three new browser tests confirm zero Analytics requests, zero failing resource responses and no Analytics script element on the checked local routes. No route interception or response substitution is used.
- Seven server-render tests verify local production/development suppression, Vercel local-development suppression, and unchanged SDK props for simulated Vercel preview, production and custom environments. Deployed telemetry was not accessed or tested.
- React review: the guard is a server-render conditional, with no client state, effects, new dependency or visible markup change. All portfolio visual and motion files are untouched in this correction.
- Existing Browserslist age and test-runner color-variable warnings remain non-blocking; no installation or configuration changes were made for them.

## Handoff

- Created: this decision record, `src/app/layout.test.tsx`, `tests/browser/local-analytics.spec.ts`.
- Updated: `src/app/layout.tsx` and the earlier portfolio decision record to point to this resolved blocker.
- Existing unrelated changes and the previous portfolio implementation remain uncommitted and preserved.
- Assumption: Vercel deployments expose their standard system markers. Verify this and telemetry in a separately authorized deployment review; this change does not authorize deployment.
- Suggested isolated commit subject: `fix: skip Vercel Analytics in local previews`.
