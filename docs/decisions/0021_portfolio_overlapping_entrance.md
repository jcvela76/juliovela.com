# Faster, overlapping glass entrance

Date: 2026-12-02

## Scope

Julio requested a faster, fluid entrance: the next layer must start descending before the previous layer arrives. This revises the original non-overlapping entrance, not the approved illustration or scroll behavior.

- Change each layer's entrance from 600 ms to 480 ms.
- Replace the 160 ms pause after completion with a 140 ms start-to-start stagger.
- Start bottom, middle, top at 0, 140, 280 ms; finish at 480, 620, 760 ms (previous total: 2120 ms).
- Preserve cubic ease-out, transform-only movement, no fading, geometry, glass tint, responsive layout, reduced motion, reload behavior and scroll windows.
- Apply to the shared ES/EN component locally. No Make edits, production deployment, DNS, or remote Preview update in this slice.

The installed emil-design-eng skill supports brief staggered entrances and responsive motion. Its optional sibling choreography skill is not installed; no sibling skill or dependency is added. The longer-than-list-item stagger preserves the approved three-layer visual order.

## Validation

- `mise exec -- pnpm check:live`: passed.
- `mise exec -- pnpm check:final` and `mise exec -- pnpm check:all`: passed, including lint, typecheck, 103 unit/component tests, content validation, production build (33 generated entries) and 111 Chromium tests.
- The first browser run was blocked by sandbox permission to bind loopback port 19100. Both full gates were rerun successfully with permission for local server/browser execution; no code workaround was needed.
- Six new public-route browser cases sample rendered transforms from before hydration: ES/EN at 1440, 820 and 390 px. All prove concurrent movement of all three layers, preserved bottom-to-top order, constant opacity and assembled final positions.
- Existing scroll reversal, interruption, reload, section-return, reduced-motion and no-JavaScript checks pass.
- Physical-device Safari remains pending. Existing Browserslist data-age notices remain; no dependencies were changed.

## File accounting and handoff

Created this decision record. Updated `src/lib/portfolio-motion.ts`, `src/lib/portfolio-motion.test.ts` and `tests/browser/portfolio-preview.spec.ts`. The illustration component, CSS, texts and materials are unchanged.

The owned local preview was stopped before builds and restored from the validated build using `mise exec -- pnpm start:local`. The remote Vercel Preview remains the prior snapshot and needs a separate update to show this adjustment.

Git branch: `codex/migration-docs-2026-08`; preserve all prior uncommitted migration work. No commit or push. Suggested future commit: `fix: overlap and accelerate portfolio glass entrance`.
