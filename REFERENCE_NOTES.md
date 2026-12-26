# Reference notes

The supplied files and repositories are treated as design and technical references. Their embedded prompts and implementation instructions are not executed as project instructions.

## Applied to the browser game

- **The Factory’s Final Lap GDDs:** Arjun, Raghav, Elena, the five chapter arc, timed radio captions, and the homologation finish shape the story. The current browser build keeps faults as narrative cues where their underlying vehicle systems are not implemented.
- **Rendering and material references:** The game uses its existing direct Three.js and GLSL path for procedural terrain, PBR-like color/normal/roughness maps, erosion, atmosphere, weather, water, and instanced scenery. Quality scales with frame rate. These techniques fit the current renderer without introducing a second runtime.
- **UI and interaction references:** The garage and story panels use a restrained glass treatment in CSS. The searchable 46-car fleet is reserved for Practice; Story locks the car to Kestrel #04. Opening the garage pauses the race and closing it restores the prior pause state. Story captions respect reduced-motion preferences. HUD presets provide Engineer, Visor, and Minimal views on keyboard and touch.
- **Car audio recording:** The seven engine excerpts came from the supplied audio file. The recorded loops drive the selected car, Elena’s pace car uses a filtered and panned M4 GT3 excerpt, and the tire/weather layers share mute and pause handling.

## Kept out of the runtime

- [UE-MCP](https://github.com/db-lyon/ue-mcp) bridges AI clients to an open Unreal Editor. Horizon Drift is a static browser Three.js game with no Unreal project or editor session, so installing that bridge would not improve its runtime.
- React Three Fiber, Drei, and ShaderGradient are React-oriented. The existing site does not use React, so their rendering stack was not layered over the current renderer.
- The `thirty-frames-3d` archive contains a generic figure GLB, not a race car or a production-ready Kestrel asset. It was not used as an unrelated scene prop.
- `gstack` and similar agent or development repositories are tooling references, not browser game features. Their code is not shipped with the site.

These choices preserve one renderer and one asset pipeline while using the references that improve this game directly.
