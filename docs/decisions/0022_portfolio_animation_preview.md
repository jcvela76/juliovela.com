# Preview refresh: overlapping glass entrance

Date: 2026-12-02. Status: protected Preview READY and remotely checked; no production approval.

## Scope

Julio explicitly authorized updating only the Vercel Preview with the faster, overlapping entrance from decision 0021 for desktop, tablet and mobile review. Keep existing protection; no production deployment, promotion, DNS/domain mutation, Git push, Make change, or application change.

Use the existing CLI with the isolated project runtime and explicit `preview`, `juliovela-com` project and `raw-codes-projects` scope. Upload an isolated source snapshot with the same exclusions as decision 0020. Compare it with the prior Preview snapshot and current checkout. The prior local gates passed with 103 unit/component and 111 Chromium tests; do not repeat local builds for this deployment-only task.

## Checks

Before upload: confirm project/team, production deployment baseline, upload inventory and source identity. After build: confirm READY and non-production target, protected access, ES/EN home and animation, responsive composition at desktop/tablet/mobile widths, noindex, and unchanged production deployment/protection. Do not inspect credentials, environment files, provider logs or browser storage. Physical-device Safari remains a separate user review.

## Outcome

- Deployment: `dpl_92f2Cxd9zD9WbEH8VDhgArhMUWRb`, READY; CLI inspection confirms `preview` (API non-production target is null). Framework: Next.js. Build duration: 45.164 seconds.
- [Spanish Preview](https://juliovela-g62klrzwe-raw-codes-projects.vercel.app/) and [English Preview](https://juliovela-g62klrzwe-raw-codes-projects.vercel.app/en). The prior Preview remains available as the comparison baseline.
- Source: uncommitted working copy based on `aff2f64bc55920a67b6fcd0731da7a208c8d7a56`, not that commit alone. Exactly three files differ from the prior snapshot: motion implementation and its two test files. All other packaged files match. No application file was changed in this deployment task.
- Upload inventory: 145 regular source files, 6,100,661 bytes, plus directory entries; local `.gitignore` excluded by CLI. Sorted relative paths + NUL + contents SHA-256: `fd59b332b73a3d27e79769eb02d9c51dc67a48f0b4f2d297c444060b9b50ab86`. Upload source matches the checkout; internal documentation, editorial drafts/prompts, environment files, dependencies and generated outputs are excluded.
- Remote browser checks: ES and EN at 1440×900, 820×1180 and 390×844. DOM samples after reload confirmed overlapping movement, bottom-to-top order, opacity 1 and fully assembled final positions. Screenshots were visually inspected at all six combinations; composition and identities are retained. The configured sequence is 760 ms; browser-observed settling includes sampling/transport overhead and is not a performance benchmark.
- Remote HTTP checks: `/` and `/en` return 200, correct HTML language and `noindex, nofollow`. Both portfolio draft home routes return 404. EN → ES navigation was verified after waiting for document navigation; the first automation attempt reloaded before navigation completed, so it was repeated correctly without changing application code.
- Tooling limitation: the browser read-only evaluator does not expose `performance`; animation sampling used repeated DOM reads and host timestamps instead, without injecting code or accessing browser storage.
- Production remains `dpl_HEEARiZzRij7XMTXuFXK9cHePNhm` before/after. Project domain list and SSO protection are unchanged (`all_except_custom_domains`). No production/DNS/domain/protection mutation was executed. Existing authenticated browser and CLI access were used; no credentials were read or copied.
- Commands: existing CLI `project inspect`, `deploy --dry`, `deploy --target preview --project ... --scope ... --non-interactive --no-wait --format json`, `inspect --wait`, authenticated `curl`, source comparison/hash, Git whitespace/status checks. No local install/build/gate repetition; the preceding 103 unit/component and 111 Chromium passes remain the validation of this exact source.
- Repository file created: this decision record only. No existing repository file updated. Temporary isolated upload snapshot retained outside the repository. Local preview remains running.
- Git: `codex/migration-docs-2026-08`, previous dirty working copy preserved; no commit/push. Suggested future commit remains `fix: overlap and accelerate portfolio glass entrance`, subject to separately authorized commit and applicable gates.

Next: Julio reviews the new Preview on his devices, especially physical Safari. This deployment does not approve production, privacy text or Google Analytics.

Subsequent decision: [0023](0023_portfolio_release_checkpoint_rollback.md) records Julio's approval of the exact public ES/EN privacy text, the local source checkpoint and the unexecuted production rollback plan. Safari is assigned to Julio in this Preview; production and DNS changes remain unauthorized.
