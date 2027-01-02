Horizon Drift — Deccan Ridge Mountain Circuit
=============================================

Play: https://horizon-drift.akshatverma.workers.dev/

A 3D browser racing experience set on three Deccan Ridge circuits:
Ridge Circuit (default), Reservoir Loop, and Monsoon Ascent. The paddock
course menu saves the choice and reloads the world.
The production build is generated with Vite + TypeScript + React 18 and
bundles Three.js and GSAP locally (no CDN script dependency; fonts use
Google Fonts).

Modes & Campaign
----------------
- Interface and WATERLINE story text are available in English and Hindi;
  choose your language in Settings. The choice is saved in this browser.

- WATERLINE Story Campaign: 10 linked missions across 5 sectors, 6
  cinematics (C00-C05), 5 conversations, Bala's Notebook (NB-01..07) and
  three endings (A/B/C) shaped by campaign objectives and conversation choices. Cinematic
  beats are camera directed and offer optional English/Hindi read-aloud controls.
- M06 asks you to identify three named bends. M07 grades brake care at three
  quarry checkpoints. M09 has three workshop survey gates: slow down inside
  each marked zone to inspect access, power continuity and water exposure.
- Dusk presentation now uses lighter fog, cooler distant ridges and restrained
  grain/vignette to preserve visibility around the car and road.
- Circuit: 3 laps with 11 rivals.
- Time Attack: solo hotlap.
- Drift Test: solo drift-scoring lap.
- Course records: each of the three courses keeps its own best lap,
  best drift score/multiplier and saved ghost lap. The paddock RECORDS
  modal shows them; clearing requires a second confirmation. A saved
  ghost replays as a translucent car and its HUD delta compares lap
  progress (minus = ahead, plus = behind). K toggles the ghost; the
  ghost is recorded only on a new best Time Attack/Circuit lap.

The 46-car garage (Q) lets you browse, search, filter and customize cars
across six classes. Dynamic time-of-day, rain, wet-road and reflection
toggles run alongside 4-wheel brake temperature telemetry. Progress is
stored in browser local storage.

Controls
--------
WASD / Arrow keys : drive and steer
Space             : drift
Shift             : boost (nitro)
C                 : cycle drive cameras (low chase / far chase / hood / roof)
B                 : cinematic TV cameras
U                 : cycle HUD mode (Engineer / Visor / Minimal)
K                 : toggle saved ghost lap
Q                 : open or close the 46-car garage
T / J             : jump time of day / toggle timelapse
V / F / X         : toggle rain / wet road / reflection quality
G                 : jump to town
O                 : photo mode
Drag / Scroll     : look around / zoom
R                 : reset car to track
M                 : mute / unmute audio
P / Esc           : pause / resume
H                 : show or hide the controls card

Audio
-----
Seven short crossfaded engine loops (sounds/engines/*.ogg) are loaded
through the Web Audio API; UI cues, tyres, wind, rain and thunder are
synthesized. Music is sounds/music/the-last-horizon.mp3. See
docs/AI_ASSET_REGISTER.md in the internal workspace for provenance status.

Production references
---------------------
See DESIGN.md and documentation/ for the technology evaluation, 3D asset pipeline, animation specification, component review, asset license register, design research and browser QA plan.

Build & Verification
--------------------
npm run dev        local Vite dev server
npm run typecheck  TypeScript strict check
npm run test:unit  Vitest unit/simulation tests
npm run build      production bundle into dist/
npm test           repository integrity, syntax, pause and localization checks
npm run test:pause pause invariant tests

Deployment
----------
wrangler.jsonc configures the static-assets Worker "horizon-drift" to
publish ./dist. Cloudflare Workers is the canonical live site; pushing to
GitHub does not deploy, run Wrangler manually from the repo root.

Copyright (c) 2026 Akshat Verma. All Rights Reserved. See LICENSE.

