# Baseline and preservation report

> Historical baseline captured at package version 1.22.0. Its dependency warnings, test counts and findings describe that initial snapshot, not the current worktree. See `REDEVELOPMENT_PROGRESS.md` and `MASTER_REDEVELOPMENT_AUDIT.md` for current implementation and verification status.

## Snapshot

- Repository: `i-akshat/horizon-drift`
- Branch: `main`, tracking `origin/main`
- Baseline commit: `ae8ba225d511a979326ebc7b18dc6422ea896aa2`
- Package version: `1.22.0`
- Initial working tree: clean
- Runtime architecture: Vite/React shell and TypeScript services load one ordered set of classic JavaScript scripts; the classic Three.js engine owns the race world and fixed-step simulation; R3F is an isolated garage showcase.

## Preserved player-facing systems

The repository describes a 46-car garage, Circuit/Time Attack/Drift Test modes, five Waterline sectors and ten missions, English/Hindi UI and campaign text, dynamic time and weather, brake telemetry, vehicle audio, garage customization, controls, settings and browser-local progression. These remain in place. This baseline did not modify player data or replace the engine.

## Save data and compatibility

`src/platform/storage.ts` validates settings, best-lap values and Waterline progress. The Waterline save is `{ completedMissions, choices, endingId }`; mission completion is clamped to 0–10 and endings to A/B/C. Settings include master/music volume, quality (`low`, `medium`, `high`), camera shake and reduced motion. The inspected code does not currently add a schema version to these persisted values. Any later format change needs an explicit backward-compatible migration.

## Baseline checks

| Check | Result |
|---|---|
| `npm run typecheck` | Pass |
| `npm run test:unit` | Pass, 11 tests before this phase’s new coverage |
| `npm run verify:assets` | Pass, 32 runtime assets checked using installed Python 3.15 directly |
| `npm run build` | Pass; Three/Drei transitive peer compatibility warning appears during bundling |
| `npm test` | Pass, repository syntax and integrity checks |
| Browser visual baseline | Not captured; the in-app browser could not connect to the local Vite server |
| Performance baseline | Not measured; no browser/GPU profiler was available in this pass |

The shell’s `python` command resolves to the Windows Store alias. The asset validator itself works with `C:\Users\user\AppData\Local\Python\bin\python.exe`; this is an environment command-resolution issue, not a validator failure.

## Dependencies and assets

Runtime dependencies are React 18, Three.js 0.147, React Three Fiber 8, Drei 9 and GSAP. The production build warns that nested `three-mesh-bvh` and `@monogrid/gainmap-js` declare newer Three peer ranges than the project’s pinned Three version. `npm ci` also reported 3 vulnerabilities (1 moderate, 2 critical). Do not apply an automatic major upgrade: inspect exact advisories, runtime reachability and stack compatibility first.

The asset manifest lists proprietary brand artwork and music plus seven engine recordings marked for rights verification. The existing register correctly leaves engine audio rights unresolved. This phase adds no external assets or dependencies.

## Baseline limitations and risks

- The project has no automated browser critical-path or visual regression run in its current scripts.
- Actual world, lighting, weather and narrow-screen presentation remain visually unreviewed in this pass.
- M06 and M07 display mechanic-specific names and narrative purposes, but the inspected race-completion path ends all Waterline missions on route distance. M07 now receives a concrete brake-temperature objective in this phase; M06 remains an audit item.
- This report is a source/build baseline, not a claim that every one of the 50 disciplines in the master directive has been completed.
