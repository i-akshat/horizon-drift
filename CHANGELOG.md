# CHANGELOG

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
