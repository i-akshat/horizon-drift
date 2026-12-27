# Horizon Drift v1.17.0 — Core Architecture, 4-Wheel Brake Physics & Studio UI Overhaul

- **Simulation vs. Presentation State Separation:** Separated `paused` physics from 3D rendering (`window.HD_PRESENTATION_ACTIVE()`) in `07-garage.js` and `11-story-cinematics.js` so the 3D world, sky/water shaders, and camera choreography stay alive during the Landing Page, Main Menu, and Post-Race Cutscenes.
- **Real 4-Wheel Independent Brake & Thermal Model:** Replaced the shared `brakeTemp` scalar in `05-driving-race.js` with independent `brakes.{fl,fr,rl,rr}` simulation (bias, lateral cornering load transfer, airflow & wet cooling, pad wear, temperature-dependent fade, and physical FL yaw pull + pressure drop on `frontLeftBrakeFailed`), wired directly into `13-dynamic-hud.js` and a new `#hd-mobile-fault` pill for mobile viewports (`<= 600px`).
- **Studio-Grade UI/UX Polish:** Added mouse-following spotlight glow (`--mx`, `--my`) on menu buttons, magnetic pull on the landing CTA, chamfered card geometry on `#mission-board` and `#garage`, atmospheric film grain, live soundtrack equalizer bars, telemetry scramble reveal on the menu kicker, and dynamic 5-sector campaign progress state (`hd-campaign-v1`).
- **Resilience & Telemetry:** Added `window.HD_PERF` (`fps`, `frameTimeMs`, `drawCalls`, `triangles`, `pixelRatio`) and `webglcontextlost` / `webglcontextrestored` recovery handlers in `12-glsl-fx.js`.

Live: https://horizon-drift.akshatverma.workers.dev
