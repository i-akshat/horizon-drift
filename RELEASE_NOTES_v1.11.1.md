# Horizon Drift v1.11.1

## Camera correction
- Reframed the default chase view farther behind and slightly higher, with a closer look-ahead target for a stable natural angle.
- Reworked the wide and hood views as distinct camera distances and heights.
- Added damped turn-follow, a bounded speed-based field of view, and automatic orbit recentering after drag.
- Pressing C resets orbit before cycling camera views; transitions back from cinematic/photo framing are smoothed.

## Dynamic 3D vehicle selection
- Added a live 3D garage vehicle preview with an automatically turning platform, gentle vehicle motion, and pointer/touch drag orbit.
- The preview uses the selected car's actual current body, paint, stance, and aero parts.
- It renders only while the garage is open to limit GPU cost and pauses its animation when closed.

## Verification
- JavaScript syntax checks passed for every project script.
- `git diff --check` passed.
- Hosted/local browser visual preview was unavailable in this session, so camera tuning is source-verified but not visually confirmed here.
