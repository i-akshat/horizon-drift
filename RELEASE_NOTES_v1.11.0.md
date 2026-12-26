# Horizon Drift v1.11.0

## Vehicle and handling
- Added per-vehicle body surfacing, wheelbase, track width, and canopy/roofline variation on top of the six handling classes.
- Matched selected-car setup through the visible stance and handling profile.
- Added practice event selection: Circuit with traffic, solo Time Attack, and solo Drift Test.
- Exposed the supplied engine-recording mapping in the garage and tightened exact-model sound selection.
- Added tire/brake temperature telemetry and handling effects, plus the story's left-front brake fault and warning beat.

## Reference and story continuity
- Added REFERENCE_AUDIT.md covering supplied story/code files, rendering vocabulary, game list, sites, frameworks, archives, screenshots, and audio reference.
- Clarified that story stages are five distinct regions on one connected course, not independent maps.
- Updated the story bible and player guide to match actual simulated systems and remaining limits.
- Kept practice garage selection before the run and the story vehicle inspection between completed missions.

## Verification
- `node --check` passed for every JavaScript file.
- `git diff --check` passed.
