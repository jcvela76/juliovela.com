# Portfolio preview — header, hero and motion

Status: local draft, authorized for implementation on 2026-11-30. Not approved for publication.

Follow-up: the Analytics validation blocker recorded below was subsequently resolved in the separately authorized [local Analytics guard](0004_local_analytics_guard.md). The final combined checkout passed 63 unit/component tests, production build and 17 Chromium checks. The historical results below describe the initial slice, not the current validation status.

## Scope and source

- Reference: [Make version 13](https://www.figma.com/make/zoqPedhwpreEqaqgTuiUuq).
- Implement the personal-brand header, Spanish hero copy, and approved glass-pastel slabs at `/drafts-preview/portfolio`.
- Keep the existing homepage, blog, legal pages, SEO imagery and production brand unchanged.
- No deployment, publishing, repository sync, dependency installation or global toolchain changes.
- The preview is dynamic, noindex, excluded by the existing `/drafts-preview` robots rule, and unavailable when Vercel deployment environment markers are present.
- Projects, experience and contact below this slice are explicitly labeled review markers, not finished portfolio sections. They provide honest anchor destinations and enough natural document scroll to review the hero. Their content is not a proposed public design.

## Approved visual contract

- Preserve the original three Raw Code SVG paths; top/middle/bottom fills: `#F2CCD1`, `#E8A1A9`, `#DB6E7B`. Keep the wordmark dark and horizontally aligned. The lightest stroke is intentionally subtle; do not silently darken it.
- Header heights: 102 px mobile, 116 px from 768 px. Hero minimum height: the remaining viewport; allow natural growth on small screens.
- Match Make spacing and responsive composition at 1440×900, 390×844 and 320×568, with the existing system-font strategy (no font downloads).
- Square slabs: 100×100×15, gap 16, yaw 29°, elevation 15°. Use the exact approved projection and SVG material stops, with static face transparency.
- Entry: bottom 0–600 ms, middle 760–1360 ms, top 1520–2120 ms; cubic ease-out. Once per document, never on anchor navigation or resize. One responsive SVG avoids hidden-instance entrance races.
- Scroll: top `.06–.32`, middle `.38–.64`, bottom `.70–.96`, over the useful hero height. Reverse uses the same windows. Only vertical transforms change; no fade, spin, bounce, pinning or scroll snapping.
- Scroll interrupts timed entrance and takes control. Reduced motion shows assembled static slabs; text and navigation never wait for decoration. Without JavaScript the illustration remains assembled and navigation remains available.
- `emil-design-eng` is complementary; the explicit approved slower, non-overlapping sequence takes priority. Its optional sibling choreography skill is not installed and is not added by this slice.

## Validation plan

1. Pure geometry/material and sequential-motion tests; component semantics, menu and reduced-motion tests.
2. `mise exec -- pnpm check:live`, `git diff --check`, `git status --short --branch` after code edits.
3. Stop any owned development preview before `check:final` and `check:all`; preserve other processes. Run browser checks on the local production build, then start the authorized local preview on reserved port 19100.
4. Visually compare desktop/mobile with Make; check menu, keyboard focus, Escape, scroll/reverse, resize and reduced motion.
5. Physical-device and assistive-technology review remain separate from browser emulation.

## Toolchain note

The workstation activation script encounters an unrelated untrusted global mise configuration. For this session only, `MISE_IGNORED_CONFIG_PATHS` excludes that exact global file before `source ../activate.zsh`; no trust setting or shell profile is changed. This follows the [mise ignored-config-paths setting](https://mise.jdx.dev/configuration/settings.html#ignored_config_paths). The pinned project versions remain authoritative. Restricted cache-write warnings do not change the selected runtimes.

## Follow-up

Port the four cases and the remaining approved Make sections in a separately authorized slice. Preserve original project identities and unconfirmed content boundaries. Do not switch the public home or its metadata as part of this first block.

## Validation outcome — 2026-11-30

- `check:live`: passed after the last code change; lint, typecheck, 56 tests in 15 files, and content validation.
- `check:final`: passed after the last code change, including the production build. The portfolio draft remains a dynamic route.
- `check:all`: FAILED at browser smoke checks; 12 of 14 Chromium checks passed. All 10 new portfolio checks passed. The existing home and blog console-error checks each reported a resource 404. Robots and sitemap checks passed.
- Standalone `test:browser` was also executed; its initial run identified the menu hit-area resize and a reduced-motion test synchronization issue. The final `check:all` run verifies both corrections.
- The root layout already includes Analytics in HEAD, and the local production preview requests `/_vercel/insights/script.js`. An HTTP status-only check confirmed that endpoint returns 404 locally. This is consistent with the existing smoke failures; those tests do not record the failed resource URL, so the exact attribution still needs an isolated follow-up. No shared layout, Analytics integration, or existing smoke assertion was changed or suppressed.
- Visually checked the actual local render at 1440×900, 390×844 and 320×568. Corrected the mobile header so the brand keeps its position while the inline menu expands. Escape and visible keyboard focus were checked. At 320 px the hero grows naturally, without shrinking text to force it into one screen.
- Browser automation verified the original SVG colors, one responsive illustration, no horizontal overflow, sequential entry, reversible scroll, interruption, resize without replay, reduced-motion changes, navigation/focus and the no-JavaScript fallback.
- The preview is served only on loopback port 19100 using `start:local` from the validated build. No deployment or publication occurred. Development and build servers were not run simultaneously.
- The full suite is NOT approved and this slice is NOT ready for commit recommendation until the existing smoke failures are resolved with appropriate scope authorization. Physical-device, Safari and screen-reader checks remain pending. The existing Browserslist data-age warning was not addressed by installing updates.

## File accounting

Created the draft route, six portfolio component/style/test files, three library/test files, one browser spec and this decision record. No pre-existing source or configuration files were edited. Pre-existing changes in `AGENTS.md`, `.agents/` and `skills-lock.json` were preserved.

Suggested future commit subject, only after validation is fully green: `feat: add local portfolio header hero and glass motion preview`.
