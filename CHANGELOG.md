# CHANGELOG

## v1.26.0 (2027-01-02)

- **Per-course records:** Best lap, best drift score/multiplier, machine and ghost lap are stored for each Deccan Ridge course in `hd-records-v1` through a validated parser (`HD_STORAGE.parseCourseRecords` / `parseGhostLap`). A legacy `hd-best` value is migrated once when no course records exist; `hd-best` is still written alongside new best laps for older builds.
- **Ghost lap replay:** Non-drift practice laps sample a pose every 0.1 s (up to 1800 samples) and save the ghost with each new best lap. The next run replays it as a translucent cyan car; `K` toggles the ghost and stores `hd-ghost` (`on`/`off`; the earlier `V` hint belonged to rain). The HUD delta compares the live car's route progress with the ghost's time at the same progress (`buildGhostTimeline` / `ghostDeltaAt`), so `−` means ahead and `+` means behind.
- **Records and completion UI:** The paddock adds a `RECORDS` control, best-lap / best-drift / ghost summary rows and a Records modal listing all three courses with the active-course badge, a two-step clear confirmation (removes `hd-records-v1` and `hd-best`), focus management and a status message. Practice completion now names the course and car and shows new-best tags, best multiplier, best drift and `GHOST SAVED`. English and Hindi cover the new labels, toasts, confirmation copy and completion text.
- **Tests:** Added deterministic unit coverage for ghost recording/sampling/parsing, ghost timeline projection and deltas, and course-record payload validation (43 tests total), plus a repository wiring check for records/ghost storage, runtime and UI.

## v1.25.0 (2027-01-01)

- **Persistent garage paint:** Per-car paint choices are stored in `hd-paint-v1` through a validated parser (`HD_STORAGE.parseGaragePaintMap` / `normalizePaintHex`) and applied whenever a car is selected. The garage paint row highlights the saved finish, adds a factory-finish reset control, translates its labels/swatch names/accessible names in Hindi, and dispatches the effective paint to the isolated studio. Existing saves remain untouched.
- **Filtered roster navigation:** Arrow keys / Home / End now step only through the filtered roster (including search results), Enter in search selects the first match, Escape clears a non-empty search before closing, and focus returns to the selected car after re-render.
- **Drift combo multiplier:** Consecutive drift points build a 1.8 s chain worth up to 3× points (`HD_SIM.createDriftCombo` / `stepDriftCombo`). Wall or heavy landing impacts end the chain immediately; the drift banner and race pill show the live multiplier.
- **Tests:** Added deterministic unit coverage for combo tiers/timeout/impact handling and corrupt/out-of-range paint save parsing, plus a repository wiring check.

## v1.24.0 (2027-01-01)

- **Three courses:** Ridge Circuit stays the default. Reservoir Loop and Monsoon Ascent add their own centerline, elevation, terrain colors, and landmarks (spillway and ferry; tunnel and weather station). The paddock course menu saves `hd-track-profile` and rebuilds the world.
- **Rival racecraft:** Eleven named rivals use pace, bend grip, wet pace, reaction, and lane profiles, and ease into a clear line around slower traffic instead of snapping across the road.
- **Tire temperature:** On-road lateral damping and steering response now follow tire grip.
- **WATERLINE endings:** M09’s three-site survey changes the ending score, Prakash’s C04 line, and the final evidence card. A large progress jump records every missed radio window. Campaign saves move to schema v3, keep only conversation and objective keys, and migrate legacy `hd-waterline` / `hd-waterline-v2` blobs.
- **Showcase:** Removed `@react-three/drei`. The isolated studio uses native pointer and wheel orbit plus a receive-shadow floor, which drops the Three `BatchedMesh` build warning.
- **Interface:** Course names follow the selection in English and Hindi, including the live FPS line. Touch controls capture the pointer. Garage filters, cameras, and paint expose pressed state, and focus returns to the opener. Narrow screens keep controls inside the safe area.
- **Assets:** Manifest entries carry SHA-256 digests. The validator rejects a bad digest or a broken SVG. The race-control favicon path was repaired. The seven engine loops remain unverified for redistribution.

## v1.23.1 (2026-12-31)
- **Car Engine Audio Overhaul:** Added per-engine acoustic tuning profiles for all 7 supplied recordings (`valkyrie`, `f1-gtr`, `m4-gt3`, `jesko`, `s1-pikes-peak`, `s15-2jz`, `huayra-r`), trimmed OGG Vorbis loop padding for click-free looping, split tyre/wind noise into uncorrelated buffers, removed steering-angle pitch wobble, added upshift torque-cut & exhaust pops, added turbo blow-off valve chirps on lift-off, and added an authoritative `HD_AUDIO.rev()` for the Garage `REV ENGINE` button.
- **Music & Collision Audio Fixes:** Fixed soundtrack muting while driving above 4 m/s with balanced dynamic mix across menu, garage, pause, and racing; added `dt`-normalized fading, autoplay retry cooldown, `localStorage` mute persistence, `hd:mute-change` sync, and forwarded waveform/peak arguments to `beep()` for punchy low-end collision impacts.
- **Rendering, Draw Calls & Zero-GC Loops:** Removed duplicate headlight `SpotLight`/cones, duplicate start-gantry cloth flags, and duplicate `webglcontextlost` listeners; added per-particle gravity & life-based color fade plus `prefers-reduced-motion` gating for speed lines; instanced 29 streetlights (56 fewer draw calls); hoisted scratch vectors/quaternions in `reflect()`, `race()`, and crowd animation loops; added HUD DOM ref caching & dirty checks.

## v1.23.0 (2026-12-31)
- **Dusk Graphics:** Reduced dusk fog density and added cool distance haze, subtle cool-shadow grading, and more restrained grain and vignette to separate the road, car and distant ridge.
- **WATERLINE M09:** Added three visible low-road workshop survey gates. Slow down in each marked zone to inspect workshop access, the power line and water exposure. Results show inspected and missed sites and do not block campaign progression.
- **Campaign Continuity:** Preserved M06 radio recall and M07 brake care as saved story evidence; expanded the M09 workshop-survey notebook record.
- **Dashboard & Showcase:** Refined the in-race HUD layout and improved the isolated 3D GT studio presentation without taking ownership of the live race renderer.
- **Verification:** TypeScript, unit, repository and asset checks passed; production build passed with the existing Three/Drei `BatchedMesh` compatibility warning. Browser visual review is still pending in this environment.

## v1.20.0 (2026-12-31)
- **Hindi localization:** Added a persistent English/Hindi selector in Settings and translated the landing screen, race menu, pause/settings controls, control card, WATERLINE mission briefings, radio lines, conversations, notebook entries, endings, and dynamic result panels.
- **Devanagari typography:** Added Noto Sans Devanagari with system fallbacks and adjusted Hindi interface tracking for legibility.
- **Dynamic interface coverage:** Localized late-rendered race and story UI without adding work to the simulation or render loop.


## v1.19.1 (2026-12-31)
- **Pause → Main Menu Reset:** Returning to the main menu from a race pause now calls `HD_RACE.preparePractice()` before `showMenu()`, and `showMenu()` clears `HD_STORY_MODE`, `HD_RACE_ACTIVE` and garage race state so a previous run can no longer block menu input or wrongly keep the race flagged active.
- **Story Mission Restart & Completion Guards:** Pause-restart re-enters the active WATERLINE mission (`startWaterlineMission`) instead of dropping into practice; mission and practice completion handlers are gated on `HD_RACE_ACTIVE`; `startWaterlineStory` resets a completed save and refreshes the story menu label; notebook/ending close paths no longer dead-end and Escape with the menu hidden returns to the main menu.
- **Garage & Menu State Fixes:** Fixed a `previewScene` TDZ crash in the `hd:car-change` listener by registering it after initialisation; closing the garage now reopens the menu when appropriate; opening the garage from the menu and starting a race no longer leaves the menu stuck.
- **Cinematic Detail API & Reduced Motion:** Completed the `HD_CINEDETAIL` export (`setMusicVol`, `applyQuality`, `setShake`, `setReduced`); Reset Defaults restores master gain 0.82; reduced-motion now defaults to the OS `prefers-reduced-motion` setting unless an explicit `hd-reduced` ('1'/'0') preference is stored, and animation guards check `hd-reduced-motion` on `<body>`.
- **Dialog Accessibility:** Settings, Credits, Exit confirmation, notebook, story briefings/cinematics, practice results, pause overlay and exit standby screen now expose dialog roles/labels, move keyboard focus into the active dialog, trap `Tab`/`Shift+Tab` within it, restore focus to the opener on close, and keep focus stable when modal content re-renders.
- **Mobile, Landscape & Short-Viewport Layout:** Modal cards stay within narrow viewports (`box-sizing:border-box; max-width:100%`); touch D-pad is hidden under the landing, menu and cutscenes; garage stacks and scrolls as a single panel below 860px instead of overlapping; compact rules for screens under 560px/520px height fix pause overlay overflow and reflow race HUD, race pill and touch pad in mobile landscape.
- **Branding & Docs:** `LICENSE` now names the Deccan Ridge Mountain Circuit instead of the retired "The Factory's Final Lap" title, and `README.txt` was rewritten for the WATERLINE canon, current controls, build gate and Wrangler deployment flow.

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

