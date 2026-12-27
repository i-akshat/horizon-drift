# CHANGELOG

## Definitive Upgrade (this release)
Based on the v2 split build (`index.html` + `css/` + `js/01–08`, garage + engine-smoke),
which already contained the graphics overhaul (erosion, clipmaps, Gerstner lake,
volumetric fog, bloom/ACES, day-night/weather ext systems, pickups, cones, TV cams).

### Added
- **Audit** `HORIZON_DRIFT_AUDIT.md` — actual repo state vs spec assumptions, conflict log.
- **Soundtrack** `js/09-story-audio.js` — "The Last Horizon" (3:59, analyzed fade-in/out,
  climax ~3:48; deliberate fade-restart loop), dedicated music states
  (menu/garage/story/dialogue-duck/race/results), persistent settings with validated
  load + defaults, live quality switching (pixel ratio, shadow size, fog HQ).
- **Story data** `js/10-story-data.js` — §17 voice-locked dialogue (prologue + 5 acts),
  5 briefings with targets/conditions, Emergency Bay 4 decision text, 3 endings,
  telemetry-triggered radio lines. Mirrored in `DIALOGUE_SCRIPT.md` etc.
- **Campaign** `js/11-campaign.js` — state machine (briefing/race/report/scene/decision/
  ending/replay), versioned save `hd-campaign-v1` (validated; corrupt-safe), Kestrel
  cosmetic condition + dirt + scratch decals (serviceable) vs story brake fault (never
  cleared), sector splits, event log, Test Reports separating pace/mechanical/evidence,
  transform replay (bounded 2400 samples, 3 camera modes, restores live state on exit),
  per-race rival profiles + difficulty scaling, rain/grip-consistent conditions per chapter.
- **Menu & cinematics** `js/12-menu.js` — landing (brand logo), Sequences A–F opening
  (darkness → Plant 4 → Kestrel hero → road → title → interactive menu), skip/replay,
  Continue (save-aware), Settings (real controls only), Credits, Plant 4 sign + Bay 7
  dressing, gamepad polling, reduced-motion + shake scaling, `ext7()` loop hook.
- **Brand** — `assets/brand/logo.png` in landing/menu/credits, hand-made SVG favicon,
  palette applied across all new UI (`css/style.css` §story/menu system).
- **Docs** — STORY_BIBLE, DIALOGUE_SCRIPT, CINEMATIC_SCRIPT, RACE_BRIEFINGS,
  RADIO_TRANSCRIPTS, NARRATIVE_CONTINUITY, ENDING_VARIATIONS, README, TEST_REPORT.

### Changed
- Rival pace: hidden rubber-band clamp reduced (±9–12 m/s → ±2.4–3 m/s); pace is now
  authored per rival profile × difficulty (Spec §19.4 fair difficulty).
- Report field size corrected to the actual 12-car grid (`rivals.length+1`).
- Finish latch: campaign observer can no longer re-fire the report over scenes/decision.
- Campaign race starts now hand camera/state ownership to the game via `HD.menu.toGame()`.

### Preserved (untouched)
Terrain/erosion/clipmaps, WFC town, road/trees, car build, sky/water/post shaders,
crowd/traffic/grandstands, control scheme, garage roster (Free Drive), engine-smoke.
The pre-split monolith is backed up outside the repo (not shipped).
