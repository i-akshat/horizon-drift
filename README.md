# Horizon Drift

A 3D browser racing game built with **Three.js `0.147.0`**, **React 18**, **TypeScript**, **React Three Fiber / Drei**, **GSAP `3.12.5`**, and custom **GLSL** shaders.

**Play Live:** https://horizon-drift.akshatverma.workers.dev/

---

## Features

- **Deccan Ridge Mountain Circuit & 46-Car Garage:** Open the searchable 46-car garage (`Q`) with live 3D preview and an optional **R3F Studio** viewer, then race **Circuit** (3 laps with traffic), **Time Attack** (1 solo lap), or **Drift Test** (1 solo lap).
- **Custom 3D & GLSL Pipeline:** Hydraulic-eroded terrain with 4-level geometry clipmaps, Rayleigh/Mie atmospheric sky, planar-reflected water, volumetric fog, ACES filmic tone mapping, 4-wheel brake thermal/wear/fade simulation, and sampled Web Audio engine loops.
- **English-Only Interface:** Clean English UI, telemetry, and control reference.

---

## Development & Build

Requires **Node.js 20+** and **Python 3.10+**.

```bash
npm ci
npm run dev          # Start Vite dev server
npm run typecheck    # TypeScript strict check
npm run test:unit    # Run Vitest simulation & event bus tests
npm run verify:assets # Validate runtime assets & manifest
npm test             # Run repository, syntax, pause & scope checks
npm run build        # Build production bundle to dist/
npm run preview      # Preview production dist/ build
```

Production static assets are built to `dist/` and deployed via Cloudflare Workers (`wrangler.jsonc`).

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
| `Q` | Open / Close 46-Car Garage |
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

## License

Copyright © 2026 Akshat Verma. All Rights Reserved. See [LICENSE](LICENSE).
