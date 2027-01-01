# AGENTS.md — Horizon Drift Engineering Charter

## Product identity
Horizon Drift is a 3D racing experience on the Deccan Ridge mountain circuit with dynamic weather/time, four-corner brake telemetry, a 46-car garage, Circuit/Time Attack/Drift Test modes and the WATERLINE campaign. UI and story support English and Hindi. Keep Devanagari readable and left-to-right.

## Non-negotiable engineering rules
1. Inspect the existing source and current behavior before editing.
2. Keep the existing Three.js engine authoritative for race world, camera and simulation. Do not create a second main renderer or simulation.
3. The R3F showcase canvas is isolated. Do not make it control live race state, and do not reintroduce Drei.
4. Keep fixed-timestep vehicle physics independent of display refresh. Do not call React `setState` every frame.
5. GSAP is the primary DOM choreography system. Scope and clean up timelines; do not stack libraries on the same property.
6. Do not add Lenis to the full-screen driving canvas or create a second scroll authority.
7. New 3D assets need a working procedural/fallback path, technical checks and documented provenance before replacing existing content.
8. Every external asset needs its actual license and source recorded. Do not assume demo availability means permission.
9. Respect reduced motion, keyboard/focus accessibility, mobile touch and Hindi layout.
10. Preserve existing systems/content unless a change is explicitly justified and verified.
11. Never fabricate tests, browser evidence, performance gains or visual signoff.
12. A successful build is not proof of a successful visual implementation.

## Before dependency or major architecture changes
Complete the purpose/current-gap/visual benefit/compatibility/bundle and GPU cost/maintenance/license/accessibility/integration/regression evaluation in `documentation/TECHNOLOGY_AND_LIBRARY_EVALUATION.md`. Prototype on a removable branch or isolated surface. Do not upgrade React, Three or R3F major versions as incidental cleanup.

## Verification workflow
For code changes run:
- `npm run typecheck`
- `npm run test:unit`
- `npm run verify:assets`
- `npm run build`
- `npm test`

For rendering, loading, UI, assets or gameplay changes, also exercise the real browser flow and retain relevant evidence as described in `documentation/BROWSER_QA_AND_VISUAL_REGRESSION.md`. Include viewport/browser/device and failures. Do not claim this evidence if it was not captured.

## Production references
- `DESIGN.md` is the definitive visual and interaction system.
- `documentation/3D_PRODUCTION_PIPELINE.md` defines authored asset gates.
- `documentation/ANIMATION_AND_CINEMATOGRAPHY.md` defines motion ownership and story beats.
- `documentation/ASSET_LICENCE_REGISTER.md` records rights status.
- `documentation/INTERFACE_COMPONENT_LIBRARY.md` and `documentation/DESIGN_REFERENCE_RESEARCH.md` guide reference use without copying.
- `README.txt` lists run/build commands and deployment constraints.
