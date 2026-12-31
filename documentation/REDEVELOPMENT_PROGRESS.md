# Redevelopment progress

## Phase 0 — Baseline and preservation

**Complete for source/build baseline.** Working tree and commit recorded in `BASELINE_AND_PRESERVATION_REPORT.md`; existing tests, build and asset validator passed. Browser capture and performance measurements are still pending because this environment’s browser could not reach the local dev server and no profiler result was available.

## Phase 1 — Audit

**Initial source audit complete; full game audit remains open.** Confirmed architecture, feature inventory, save shape, dependency concerns, unresolved audio rights and the M06/M07 mechanic gap. See `MASTER_REDEVELOPMENT_AUDIT.md` for issues and acceptance criteria.

## Phase 2 — Art direction

**Direction documented.** `VISUAL_ART_DIRECTION.md` aligns world, vehicle, UI, weather and camera language with the existing Deccan Ridge identity. Runtime-wide visual review is still pending.

## Phase 3 — Graphics foundation

The procedural terrain, road surface, changing weather, water/reflection and renderer remain in place. The supplied dusk frame informed a restrained post grade: lower dusk fog density, cool distance haze to separate far ridges, cooler shadow bias, less grain and vignette, while keeping the warm horizon and emissive track cues. Earlier bloom and fringing were also reduced, and audio/music controls moved into the left dashboard stack to stop covering lower-right telemetry. These are source changes; live visual comparison remains open and quality tiers were not retuned.

## Phase 4 — Vehicle production

The 46-car garage and isolated R3F showcase are preserved. Roster-wide interior, handling and silhouette review remains open.

## Phase 5 — Gameplay and story continuity

M06 has three named radio-call prompts with 1–3 keyboard input and touch buttons. Correct, incorrect and missed calls are recorded, and missing a call never blocks progression. M07 checks brake temperature at three route-curvature marks and grades the result without blocking the campaign. M09 now has three luminous route gates for a low-road workshop survey, requires slowing within each survey radius, and records inspected and missed sites in its debrief and save choices. Its station offsets and visual readability remain provisional pending browser play. M06 recall changes a C03 line; M07's grade changes Zoya’s M08 briefing; S03/S08 choices and those objective results choose the ending instead of race position. Story missions hold their authored weather for the full drive while practice weather remains free. JavaScript syntax, TypeScript, unit tests and production bundle checks pass. Vite still reports the existing Three/Drei `BatchedMesh` compatibility warning. Live-play review is still pending.

## Phases 6–10

The campaign continuity pass has started, but the full story and Hindi review remain open. Asset validation passed using the installed Python 3.15 executable directly. Graphics profiling, roster-wide car detail/handling review, rival AI profiles, accessibility and audio mix review, browser QA and release readiness remain open. Do not describe the full master directive as complete until those gates have evidence.

