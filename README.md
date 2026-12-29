# Horizon Drift

A story-driven 3D browser racing game built with **Three.js `r147`**, **GSAP `3.12.5`**, and custom **GLSL** shaders.

**Play Live:** https://horizon-drift.akshatverma.workers.dev/

---

## Features

- **46-Car Garage & Race Modes:** Open the searchable 46-car garage (`Q`) and race **Circuit** (3 laps with traffic), **Time Attack** (1 solo lap), or **Drift Test** (1 solo lap).
- **Custom 3D & GLSL Pipeline:** Hydraulic-eroded terrain with 4-level geometry clipmaps, Rayleigh/Mie atmospheric sky, planar-reflected water, volumetric fog, ACES filmic tone mapping, 4-wheel brake thermal/wear simulation, and sampled Web Audio engine loops.
- **English-Only Interface:** Clean English UI, telemetry, radio transcripts, and control reference.

---

## Quick Start

No build step is required. Serve the repository root over HTTP (internet access is required on first load for CDN libraries and web fonts):

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in a modern desktop or mobile browser.

---

## Controls

| Input | Action |
|---|---|
| `W A S D` / Arrow Keys | Drive & Steer |
| `Space` | Drift |
| `Shift` | Boost (Nitro) |
| `C` | Cycle 4 Drive Cameras (Chase, Wide, Hood, Roof/Alt) |
| `B` | Cinematic TV Cameras |
| `U` | Cycle HUD Mode (`Engineer`, `Visor`, `Minimal`) |
| `Q` | Open / Close 46-Car Garage (Practice) |
| `T` / `J` | Jump Time of Day / Toggle Timelapse |
| `V` / `F` / `X` | Toggle Rain / Wet Road / Reflections |
| `G` | Jump to Town |
| `O` | Photo Mode (Depth of Field) |
| `Drag` / `Scroll` | Look Around / Zoom |
| `R` | Reset Car to Track |
| `M` | Mute / Unmute Audio |
| `P` / `Esc` | Pause / Resume |
| `H` | Show / Hide Controls Card |

---

## Verification

Run the repository verification suite:

```bash
npm test
```

---

## License

Copyright © 2026 Akshat Verma. All Rights Reserved. See [LICENSE](LICENSE).
