# HORIZON DRIFT — The Factory's Final Lap

A story-driven 3D arcade racer in the browser. One final evaluation of Project
Kestrel #04 before Vanguard Plant 4 closes at 6:00 PM: five races, a mechanical
investigation, crew dialogue between every run, and an Emergency Bay 4 decision
your pace can never erase.

**Play:** open `index.html` (or serve the folder: `npx serve .` — needs internet
for Three.js/fonts CDNs on first load). Click **START EXPERIENCE**, then choose
Story Campaign, Free Drive or Garage from the main menu.

## Controls
| Input | Action |
|---|---|
| W A S D / Arrows | Drive |
| Space | Handbrake / drift |
| Shift | Boost (nitro) |
| C | Camera views · B cinematic TV cameras · O photo mode |
| T / J / V | Jump time of day / timelapse / rain |
| G | Visit town · Q garage · R reset · M mute · P pause · Enter restart · H hide help |
| Drag / scroll | Look / zoom |
| Gamepad | Left stick steer, RT gas, LT brake, A drift, X boost, Y camera, Start pause |

Story scenes: CONTINUE/SKIP buttons (or Space). Settings: volume mix, difficulty,
graphics quality, subtitles, reduced motion, camera shake, fullscreen.

## Structure
```
index.html          shell + HUD + script order (load-bearing)
css/style.css       HUD + brand/menu/story UI (graphite/steel/signal-red)
js/01-core.js       renderer, noise, hydraulic erosion, terrain clipmaps, WFC town
js/02-road-trees.js road ribbon, kerbs, procedural forest
js/03-car.js        Kestrel hypercar loft, driver, wheels, FX cones (vapor/jets)
js/04-sky-water-post.js sky/sun/IBL, Gerstner lake + planar reflection, fog/bloom/ACES post
js/05-driving-race.js input, driving model (SPEC), rivals, race director, collisions
js/06-world-and-life.js traffic, crowds, grandstands, balloons, birds, gantry, rain
js/07-garage.js     40-car garage (Free Drive), needs-assist pylons loop hook lives here
js/08-engine-smoke.js per-car engine voices, tyre smoke, wet grip
js/09-story-audio.js  "The Last Horizon" soundtrack states/ducking + persistent settings
js/10-story-data.js dialogue, briefings, radio, decision, endings text
js/11-campaign.js   campaign state machine, Kestrel condition, Test Reports, replay, endings
js/12-menu.js       landing, cinematic opening, main menu, settings, credits, gamepad, ext7 hook
sounds/music/the-last-horizon.mp3   menu composition (3:59)
assets/brand/       logo.png (raster master), favicon.svg
```
Classic scripts share one global scope by design — load order matters; new systems
wrap existing functions instead of replacing them.

## Features
Procedural eroded terrain, WFC town with interior-mapped buildings, spline traffic
and crowd steering, rival AI (12-car field), spring suspension + Ackermann/differential
feel, wet-weather grip, volumetric fog, planar-reflection Gerstner lake, wingtip
vortices, shock diamonds, nitro pickups, knockable cones, photo mode, cinematic TV
cameras, synthesized engine/tyre/rival/wind audio + soundtrack with dialogue ducking,
campaign save (versioned), Kestrel condition persistence, sector timing, race replay,
three endings from saved state.

Docs: `HORIZON_DRIFT_AUDIT.md` (Phase-1 audit), `STORY_BIBLE.md`, `DIALOGUE_SCRIPT.md`,
`CINEMATIC_SCRIPT.md`, `RACE_BRIEFINGS.md`, `RADIO_TRANSCRIPTS.md`,
`NARRATIVE_CONTINUITY.md`, `ENDING_VARIATIONS.md`, `CHANGELOG.md`, `TEST_REPORT.md`.

No AI-generated video is used anywhere — all cinematics are real-time 3D.
Music licensing: supplied for this project; confirm rights before commercial release.
