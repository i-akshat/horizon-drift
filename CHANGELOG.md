# CHANGELOG

## v1.19.0 (2026-12-30)
- **Vite, React 18 & TypeScript Foundation:** Replaced CDN Three.js/GSAP dependencies with a reproducible Vite + TypeScript + React 18 build outputting to `dist/` (`wrangler.jsonc` updated to `./dist`).
- **R3F + Drei Studio Pilot & Design System:** Added `AGENTS.md`, `DESIGN.md`, `src/ui/design-system/tokens.css`, typed event bus (`src/core/events/bus.ts`), and an isolated R3F + Drei 3D vehicle showcase (`R3F STUDIO` in Garage).
- **Focused Horizon Drift Identity & English-Only Scope:** Removed Vanguard Plant 4, Project Kestrel #04, "The Factory's Final Lap", and the multilingual `#hd-lang` selector; centered the experience on Deccan Ridge circuit racing, the 46-car garage (`Q`), Circuit / Time Attack / Drift Test modes, dynamic weather/time, and 4-wheel brake telemetry.
- **P0/P1 Stability & UI Fixes:** Fixed `pS` TDZ crash in `js/05-driving-race.js`, `#story-intro` double-overlay & HUD bleed-through, `#hud-mode` toast overlap, `RPM`/`NOS` label clipping, `Q` shortcut on Main Menu, and mobile 2-column utility button alignment.
- **Automated Verification:** Added Vitest unit tests (`tests/unit/simulation.test.ts`), Python asset validator (`scripts/validate_assets.py`), and expanded `tools/verify_repo.js`.

## v1.18.2 (2026-12-28)
- **Unified Presentation & Menu Authority:** Removed duplicate menu/settings/camera controllers so one authoritative system drives the Landing Hero, Main Menu, Cutscenes, Modals, and Pause Overlay.
- **Story & Case File Overhaul:** Elevated dialogue and mission briefings across all 5 sectors and 6 cutscenes; added a two-tab **Case File** modal with Crew Roster portraits and an unlockable **Evidence Locker** (`EV-01`–`EV-06`).
- **UI, Cards, Buttons & Exit Game:** Redesigned landing, menu, modal, and pause cards; added interactive 5-sector weather/time previews in the Main Menu; added **Exit Game** confirmation and Shift Ended screen; added live readouts and **Reset Defaults** in Settings.
- **Controls, Audio & Pause Stability:** Fixed pause/resume edge cases (tab visibility, modal/garage guards, finish lock), gamepad disconnect input clearing, road wetness sync, and 15-language UI support.
- **Packaging & Verification:** Added `LICENSE`, `package.json`, `README.md`, and `tools/verify_repo.js`.

## v1.18.1
- Complete camera pipeline fix (zoom, horizon reset, menu drag/scroll orbit, TV cam guard).
- Replaced all 46 car names with original invented models.
- Fixed golden-hour freeze, rain/wetness sync, and adaptive pixel-ratio cap.
