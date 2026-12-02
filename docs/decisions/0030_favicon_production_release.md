# Favicon production release

Date: 2026-12-02 (America/New_York). Status: promoted and verified in production; no rollback needed.

## Authorization and preflight

Julio explicitly authorized promotion of the validated candidate in [0029](0029_favicon_staged_production.md), with rollback to the preceding deployment if a critical check fails. No DNS changes or Git push are authorized.

- Candidate: `dpl_Bvg2aM8Wk2YoJjx6MXai38FYPttc`, production target, READY; source correction `0c799d6693e0843b3ac653d41a6250bb6ebbf40b` and fingerprint `18bddc09cbe301ef9609af05ce840540f7ee5a78ec5d9fa5be5e149a02fdb543`.
- Project/team: `juliovela-com` / `prj_yJPZyr9KllTSFRqyyAC86SKq3BDW`, `raw-codes-projects` / `team_hMbwDAAKaZtYIBzBwf9sSDwg`, freshly confirmed through authenticated metadata.
- Immediate rollback target: `dpl_7BJWm3t6YUEEmeraEv9nmsXHfJ5p`, freshly confirmed production/READY and currently serving apex, www and the two stable Vercel aliases. Do not confuse this with the older original-site deployment.
- Preserve the branch-specific git-main alias on `dpl_HEEARiZzRij7XMTXuFXK9cHePNhm`. Attached domains remain apex, www and `juliovela-com.vercel.app`; protection remains `all_except_custom_domains`.
- Promote the existing artifact without rebuilding or uploading source. No application/configuration changes, local preview disruption, credentials/environment inspection, provider logs, cache purge, DNS mutation or push.

## Critical checks and rollback

After promotion, independently confirm live alias assignments and public unauthenticated ES/EN availability, correct language and versioned icon/shortcut URL `/icon.svg?v=63151849dd76`. Confirm exact approved SVG bytes and type, no conflicting old favicon declaration, expected canonical metadata and no public noindex/protection regression. Include representative public pages and browser reload/language-switch verification.

If a critical application or routing failure persists on a focused recheck (not merely a tool transport issue or an existing personal browser cache), request rollback to the explicit immediate target above, then verify restored public ES/EN availability and alias assignments. Do not repair production code or DNS as part of this release.

Prior exact-source evidence: local check:final/check:all with 104 unit/component and 116 Chromium tests, plus the staged production build and 21 remote checks. Those are not new local test runs in this promotion task. Analytics receipt and a new full responsive/Safari audit are outside this favicon-only verification scope.

## Release outcome

- Promoted the exact staged production deployment through the authenticated Vercel promotion operation with explicit deployment, project and team IDs. No rebuild or new deployment was created. Production remains READY on `dpl_Bvg2aM8Wk2YoJjx6MXai38FYPttc`.
- Independently resolved all five known aliases afterward: apex, www and both stable Vercel aliases now point to the candidate; the branch-specific git-main alias remains on its previous original-site deployment. The authoritative assigned-alias list contains the four expected production aliases.
- Attached domain definitions and deployment protection match the pre-release baseline. No DNS, domain-definition or protection changes were made; only the authorized deployment promotion changed traffic.
- 22/22 unauthenticated public HTTP checks passed: 14 ES/EN home/case/privacy/blog pages on apex, both SVG URLs, Apple icon, two guarded draft paths, and ES/EN home plus versioned SVG on www. Pages return 200, expected language and one H1. Draft paths return 404.
- All checked documents use the versioned icon/shortcut URL with no competing unversioned declaration. Portfolio canonicals are correct, application metadata is `index, follow`, and public responses have no noindex header. Both SVG URLs serve the exact approved file with SVG content type; the versioned www resource matches too.
- Browser verification on the public domain: ES → EN, reload, EN → ES; correct versioned favicon declarations retained. Opened the declared public SVG and visually confirmed the approved three pastel Raw Code strokes. Closed the temporary resource tab and kept the public Spanish page available.
- No critical failures occurred, so rollback was not executed. The immediate prior deployment remains the rollback target above. A previously open browser tab may retain its own cached icon; this check verifies the published URL, served bytes and browser declarations, not every existing personal browser cache. No cache purge or browser-storage access occurred.

## Handoff

- Created: this release record. Updated: historical-status pointer in 0029. No application source/configuration changes, dependency changes, Git stage/commit/push or local preview restart.
- Commands/actions: current instructions and Git inspection; Vercel project/deployment/alias/domain metadata; one promotion; public HTTP checks under project Node through mise; browser smoke; documentation checks, source fingerprint, `git diff --check`, `git status --short --branch`.
- Vercel deployment guidance informed reuse of the already tested production artifact and explicit rollback targeting. Prior local test/build results remain the evidence for unchanged application source; no new full-suite run is claimed. Provider logs and Analytics receipt were not queried.
- Git remains `codex/migration-docs-2026-08`, HEAD `11a8bba`, ahead 3 against the locally recorded upstream. Only 0029 and 0030 are untracked; 0029 was already pending before this task. No remote Git refresh is claimed.
- Suggested future documentation commit subject: `docs: record favicon production release and rollback`. Commit execution is not part of this task. No release follow-up is required for the checks requested; Julio can confirm the refreshed tab icon in his usual browser.
