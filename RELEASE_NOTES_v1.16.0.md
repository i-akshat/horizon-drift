# Horizon Drift v1.16.0 — Pure-Race Story Flow, 4-Mode Race Camera, Multi-Shot Landing & Telemetry HUD

- **Pure-Race Story Isolation & Sequenced Cutscenes:** Eliminated mid-race story popups and `#hd-obj-chip` banners so every race runs cleanly from lights-out to the chequered flag. Post-race consequences and multi-beat 3D cutscenes (`C01`–`C04`, `E00`) now play cleanly between races before opening `#mission-board`.
- **4-Mode Race Camera Overhaul:** Replaced the distant default chase camera with a tighter, lower `LOW CHASE` angle (`6.6m` / `2.25m`, `lookAhead: 12m`), dynamic cornering/drift lateral swing, horizon roll, and speed-reactive FOV (`62° → 80°` + boost kick), alongside `FAR CHASE`, `HOOD CAM`, and `ROOF CAM` (`C` key).
- **Grand Multi-Shot Landing & Main Menu:** Added a 3-shot auto-cycling 3D director to `#hd-landing-hero`, a 5-sector campaign progress strip on `#hd-menu-shell`, and fixed Pause → `MAIN MENU` (`#hd-to-menu`) and `#mission-board` z-index layering.
- **Live Race Telemetry Pill, Radar Minimap & Exhaust FX:** Added `#hd-race-pill` (live Position, Sector/Lap, Elena gap, active camera), circular glassmorphic radar minimap (`#map`), unified `#garage` typography, and exhaust backfire/shift flashes on gear upshifts.

Live: https://horizon-drift.akshatverma.workers.dev
