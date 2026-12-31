# Visual art direction

## Identity

Horizon Drift is an atmospheric mountain racing experience rooted in the Deccan Ridge. Its visual language joins road engineering, local roadside life, weather and intimate character moments. The landscape should feel lived in and geographically coherent; regional detail comes from authored places and story context, not decorative motifs.

## Composition

- The road, vehicle and next decision are the primary focal points.
- Give turns and ridgelines readable silhouettes before adding small detail.
- Keep negative space around the horizon and preserve visual access to road edges, apexes and traffic.
- Use roadside objects as landmarks and story evidence; vary spacing and grouping to avoid procedural wallpaper.
- Place menu and story surfaces over calm areas of the world and keep the primary action stable.

## Color and light

Use the tokens in `DESIGN.md` as the UI source of truth: deep mineral surfaces, warm signal orange, restrained mechanical amber, and cyan for telemetry/context. The world uses basalt, dusty soil, muted vegetation, worn asphalt and weather-shifted sky. Do not turn the environment into a neon palette.

- Day: natural warm key, legible terrain and restrained highlights.
- Dusk: warm low sun, long directional shadows, cool ridge separation.
- Night: readable headlamp and roadside visibility; preserve dark adaptation and avoid crushing road detail.
- Storm: diffuse contrast, visible wetness and spray cues that do not obscure braking or track edges.
- Dawn: soft cool ambient with a controlled warm horizon and readable low road.

Light should reveal surface form. Keep bloom, reflections and emissive accents subordinate to the road and car. Review wet asphalt and glass at multiple camera angles to avoid mirror-like plastic appearance.

## Materials and vehicles

Preserve coherent roughness and scale across procedural world textures. Asphalt needs enough texture to read at speed without high-frequency shimmer. Use metallic paint highlights selectively, physically restrained glass, dark rubber and visible wheel/brake separation. The R3F showcase may elevate the selected car with a studio stage, but it never becomes the gameplay vehicle or a second race simulation.

## Cinematic and interface language

Use authored camera beats to establish place, reveal a character reaction, then return control. Radio transcripts and speaker identity remain readable when narration is available. Motion is motivated, skippable and reduced-motion aware. UI should read like race-control instrumentation: explicit labels, stable hierarchy, readable mono telemetry and clear focus. English and Hindi share the same hierarchy without forcing condensed Latin styling onto Devanagari.

## Effects and restraint

Use rain, spray, smoke, dust, reflections and lens effects only when their material and gameplay causes are visible. Effects must not hide the road, car silhouette, HUD values or safety cues. Keep quality fallbacks and device cost attached to every new effect; a source-level shader addition alone is not a quality claim.

## Review checklist

Before visual signoff, capture the same camera/viewport in day, dusk, night and storm at low, medium and high quality. Review menu, selected car, road edge, distant ridge, wet reflections, HUD contrast and Hindi text. Record browser, viewport, DPR and actual frame-time data. No such visual signoff is claimed by this document.
