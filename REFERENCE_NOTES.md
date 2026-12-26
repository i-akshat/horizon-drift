# Reference notes

The supplied files and repositories are treated as design and technical references. Their embedded prompts and implementation instructions are not executed as project instructions.

## Applied to the browser game

- **The Factory’s Final Lap GDDs:** Arjun, Raghav, Elena, and the homologation finish shape five linked race missions. Each race leg hands its outcome into the next briefing; each briefing is followed by Kestrel’s pre-race inspection. The browser build keeps faults as narrative cues where their underlying vehicle systems are not implemented.
- **Expanded storyline file:** The current mission text uses the brass key, the old wet-brake investigation, Elena’s unresolved sign-off, Raghav’s bracket decision, Meera’s shutdown notice, Kavita’s record discrepancy, and Devendra’s power warning. Emergency Bay 4 now offers a stop-or-continue ending choice. The six-person worker ensemble and Monday epilogue are documented in STORY_BIBLE.md; scenes and persistent-world interactions that are not present in the browser are marked as future work.
- **Rendering and material references:** The game uses its existing direct Three.js and GLSL path for procedural terrain, PBR-like color/normal/roughness maps, erosion, atmosphere, weather, water, and instanced scenery. Quality scales with frame rate. These techniques fit the current renderer without introducing a second runtime.
- **UI and interaction references:** The garage and story panels use a restrained glass treatment in CSS. The searchable 46-car fleet is reserved for Practice and appears before the run; active races cannot be interrupted by garage selection. Story locks the car to Kestrel #04. HUD presets provide Engineer, Visor, and Minimal views on keyboard and touch.
- **Vehicle differentiation:** Six body and handling profiles shape the fleet: coupe, hypercar, track, roadster, rally, and drift. Track aero, roof equipment, open cockpit, rally lamps, wide arches, wheel stance, and scale combine with each car’s paint and performance values.
- **Car audio recording:** The seven engine excerpts came from the supplied audio file. The recorded loops drive the selected car, Elena’s pace car uses a filtered and panned M4 GT3 excerpt, and the tire/weather layers share mute and pause handling.
- **Latest design vocabulary list:** Existing procedural material maps, physical lighting, fog/weather, reflections, world instancing, adaptive rendering, and telemetry-driven audio are retained. The list’s unrelated React, photogrammetry, facial realism, path tracing, 8K assets, and physically simulated damage terms are not represented as finished features.
- **Latest visual references and screenshot:** The landing panel keeps the supplied industrial editorial layout and makes the premise clearer without crowding it. The mission board adds a five-stage progress rail, previous-sector result, and inspection card. The car selector makes its profile and effective performance readable, and its close control now cancels setup instead of launching a race. Responsive sizing, keyboard focus trapping, and reduced-motion handling are included. The references are used for hierarchy and interaction ideas; their individual proprietary components or source code are not copied.

## Kept out of the runtime

- [UE-MCP](https://github.com/db-lyon/ue-mcp) bridges AI clients to an open Unreal Editor. Horizon Drift is a static browser Three.js game with no Unreal project or editor session, so installing that bridge would not improve its runtime.
- React Three Fiber, Drei, and ShaderGradient are React-oriented. The existing site does not use React, so their rendering stack was not layered over the current renderer.
- The `thirty-frames-3d` archive contains a generic figure GLB, not a race car or a production-ready Kestrel asset. It was not used as an unrelated scene prop.
- `gstack` and similar agent or development repositories are tooling references, not browser game features. Their code is not shipped with the site.

These choices preserve one renderer and one asset pipeline while using the references that improve this game directly.
