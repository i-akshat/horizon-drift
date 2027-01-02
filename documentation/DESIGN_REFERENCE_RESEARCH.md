# Design Reference Research

Assessment date: 2026-12-31. This is an inspiration index, not permission to copy code, layouts, imagery or identity.

## Visual direction

The core art direction is an industrial mountain proving ground: black-blue asphalt and sky, signal orange for action, amber for mechanical warmth, cyan for telemetry/weather, Saira Condensed display, Space Grotesk interface and JetBrains Mono data. Preserve breathing room and the regional place identity of Deccan Ridge. Avoid generic purple gradients, universal glass panels, racing-game clichés applied without purpose and brand mimicry.

| Reference cluster | Research focus | Horizon Drift translation |
|---|---|---|
| ThreeUI, ShaderGradient, Vanta, ScrollShaders | Depth, shader response, controlled motion | Use existing world shaders for weather/terrain; only test abstract effects in isolated studio context |
| Theatre.js, GSAP, Anime.js, Animation Master, Lenis, Scrolltide | Timing, camera choreography, scroll behavior | GSAP for DOM motion, game loop for world/camera; other tools require a specific prototype |
| React UI references (Kokonut, ReactBits, Fancy Components, Feraui, Watermelon, 21st.dev, Aceternity, Skiper, Vengence, Motion Primitives, Dice UI, Base UI, Tailark) | State clarity, composition, accessible primitives, responsive behavior | Extract a useful interaction pattern, then implement through project tokens |
| Webflow Made in Webflow, Supahero, Layers, OriginKit, Craftwork, Behance, Refero, MotionSites, UberDesigner | Hero framing, editorial hierarchy, image treatment, motion pacing | Apply to game launch/menu/briefing without turning into an agency landing page |
| K95 | High-end brand consistency and transition restraint | Study pacing, negative space and image composition only; no copied wordmark, palette, typography or branded content |
| VoltAgent / awesome-design-md, Coolors, TasteSkill | Token discovery and reference finding | Compare ideas against current tokens and contrast; never auto-replace palette |
| Poly Haven, Blender, Khronos glTF | Environment and authored asset production | Source an individual asset only after visual, technical and license review |
| GetLayers, MotionSites, UberDesigner, OriginKit | AI/design discovery | Treat outputs as sketches; verify original visual direction and implementation quality |

## Questions to answer during a design study

1. What is the hierarchy in the first two seconds?
2. Which element is the actual next action?
3. Does the composition communicate place and speed?
4. Is the camera move motivated by player, vehicle or story?
5. Can all key information be read over a dark, bright, wet and moving background?
6. Does motion preserve control, focus and reading order?
7. Does the treatment work in Hindi and on narrow screens?
8. What exact principle is being adapted, and what will be deliberately different?

## Research log convention

For every adopted idea, record URL, capture date, page/section, observation, original project adaptation, relevant component, license status, and a screenshot or local capture if permitted. For reference galleries, record no source assets unless individually licensed. A visual reference never validates functionality or performance.

## Live browser game reference studies (2027-01-02)

| URL | Date | Observation (Observed vs Documented) | Adopted into Horizon Drift | Explicitly Rejected | License status |
|---|---|---|---|---|---|
| `https://valefreedrive.org/` | 2027-01-02 | Observed HTTP 200 light portal wrapping a cross-origin iframe (iframe interaction blocked by sandbox). Observed cohesive overcast "Forest After Rain" cedar palette, dark translucent corner HUD pills, and documented `Render scale` / `Road reflections` GPU toggles. | Added live `RENDER SCALE` (`60%–100%`) and `ROAD REFLECTIONS` controls inside Settings (`js/11-story-cinematics.js`, `js/10-cinematic-detail.js`) while keeping single-origin bundled hosting. | Portal wrapper, cross-origin iframe focus friction, and mandatory walk-to-car + ignition (`F`→`E`) entry friction. | Reference-only (no assets/code copied) |
| `https://highvalegame.org/` | 2027-01-02 | Observed HTTP 200 dark portal whose embedded game crashed on load due to a cross-origin ES module MIME error (`supra.meshopt.js`). Documented Near-Miss Nitro refills (`+18%`), 90s Canyon Rush, and 6-climate switcher. | Added high-speed `NEAR MISS · +18% NITRO` rival pass reward with per-rival cooldown (`js/05-driving-race.js`) and Hindi toast translation (`js/16-i18n-runtime.js`). | Cross-origin unbundled ES module CDN imports, ad/widget-heavy portal clutter, dark-scrimmed hero thumbnail, and rebinding `P` away from Pause. | Reference-only (no assets/code copied) |
