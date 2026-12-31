# Browser QA and Visual Regression

## Current baseline

The repository CI runs typecheck, unit tests, asset validation, production build and repository checks. It does not currently run browser-driven game flows or collect visual evidence. A successful build is not proof that the game renders or that a control works. Playwright is an evaluation target, not installed by this documentation change.

## Critical-path scenario

Run against a production build where possible. Record browser/version, viewport, DPR, OS, quality setting and commit. Capture screenshots at named checkpoints and retain trace/video on failure.

1. Cold first launch: no console errors, boot completion and actionable recovery on failed scripts.
2. Landing: actual selected vehicle/world visible; enter paddock and direct garage paths work.
3. Settings: switch English/Hindi; verify persistence after reload and readable wrapping.
4. Garage: search/filter/select, inspect camera and customization; close and return without duplicate canvas or context leak.
5. Race: start each mode, countdown, input/steer/brake/boost, pause/resume, reset, restart and finish.
6. Results/story: result state, Waterline mission/briefing/dialogue, save/load and campaign progression.
7. Resilience: failed asset/script, context loss where injectable, storage unavailable, reload and recovery.
8. Responsive: 1440×900 desktop, 1024×768 tablet and 390×844 mobile; include touch controls and safe-area insets.
9. Accessibility pass: keyboard-only navigation, visible focus, dialog focus restoration, reduced motion and screen-reader names.

Begin with Chromium CI smoke tests for boot, language, garage, pause/resume and one result path. Add Firefox/WebKit after baseline flakiness and GPU issues are understood. Keep screenshots at stable UI checkpoints; avoid pixel-golden snapshots of dynamic weather, canvas noise or frame-dependent effects. Use DOM assertions for behavior and screenshot diffs for stable composition.

## Evidence and failure artifacts

Configure Playwright trace capture on retry/failure and video/screenshots for the critical journey. Trace Viewer supports action timelines and snapshots; see [Playwright trace viewer](https://playwright.dev/docs/trace-viewer) and [test-use options](https://playwright.dev/docs/test-use-options). On failure, attach the trace, console/network errors, screenshot, viewport and exact commit. Do not store player data or secrets in artifacts.

## Acceptance

A flow passes only when the expected visible state and actual interaction outcome are asserted. Record failed and skipped cases. For visual signoff, compare side-by-side at fixed viewport and report only what was inspected. Human visual review is required for world lighting, materials, car silhouette and shot composition; automation cannot certify artistic quality.
