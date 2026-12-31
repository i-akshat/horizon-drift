# Technology and Library Evaluation

Assessment date: 2026-12-31. This records the repository as inspected at v1.20.0. Recheck versions and licenses when a dependency is proposed.

## Current architecture

The live game is a classic Three.js world booted by `src/main.tsx` and the ordered `js/01…16` scripts. The React 18.3 / R3F 8 / Drei 9 stack is already in use for the isolated `ShowcasePilot` vehicle modal. GSAP 3.12.5 is bundled and exposed to the legacy UI. The simulation and world must remain authoritative in that existing engine. A modal R3F Canvas is a distinct presentation context; it must not claim ownership of race state or become a second live track.

R3F 8 is paired with React 18 in the current dependency set. R3F's own guidance warns against per-frame React state updates and recommends imperative mutations for frame-rate work. Therefore React owns low-frequency UI, while the game loop owns physics, camera and world motion. Do not upgrade React/R3F/Three as a side effect of visual work.

## Decision matrix

| Candidate | Current gap / intended value | Cost and risk | Decision |
|---|---|---|---|
| Three.js | Existing authoritative world renderer, procedural track and GLSL | Current legacy and TS boundaries need careful adapters | Keep authoritative; improve in place |
| React Three Fiber | Isolated car showcase exists; reusable composition can help studio views | Extra WebGL context/GPU memory; React frame loop could compete | Keep isolated; benchmark context loss and close/unmount cleanup |
| Drei | OrbitControls, ContactShadows used by showcase | Broad import increases bundle and shader/resource surface | Keep only named imports already needed; add helpers one at a time |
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
