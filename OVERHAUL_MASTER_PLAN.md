# HORIZON DRIFT — Complete Story, UI/UX, Camera & Gameplay Overhaul Blueprint

**Repository:** `https://github.com/i-akshat/horizon-drift`  
**Title:** Horizon Drift — The Factory's Final Lap (*The Last Signal*)  
**Target Release:** `v1.16.0`

---

## 1. Critical Bugs & Architecture Issues Identified

| # | Issue | Source Files | Impact | Planned Fix |
|---|---|---|---|---|
| 1 | **Post-Race Cutscene vs `#mission-board` Collision** | `js/09-story-audio.js`, `js/11-story-cinematics.js` | On `hd:mission-complete`, `#mission-board` opens immediately while `#hd-cutscene` opens 350ms later, stacking two modal dialogs. | Sequence cleanly: **Race Finish → Post-Race Cutscene (`C01`–`C04` / `E00`) → `#mission-board` (Result + Emergency Bay 4 Choice + Next Briefing)**. |
| 2 | **Mid-Race Story Interference** | `js/10-cinematic-detail.js`, `js/05-driving-race.js` | `#hd-obj-chip` remains pinned at top-center during live laps. | Suppress `#hd-obj-chip` and all story banners during active racing (`locked === false`). |
| 3 | **Hidden Race Telemetry (`#sub`)** | `css/style.css`, `js/05-driving-race.js` | `#spd { display: none !important }` hides `#sub`, removing Position, Lap/Sector, and Elena's live gap readout. | Add `#hd-race-pill` in `13-dynamic-hud.js` displaying Position (`P1 / 12`), Lap/Sector, Elena gap (`ELENA +14m`), and Drift score. |
| 4 | **Broken Pause → Main Menu** | `js/10-cinematic-detail.js`, `js/11-story-cinematics.js` | Clicking `MAIN MENU` while paused triggers `enterMainMenu()`, opening the suppressed `#hd-main-menu`. | Rewire `#hd-to-menu` to cleanly exit pause/race state and call `window.HD_CINEMATICS.showMenu()`. |
| 5 | **Distant Default Chase Camera** | `js/05-driving-race.js` | `view = 0` sits `10.5m` back and `3.8m` high (`lookAhead: 3.8m`), making the car feel small and detached. | Lower and tighten chase cam (`6.6m` back, `2.25m` high, `lookAhead: 12m`), add cornering/drift swing, horizon roll, and 4 modes (`C` key). |

---

## 2. Story Overhaul & Pure-Race Narrative Architecture

### Core Rule: Zero Mid-Race Interference
- **During a race (`Ready → Set → Go! → Chequered Flag`):** Pure driving. No story popups, no dialogue cards, no `#hd-obj-chip` banner. The Race 4 front-left brake fault is communicated physically (asymmetrical pull under braking, glowing FL disc, FL brake sparks, and `FL FAULT` in `#hd-brake-telemetry`).
- **Between races:** Every race completion flows into a dedicated multi-beat 3D cutscene with SVG character portraits, animated radio waveform, and distinct camera cuts, followed by the `#mission-board` classification, consequence summary, and next-sector briefing.

### Canon Progression (4:15 PM → 6:00 PM)
1. **C00 · Prologue — *The Place That Made Us*** (Vanguard Plant 4 / Bay 7):
   - **Meera Joshi** delivers the 6:00 PM decommissioning reality without false promises.
   - **Raghav Nair** hands Arjun his father's brass key and checks the salvaged front-left bracket.
   - **Elena Vance** sets the 5-sector raw telemetry rules.
   - **Arjun Mehta** commits to putting Project Kestrel #04 on the record.
2. **Race 01 — *The Last Shift*** (Plant 4 Access Road · Cold Slicks):
   - **C01 Post-Race Cutscene — *A Number in the Margin*:** Nikhil flags an unmatched component reference in the trace margin; Arjun connects it to the stamped FL bracket; Elena demands a ridge comparison.
3. **Race 02 — *The Benchmark*** (Deccan Ridge · Crosswind):
   - **C02 Post-Race Cutscene — *The Old Photograph*:** Elena discloses she signed the old clearance after Dev Malik's fatal wet-weather test; Raghav insists he built to the drawing he was given.
4. **Race 03 — *The Warning Light*** (Cloud Line · Fog Bank):
   - **C03 Post-Race Cutscene — *What the Ledger Says*:** Kavita Menon proves the amended inspection sheet mismatches the archived parts ledger; Raghav admits he checked the bracket but never checked the history; Devendra Rao warns backup power in Bay 3 is being cut early.
5. **Race 04 — *The Hardest Choice*** (North Quarry Descent · Wet Braking):
   - **C04 Post-Race Cutscene — *Emergency Bay 4*:** The front-left brake trace fails under wet load. Elena owns her clearance sign-off; Raghav owns his unverified fabrication; Arjun faces the **Emergency Bay 4 Choice** on `#mission-board`:
     - **FILE THE FAULT — STOP THE TEST** → **Ending A (The Honest Stop)**
     - **CONTINUE TO THE GANTRY** → **Race 05**
6. **Race 05 — *The Glorious Burn*** (Plant Gantry Return · Dusk):
   - **E00 Final Consequence & Epilogue — *After the Noise*:** Distinguishes pace result (**Ending B** if met, **Ending C** if missed), mechanical fault (FL assembly quarantined), and evidence integrity (all signatures on record). Plant 4 closes on schedule.

---

## 3. UI/UX, Landing Page, Main Menu & Garage Overhaul

### A. Multi-Shot Landing Page (`#hd-landing-hero`)
- Automatic 3-shot 3D director cycling every 4.5s (low-angle Kestrel #04 hero → Plant 4 & horizon sweep → rear aero tracking) behind the hero typography and `ENTER VANGUARD PLANT 4 →` CTA.
- Live WebGL/Soundtrack status indicator (`The Last Horizon`).

### B. Grand Live 3D Main Menu (`#hd-menu-shell`)
- **5-Sector Campaign Progress Strip:** Visual status bar for `01 LAST SHIFT` → `05 GANTRY` directly on the menu.
- **Interactive 3D Controls:** Camera pills (`HERO 3/4`, `FL BRAKE`, `HORIZON`, `REAR`) and live weather/time pills (`DUSK`, `DAY`, `NIGHT`, `STORM`).
- **Functional Modals:** `CASE FILE` (crew dossier & timeline), `SETTINGS` (Master Volume, Music Volume, Quality Tier `high`/`medium`/`low`, Reduced Motion), and `CREDITS`.
- **Pause → Main Menu:** Clean handoff from in-race pause (`#hd-to-menu`) back to `#hd-menu-shell` with no duplicate overlays.

### C. In-Race HUD & Garage (`js/13-dynamic-hud.js`, `css/style.css`)
- **Live Race Telemetry Pill (`#hd-race-pill`):** Top-center pill showing `P1 / 12`, `SECTOR 01/05` (or `LAP 1/3`), `ELENA +12m` / `-5m`, and live drift score.
- **SVG Radial Tachometer (`#hd-hud-tach`):** Live SVG RPM arc (`#hd-t-arc`), digital km/h, 6-speed gear readout, and NOS bar.
- **4-Corner Brake Telemetry (`#hd-brake-telemetry`):** Live `FL` / `FR` / `RL` / `RR` temperatures with flashing `FAULT` alert on `FL`.
- **Radar Minimap (`#map`):** Circular glassmorphic radar bezel (`border-radius: 50%`, subtle border/shadow).
- **Garage (`#garage`):** Unified typography (`Space Grotesk` / `JetBrains Mono` / `Saira Condensed`), expanded `164px` 3D preview stage, and `3/4 HERO`, `FL BRAKE`, `REAR AERO`, `REV ENGINE` tools.

---

## 4. Camera, Car Visuals & GLSL FX

### A. 4-Mode Race Camera (`js/05-driving-race.js`)
- `view = 0` (**Low Action Chase**, default): `dist: 6.6 + min(2.2, speed * 0.025)`, `up: 2.25`, `lookAhead: 12.0`, dynamic lateral cornering/drift swing (`-l * 0.06`), subtle roll (`-steer * 0.018`), and speed-reactive FOV (`62° → 80°` + boost kick).
- `view = 1` (**Far Tactical Chase**): `dist: 13.5`, `up: 5.4`, `lookAhead: 8.0`.
- `view = 2` (**Hood / Bonnet Cam**): `dist: -0.35`, `up: 1.38`, `lookAhead: 24.0`.
- `view = 3` (**Roof / Telemetry Cam**): `dist: 1.6`, `up: 2.15`, `lookAhead: 18.0`.

### B. Car Finish & GLSL FX (`js/12-glsl-fx.js`)
- Clearcoat (`1.0`, roughness `0.06`) & `envMapIntensity: 1.5` on `paint`.
- Exhaust shift/boost backfire flash on gear upshifts and nitro boost.
- Custom GLSL Fresnel volumetric gantry searchlights, front-left brake fault sparks (`THREE.Points`), wet-weather rear tyre spray, and screen-space speed lines + rain lens streaks.

---

## 5. Verification & Release Checklist
1. `node --check` on all modified/new JS modules (`05`, `09`, `10`, `11`, `12`, `13`).
2. Full browser verification at `http://localhost:4173/`:
   - Loading → Multi-shot Landing → Main Menu (camera/weather pills, 5-sector strip, modals) → Prologue Cutscene → Race 1 (HUD, `C` camera cycle, Pause → Main Menu) → Garage (`Q`) → Practice Run.
3. Commit, tag `v1.16.0`, push to `origin/main`, and publish GitHub release.
