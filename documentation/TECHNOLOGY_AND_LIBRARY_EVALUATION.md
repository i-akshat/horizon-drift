# Technology and Library Evaluation

Current package version: 1.26.0. Recheck installed versions and licenses when a dependency is proposed.

## Current architecture

The live game is a classic Three.js world booted by `src/main.tsx` and the ordered `js/01…16` scripts. React 18.3 / R3F 8 are used only for the isolated `ShowcasePilot` vehicle modal; Drei has been removed. GSAP 3.12.5 is bundled and exposed to the legacy UI. The simulation and world remain authoritative in the existing engine. A modal R3F Canvas is a distinct presentation context; it must not claim ownership of race state or become a second live track.

R3F 8 is paired with React 18 in the current dependency set. R3F's own guidance warns against per-frame React state updates and recommends imperative mutations for frame-rate work. Therefore React owns low-frequency UI, while the game loop owns physics, camera and world motion. Do not upgrade React/R3F/Three as a side effect of visual work.

## Decision matrix

| Candidate | Current gap / intended value | Cost and risk | Decision |
|---|---|---|---|
| Three.js | Existing authoritative world renderer, procedural track and GLSL | Current legacy and TS boundaries need careful adapters | Keep authoritative; improve in place |
| React Three Fiber | Isolated car showcase exists; reusable composition can help studio views | Extra WebGL context/GPU memory; React frame loop could compete | Keep isolated; benchmark context loss and close/unmount cleanup |
| Drei | The showcase previously used OrbitControls and ContactShadows | Its dependency tree declared newer Three peers than the pinned runtime | Removed; native pointer/wheel camera controls and a receive-shadow floor replace the two helpers |
| GSAP / ScrollTrigger | GSAP already used for UI choreography; no need for a gameplay scroll system | Duplicate property ownership and orphaned triggers | GSAP primary DOM choreography; context/revert on component lifetime; ScrollTrigger only on real scrolling |
| Lenis | App is full-screen canvas and menu overlay, not a long scrolling site | A second RAF / scroll authority can harm touch and keyboard control | Defer; revisit only if a real long-form scroll surface ships |
| Blender + glTF/GLB | Current world is largely procedural; authored vehicles/props would improve silhouette and storytelling | Modeling, export QA, licensing, payload and integration costs | Adopt as source-asset workflow; replace procedural assets only after A/B validation |
| GLSL | Existing weather, sky, water and effects already use shaders | Compile failures, device variance, overdraw | Extend only for measured visual benefit; add fallback and quality tier |
| Anime.js | No demonstrated motion gap beyond GSAP | Another animation runtime and ownership rules | Defer |
| Theatre.js | Could author exact camera shots for story/showcase | New authoring pipeline and runtime integration | Prototype offline for one shot; adopt only if it beats data-driven GSAP/Three choreography |
| ShaderGradient | Useful for controlled abstract studio backdrop | Generic gradient conflicts with Deccan Ridge identity | Defer; never substitute for the authored environment |
| Vanta / ScrollShaders | Background/scroll effects | Competes with world render and visual direction | Reject for gameplay; no genuine scroll shader use case now |
| ThreeUI | Potential 3D-space controls | Race HUD is DOM/canvas-overlay and must stay readable/accessibile | Defer unless a cockpit diegetic UI prototype proves usability |
| UI kits (Kokonut, ReactBits, Fancy Components, Feraui, Watermelon UI, 21st.dev, Aceternity, Skiper, Vengence, Motion Primitives, Dice UI, Base UI, Tailark) | Useful interaction patterns and primitives, not a cohesive game interface | Distinct aesthetics, dependency growth, accessibility/licensing review per component | Research only; prefer native project components and copy interaction ideas, not demos |
| Webflow Made in Webflow, Supahero, Layers, OriginKit, Craftwork, Behance, Refero, MotionSites, Scrolltide, UberDesigner, K95 | Composition and motion research | Inspiration is not implementation evidence; brand copying risk | Reference board only; adapt principles to Deccan Ridge and original brand |
| VoltAgent / awesome-design-md, Coolors, TasteSkill | Discovery and token exploration | Curated lists and generated palettes are not quality or compatibility evidence | Use for discovery; DESIGN.md remains source of truth |
| Poly Haven | Potential CC0 HDRIs/materials/models | Individual file still needs compatibility and visual validation | Approved candidate source; log each chosen asset and retain source/license record |
| gstack | Structured product/design/engineering/browser review | Workflow may make broad automated edits or merge changes | Optional human-run checklist; never grant autonomous destructive merge authority |
| Open Design | UI/motion prototyping workspace | Prototype may not map to maintainable code or brand tokens | Optional design exploration; implementation must be rebuilt and verified in repo |
| Playwright CLI | Browser flow, screenshots, video and traces | Browser install/runtime and GPU variation; deterministic visual baselines need care | Adopt as QA direction; add focused critical-path browser checks when the app can run in CI |
| Awesome lists | Find alternatives | Listing is not a security, maintenance, license or fit guarantee | Discovery only; evaluate repository, releases, license and bundle |
| GetLayers, MotionSites, UberDesigner, OriginKit | Visual exploration | Generated design can dilute the identity | Optional inspiration only; use project tokens and code review |

No new runtime dependency is justified by this assessment. Official guidance: [R3F introduction](https://r3f.docs.pmnd.rs/getting-started/introduction), [R3F performance pitfalls](https://r3f.docs.pmnd.rs/advanced/pitfalls), [Three GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html), [GSAP context](https://gsap.com/docs/v3/GSAP/gsap.context%28%29/), [Blender glTF export](https://docs.blender.org/manual/en/3.3/addons/import_export/scene_gltf2.html), [Poly Haven license](https://polyhaven.com/license), [Playwright trace viewer](https://playwright.dev/docs/trace-viewer).

## Required evaluation before a dependency

Record purpose, current implementation, observable benefit, stack compatibility, measured compressed and parsed size, runtime/GPU cost, maintenance activity, license, accessibility, integration work and regression surface. A prototype must be removable and compared on the same scene/device. Reject any proposal justified only by trend, screenshots or list membership.

## Current change evaluations

### Data-driven Deccan Ridge route profiles

- **Purpose / current gap:** Replace the current single 600-point loop as the only available topology with authored route variety while preserving the recognizable Deccan Ridge world and current course.
- **Visual and player benefit:** Different corner rhythm, elevation and landmarks can make courses and mission objectives genuinely distinct; cosmetic weather changes alone do not meet this goal.
- **Compatibility:** Keep the existing Three.js renderer and fixed-step simulation authoritative. The current global `pts`, `len` and 600-index lap contract feed terrain, road, scenery, collisions, rivals, map, checkpoints and cinematics; profile selection changes `rr`/`ry` before engine construction so all consumers rebuild from the selected path without changing those contracts.
- **Bundle / GPU cost:** No new runtime dependency or external asset is proposed. Render one active course at a time; compare trackside draw calls, geometry and boot cost against the unchanged circuit.
- **Maintenance / licensing:** Prefer original procedural route data with named landmarks and validation. New external assets are not required; retain the procedural fallback and existing provenance rules.
- **Accessibility:** Course selection and route descriptions must work by keyboard and touch, expose meaningful names, and not rely on color alone.
- **Integration / regression:** Keep the existing circuit as the default and preserve local-save schema. Three procedural profiles are selectable from a native, keyboard-operable menu control; changing profile persists only its ID and reloads the world. Each profile now supplies a distinct procedural terrain palette; Reservoir adds spillway/ferry structures; Monsoon adds a pass-through tunnel and ridge weather station. Unit tests cover default geometry/palette, bounds, loop continuity, route separation and brake-checkpoint generation. Manual desktop smoke confirmed Reservoir M01 and Monsoon Circuit with 11 rivals and a changed minimap. Full route reset, weather, story-objective, mobile and representative-device profiling remain open; routes share the Deccan terrain topology and roadside population.

### Resolved: Three/Drei peer mismatch

- **Original issue:** The production build reported that Drei's nested `three-mesh-bvh` imports `BatchedMesh`, which the pinned Three 0.147 package does not export. Dependency inspection found Drei transitive packages declaring Three peer floors at 0.151 and 0.159.
- **Resolution:** Drei and its transitive packages were removed. The current showcase uses native R3F controls and a receive-shadow floor; the production build completes without the `BatchedMesh` warning.
- **Compatibility:** The authoritative procedural game, custom shader chunks, post pipeline, shadows and R3F showcase all use the shared Three version. A renderer update could alter shader compilation, color management, shadow results, WebGL behavior and types; no renderer upgrade was needed to resolve the build issue.
- **Bundle / GPU cost:** No size or GPU comparison has been captured. A newer Three build may change parsed bundle size, shader features and GPU work; compare the production build and fixed browser scenes before accepting a change.
- **Maintenance / licensing:** Three and the implicated packages are existing permissively licensed dependencies; no new runtime package is needed. Continue pinning exact versions and inspect their release notes and licenses before any change.
- **Accessibility:** The peer warning has no observed accessibility impact; preserve existing keyboard, touch and reduced-motion behavior during any renderer evaluation.
- **Integration / regression:** Three 0.147, React 18 and R3F 8 remain pinned. Typecheck, unit tests, asset validation, repository checks and production build pass. A full device/browser matrix is still outstanding; do not treat the warning resolution as visual or performance signoff.

### Resolved: removing Drei from the isolated vehicle showcase

- **Original purpose:** The installed Drei package pulled nested gain-map and BVH packages that declared newer Three peers than the pinned Three 0.147 runtime. The showcase only used `OrbitControls` and `ContactShadows`.
- **Resolution:** Replaced orbit controls with a small imperative camera-orbit component supporting pointer drag and wheel zoom. Replaced contact shadows with a receive-shadow floor and restrained studio shadow color.
- **Bundle / GPU cost:** Drei and its transitive packages are no longer installed; the production bundle transforms 63 modules. No device GPU benchmark is available.
- **Maintenance / licensing:** This keeps only existing MIT dependencies and limits custom maintenance to the small camera helper.
- **Accessibility:** Preserve dialog focus trapping, Escape close and a close button; pointer controls remain supplementary, not a keyboard-only requirement.
- **Integration / regression:** Typecheck, unit tests, asset checks, repository checks and production build pass; the showcase was reopened in the browser and the build warning is absent. This does not constitute roster-wide or device-specific visual signoff.

### Vitest 4.1.12 test-tool upgrade

- **Purpose / resolved gap:** The prior Vitest 3.2.7 dependency tree had one moderate and two critical `npm audit` advisories (`@vitest/mocker`, `tinypool` and Vitest).
- **Observable benefit:** Vitest 4.1.12 is installed and `npm audit --audit-level=moderate` reports zero vulnerabilities; this does not claim to improve player-facing visuals or runtime safety.
- **Compatibility:** Registry metadata confirms Vitest 4.1.12 supports Vite 6, and Node `>=24`; this worktree runs Node 26.13.0 with Vite 6.4.6. Existing tests use the stable `describe`/`it`/`expect` API.
- **Bundle / GPU cost:** Dev-only dependency; no change to production JavaScript, renderer or GPU work is intended. Registry unpacked size is about 1.91 MB.
- **Maintenance / license:** Exact candidate release is MIT-licensed; retain exact pin and lockfile.
- **Accessibility:** No runtime UI or accessibility impact.
- **Integration / regression:** The current required checks pass. Three, React and R3F runtime versions remain unchanged.
