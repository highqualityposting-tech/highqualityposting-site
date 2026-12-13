# HQP Crystal / Fullscreen Preview — 2026-12-13

Scope: three public HQP pages only. Independent SUIHA, business configuration, customer/CMS/admin/API/authentication/payment/DNS remain unchanged. Production is not deployed.

## Shared interface
- Material: dark transparent body, a dedicated vector-cut shell, inset edge thickness, asymmetric cuts and curved internal reflection planes. Text remains native HTML.
- Primary: stronger ice edge and internal light. Secondary: restrained transmission. Utility: thin edge, >=44px controls. Mobile two-link navigation: >=56px.
- Only pointer interaction schedules a single animation frame. No continuous render loop or scroll sampling. Pointer cancellation/visibility reset transient highlights; reduced motion disables tilt and transitions. No click prevention or navigation delay.
- Scope `.hqp-brand` excludes independent SUIHA and system screens. The shared CSS differs only in the public SVG URL between repositories; the JS and SVG are identical.
- Focus uses an inset visible high-contrast ring inside the cut outline. Forced-colors removes the shape and restores native button colors.

## Fullscreen composition
- Static openings use viewport-sized scene surfaces. Portrait photography is selected by aspect ratio. The digital city geometry is generated in viewport coordinates. Actual app screenshot stays `height:auto` and is bounded by viewport height.
- Studio assembles the existing SUIHA component edge-to-edge; native typography is not scaled. Only the intro-scoped stage changes, not the shared demo component or independent SUIHA opening.
- Original playback timing, gate, fail-open watchdog, reduced motion, skip/replay and pre-hydration native startup stay intact.
- Images: existing desktop imagery plus two generated portrait photographs. Both new originals are 1024x1536, encoded as WebP quality 91 without upscaling. No claim of native 4K/3x-full-height imagery. Vector overlays and text stay device-resolution.

## Sources
Baseline: latest main checked out in isolated `codex/crystal-cinema-20261213` worktrees. Posting `1ff2413`; studio `d8cbe459`. Baseline and validation screenshots are outside the repositories, under `C:/Users/toram/Documents/hqp-crystal-evidence-20261213`.
