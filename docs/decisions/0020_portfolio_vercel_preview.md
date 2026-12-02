# Protected portfolio Preview deployment

Date: 2026-12-02. Status: protected Preview READY; not production approval.

## Scope and destination

Julio authorized a Vercel Preview of the approved local ES/EN portfolio. Target only `juliovela-com` in `raw-codes-projects`; verify the existing project and use an explicit `preview` target. Do not push, commit, deploy/promote to production, change domains/DNS, alter access protection, or enable new tracking. No credentials or environment files are inspected or uploaded manually.

The CLI login was completed by Julio. Use the already installed Vercel CLI 58.9.0 with the project Node 22.22.2 runtime; no tool installation or global runtime changes. The source is the dirty local working copy based on `aff2f64`, not the contents of that commit. Preserve this distinction in deployment metadata and handoff.

## Packaging and validation

Prepare an isolated temporary source snapshot containing only app source, public assets, required build configuration and lockfile, published article sources and required article image assets. Exclude Git history, environment/credential files, installed dependencies, generated outputs, internal documentation, editorial drafts and prompts. Verify a dry-run inventory before upload. Remote Vercel builds use the existing project settings: Next.js, Node 22.x, `pnpm install --frozen-lockfile`, `pnpm build`.

The preceding approved slice passed both default validation suites (103 unit/component tests and 105 Chromium tests). No application code or dependencies are intended to change in this deployment task. Check source identity and Git whitespace; use the remote build and focused deployed smoke checks for this slice rather than rerunning installs unnecessarily. Any required application/configuration correction must receive the full project gates before handoff.

Keep Preview protected. Verify deployment target/state, both home languages, project routes, language navigation, noindex, assets and draft guards through authorized access. Do not inspect raw provider logs/payloads or retrieve authentication secrets. If access or the build blocks completion, report the specific blocker rather than weakening protections.

## Outcome

- Deployment: `dpl_HsL6ohynsVFeTWVN6gY4cNihmpAn`, confirmed READY in `juliovela-com`. Explicit CLI target: `preview` (the deployment API reports null for the non-production target). Build duration reported by deployment timestamps: approximately 64 seconds.
- [Spanish Preview](https://juliovela-lz692oyr3-raw-codes-projects.vercel.app/) and [English Preview](https://juliovela-lz692oyr3-raw-codes-projects.vercel.app/en).
- Commands used: existing CLI `project inspect`, `deploy --dry --target preview --project ... --scope ...`, then `deploy <isolated-snapshot> --target preview --project ... --scope ... --non-interactive --no-wait --format json`; authenticated `vercel curl` checks; `git diff --check` and `git status --short --branch`. No `--prod`, promote, push, DNS, environment-pull or protection-disable command was run.
- Source packaging: dry-run inspected the upload inventory. The snapshot contains 145 regular upload-source files matching the checkout byte-for-byte, plus empty directory entries. No editorial drafts/prompts, environment files, credentials, Git history, internal docs, dependencies or generated build artifacts were included. Source digest (sorted relative paths and file bytes, SHA-256): `fa9fa022251ba5e3887d683fd54bda43585c6c229b64e557a38155bc0518d010`.
- Remote checks: 12 public portfolio documents returned 200 with the expected language, noindex, self-canonical, language alternates, one H1 and no draft navigation links. Eight guarded portfolio draft/image routes returned 404. Seven additional social/icon/blog endpoints returned 200. The initial root-canonical assertion used a DOM URL property that adds a trailing slash; rechecking the raw attribute and normalized URL confirmed the correct canonical `https://juliovela.com`. No application fix was necessary.
- Browser smoke check: ES home → EN home → Flyve EN case → Flyve ES case → project return → home. The case heading, originating card and home brand received focus as expected. The Spanish Preview was left open for Julio. This was a focused deployed navigation check, not a repeat of the full local responsive suite or a physical Safari check.
- Protection: SSO remains enabled for all except custom domains. One anonymous request received a 302 protection redirect; authorized requests succeeded. `vercel curl` handled its own authentication and reported generating a project protection-bypass credential internally; no credential value was viewed, copied or stored in this document, and protection was not disabled.
- Production: the most recent production deployment remained `dpl_HEEARiZzRij7XMTXuFXK9cHePNhm` before and after the Preview operation. No production or DNS mutation was performed.
- Files created in the repository: this decision record only. No app source, configuration, content, dependency or lockfile was changed during this deployment slice. The temporary source snapshot is an upload artifact, not a commit or a new branch.
- Git remains on `codex/migration-docs-2026-08`, base HEAD `aff2f64`, with the preceding implementation changes still uncommitted. A future separately authorized commit could use `feat: prepare public bilingual portfolio migration` after the applicable final gates.

Julio's ES/EN review, final privacy approval, physical Safari and real Analytics receipt remain pending. Google Analytics remains deferred. This Preview is not permission to publish or promote to production.
