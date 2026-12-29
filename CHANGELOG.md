# CHANGELOG

## v1.19.0 (2026-12-29)
- **Hidden-state regression fixed:** `[hidden]` now always hides (`display:none!important` in `css/polish.css`). This removes the legacy story-intro ghosting behind the landing page and main menu, fixes the Evidence Locker tab showing the crew roster at the same time, and stops the title screen from being painted behind the main menu.
- **Build label:** Landing and Credits now render a single build constant that matches `package.json` (`v1.19.0`).
- **Garage close flow:** Closing the garage (×, Esc or Q) without starting a run now returns to the main menu instead of leaving an empty "Race Paused" overlay on screen.
- **Practice restarts:** Starting or restarting Circuit / Time Attack / Drift Test now always places the car on the grid with a clean camera and rivals, and the restart prompt keeps the event type you were driving.
- **Mission board focus fix:** Closing the mission board (starting a race, or the next briefing) now releases keyboard focus and the board no longer swallows key events while hidden. Previously the first key press after clicking **Start race** was lost (W did not register, P did not pause).
- **Leaving a run:** Returning to the main menu from the pause overlay, or exiting to the title / Shift Ended screens, now ends the active run cleanly (`HD_RACE_ACTIVE`, garage lock and audio pause state are reset) instead of keeping the old run flagged as active.
- **HUD spacing:** The Music / Audio buttons no longer overlap the bottom-right tachometer panel (8 px gap at 1440×900).
- **Pause overlay labels:** Authored uppercase pause labels are preserved (`EXIT GAME`), and the debrief cutscene title keeps its placement/result suffix on every beat.
- **Repo verification:** `tools/verify_repo.js` now checks the global `[hidden]` rule, build-label/package version sync, and i18n table shape.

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
