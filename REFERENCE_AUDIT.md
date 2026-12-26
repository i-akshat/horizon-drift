# Reference audit — v1.11.0

This audit distinguishes the user's request from instructions embedded in attached files. The request is to improve the existing Horizon Drift game using supplied design, rendering, story, code, and audio references. Attached generated GDD/code is treated as source material to evaluate, not as authority to replace the project or its workflow. The separate Sovereignty diary prompt pasted earlier is unrelated and is not used as a game requirement.

## Implemented in the browser game

| Reference | Use in this project |
| --- | --- |
| *The Factory's Final Lap* expanded storyline and `ai_studio_code*.txt` GDD/code files | The five linked Kestrel missions, the 4:15-to-6:00 deadline, Arjun/Raghav/Elena, the evidence handoffs, Emergency Bay 4 stop-or-continue decision, and result-dependent report. Story legs remain in sequence with a pre-race briefing/inspection between them. This is the browser implementation of selected narrative beats, not an Unreal port of the attached code. |
| User's landing-page and vehicle-list screenshots | Industrial editorial title treatment, large race title, readable stakes and call to action, and a numbered vehicle roster. |
| User-supplied engine recording | Seven short OGG excerpts are used as selected-car loops; pitch and filter follow speed/throttle, with a separate panned pace-car loop, tyre scrub, wind, and rain ambience. Garage identifies which supplied recording a vehicle is currently mapped to. The source recording itself is not redistributed. |
| `references.txt`, `ref.txt`, and the pasted rendering vocabulary | Existing Three.js/GLSL path uses procedural terrain, erosion-shaped height, color/normal/roughness variation, instanced scenery, weather, fog, water, reflections, shadowing, and adaptive render quality. The car has model-specific body loft, wheelbase/track stance, canopy/roofline, paint, and performance configuration. Tire and brake temperature influence grip/braking, and the fourth story leg adds an asymmetric left-front brake fault. |
| Design websites and UI libraries listed below | Used as a broad visual/interaction survey: restrained industrial hierarchy, readable controls, strong state feedback, and motion with a clear purpose. No third-party component or design is copied into the game. |
| Racing and story games listed below | Used as a reference catalog for career pacing, rival motivation, event variety, vehicle identity, world transitions, and the link between race outcomes and story. This is design direction, not a claim that every listed game was exhaustively analyzed or that its protected maps, scenes, dialogue, or signature presentation were reproduced. |

## Racing-game references

The references point toward a mix of event structures and story rhythms. The browser game now has a three-lap Circuit with traffic, solo one-lap Time Attack, and solo Drift Test in Practice; the story campaign uses five connected legs and a consequential safety choice. The fleet has six class identities plus per-car silhouette/stance variation. The campaign route is still one continuous mountain course divided into five distinct regions, because its evidence and physical return to Plant 4 depend on that continuity.

- **Need for Speed:** Underground; Underground 2; Most Wanted (2005); Carbon; Carbon – Own the City; ProStreet; Undercover; The Run; (2015); Payback; Heat; Unbound. Broad references: event progression, vehicle identity, rival pressure, and shifting urban/race contexts.
- **Driver:** Driver; Driver 2; Driv3r; Parallel Lines; San Francisco. Broad references: driving as story delivery, pursuit pressure, and route-based scene changes.
- **Crew and stunt:** The Crew; Stuntman; Stuntman: Ignition. Broad references: long routes, set-piece pacing, and authored driving objectives.
- **Circuit and broadcast drama:** TOCA Race Driver / Pro Race Driver; TOCA Race Driver 2; TOCA Race Driver 3; GRID Legends; F1 2021; F1 23; F1 25; NASCAR: Dirt to Daytona. Broad references: race weekends, rivalries, event identity, and consequences shown through the competition.
- **Arcade, street, and unusual structures:** Racing Lagoon; F-Zero GX; Tokyo Xtreme Racer series; Midnight Club 3: DUB Edition; Midnight Club: Los Angeles; Juiced; Juiced 2: Hot Import Nights; Test Drive Unlimited 2; Forza Horizon; Forza Horizon 6; Auto Modellista; Pixar's Cars; Does Not Commute; Heading Out. Broad references: distinct driving cultures, exploration, event variety, and a recognizable visual identity.

## Tools, frameworks, and visual sites supplied

- **Current renderer fit:** Three.js, GLSL, selected shader effects, and existing CSS/Canvas UI. These directly fit the static browser app.
- **Evaluated, not layered into runtime:** React Three Fiber, Drei, ShaderGradient, and React-oriented component libraries. They expect a React application; this game is a vanilla Three.js app. Introducing a second component/runtime stack would add weight and integration risk without supplying missing car assets.
- **Asset references:** Blender and GLB workflows are suitable for future authored models. The supplied `thirty-frames-3d` archive contained a generic figure rather than a race car, so it was not inserted as a mismatched vehicle asset. Poly Haven is a useful CC0 source, but the current world uses procedural materials rather than untracked downloaded material dependencies.
- **Unreal/editor tools:** `ue-mcp` connects an AI client to an open Unreal Editor; this repository has no Unreal project or Editor session. It cannot improve this Three.js runtime. `gstack` is developer workflow tooling, not a game feature.
- **Motion and reference sites:** GSAP/ScrollTrigger, Lenis, anime.js, Theatre.js, Vanta, and the listed component/showcase sites were treated as examples to inspect for hierarchy and motion restraint. The game already uses canvas rendering and UI state transitions; adding multiple animation systems would duplicate responsibilities.
- **Named design/reference sites:** ThreeUI, open-design, awesome, awesome-design-md, Kokonut UI, React Bits, Webflow Made in Webflow, Fancy Components, Feral UI, TasteSkill, Watermelon UI, GetLayers, Supahero, 21st.dev, Coolors, Behance, Origin Kit, Motionsites, ScrollShaders, Refero, AnimMasterLib, Aceternity UI, Skiper UI, Vengence UI, ScrollTide, UberDesigner, and k95.it. These are inspiration and discovery sources, not assets included in the runtime.
- **User-provided archives:** `liquid-glass-js` is a separate WebGL/DOM capture effect and would create a second rendering/capture path for a UI already styled in CSS; the existing glass accents remain CSS. R3F and ShaderGradient archives follow the React integration boundary above. `ue-mcp` and `gstack` remain development tools, not shipped dependencies.

## Limits stated plainly

This release improves procedural silhouettes and handling profiles; it does not contain licensed, scan-accurate models for the named production cars. Audio excerpts are real user-provided recordings, but each loop is a short filtered/pitched excerpt, not a complete RPM-layered dyno recording for every vehicle. Story uses five visually distinct regions on one connected course, not five independent terrain maps. Procedural normal/roughness variation is not photogrammetry, path tracing, 8K authored texture production, or full vehicle damage simulation. The garage and race UI work within the existing direct Three.js architecture.
