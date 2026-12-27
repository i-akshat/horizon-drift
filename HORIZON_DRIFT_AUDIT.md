# HORIZON DRIFT — REPOSITORY AUDIT (Phase 1)

Baseline audited 2026-12-27 against the supplied Definitive Upgrade Specification (2),
the Feature Research Catalog, the Brand Pack, `references.txt` / `ref.txt`, and the
actual builds in this workspace. **The code is the source of truth** (Spec §0.2).

## 1. What actually exists

| Artifact | State |
|---|---|
| `Horizon_Drift.html` (monolith, superseded) | Full arcade race: procedural terrain + hydraulic erosion, WFC town, traffic/crowd, rivals (3 laps), day/night + weather systems, nitro pickups, cones, cinematic TV cams, photo mode, synthesized Web Audio. No menu, no story, no garage. Backed up outside the repo. |
| `zip.zip` ("v1 split") | Monolith split into `index.html` + `css/style.css` + `js/01–07` with a 40-car fictional garage (`Q`). |
| `Horizon_Drift_v2.zip` ("v2 split") | **Adopted as the new repo base.** v1 split + garage roster replaced by 40 real-world-named cars with cyl/RPM/turbo/top-speed data, a `SPEC={a,t,g}` driving refactor, `08-engine-smoke.js` (per-cylinder engine voices, tyre smoke, wet-grip scaling), small bloom tweak. |

Adopted layout (this repo): `index.html`, `css/style.css`,
`js/01-core.js` … `js/08-engine-smoke.js`, plus new modules added by this overhaul
(`09-story-audio.js`, `10-story-data.js`, `11-campaign.js`, `12-menu.js`),
`sounds/music/the-last-horizon.mp3`, `assets/brand/logo.png`.

## 2. Architecture map (v2 base)

- **Entry/loop:** `index.html` loads Three r147 (CDN) then classic scripts 01→08 in order (shared global lexical scope — order is load-bearing). Animation loop lives at the end of `07-garage.js`: `drive → clip → extras → race → game → ext…ext6 → ext4/ext5 → reflection → render → fog/GI post → bloom → ACES composite → minimap`.
- **Renderer:** custom multi-pass pipeline (main HDR target + depth, volumetric fog + SSGI/SSR-wet pass, 2-level bloom, ACES composite with motion blur, DOF in photo mode, film grain/vignette/CA). PCF-soft shadows following the car; PMREM IBL from the sky shader; planar-reflection water.
- **Vehicle:** `drive()` in `05-driving-race.js`; `SPEC.a/t/g` = accel/top-speed/grip multipliers set by the garage (07) and scaled by rain in 08. Handbrake (Space) lowers lateral damping; wet = shoreline proximity; off-road from radial distance to the loop centreline.
- **Race director:** `race()` (positions, 3 rivals with gap-based pace), `restart()` (grid + countdown), `game()` (clock/laps/best in `localStorage hd-best`, finish at 3 laps).
- **Audio:** single `AudioContext` (`au`) created on first key/pointer gesture; saw+square engine through lowpass, band-pass tyre noise, rival Doppler voices (in `06`), wind noise (ext6 in `06`). No music path existed.
- **Persistence:** only `hd-best` (best lap) and `hd-car` (garage pick). No settings store, no campaign save.
- **Input:** keyboard + touch pad; drag-look camera; blur clears keys. No gamepad.

## 3. Spec-vs-repo gaps (assumed vs actual)

The specifications describe `STORY.md`, `STORY_BIBLE.md`, `js/09-story-audio.js`,
`sounds/engines/`, `wrangler.jsonc`, a 46-car roster, tyre/brake temperature systems
and a campaign — **none of these exist in any build** (verified: zero occurrences of
"Kestrel", "Arjun", "story", "campaign", "menu" in all code before this overhaul).
They are treated as target-state requirements, not descriptions. This overhaul
creates the missing systems additively (new modules 09–12) without rewriting 01–08
beyond: loop hook, rival rubber-band reduction, and a settings/applied-grip bridge.

## 4. Canon conflicts found (flagged, not silently resolved)

1. Story title: "The Factory's Final Lap" (Spec §§1,5; Catalog; Brand; Checklist)
   vs "Horizon Drift — The Last Signal" (Spec §17.1 canon bullet).
2. Checklist-only details with no spec§17 counterpart: 5:55 PM flash-forward,
   0.14 s homologation margin vs 12 s finish window.
3. Catalog specifies a **Monday-morning epilogue**; Spec §17 epilogue is same-evening.
   → Reconciled in `STORY_BIBLE.md` as: closing evening → evidence submission →
   Monday-morning epilogue (recorded as an interpretation, owner may override).
4. v2 garage uses real-world car names/trademarks; canon hero car is the fictional
   Project Kestrel #04. → Story Mode locks the car to Kestrel (teal, stock scale/SPEC);
   garage experimentation is Free-Drive-only and never touches campaign state (§8/§19.6).
5. MP3 has no ID3/license metadata → rights recorded as "supplied by project owner,
   confirm before commercial release" in credits; game degrades silently without it.

## 5. Risks & constraints

- Classic-script global scope: new modules must load after 01–08 and only *wrap*
  existing functions (`extras`, camera via a new `ext7()` loop hook), never duplicate
  controllers/state stores (Spec §19.1.2).
- Headless/low-end frame rates are dominated by the post stack; quality tiers must
  degrade pixel ratio/shadows/fog-HQ live (Spec §19.13).
- Story races reuse the existing circuit/races (5 legs = 5 runs with authored
  conditions/briefings), preserving the loop geometry and physics.
- `restart()` resets grid/countdown but not cosmetic campaign state — Kestrel
  condition persists across restarts by design (Spec: restart must not erase faults).

## 6. Implementation plan (this overhaul)

1. `09-story-audio.js` — soundtrack + audio states/ducking/settings bridge (Spec §4).
2. `10-story-data.js` — dialogue, briefings, endings, radio lines (Spec §17.13 texts).
3. `11-campaign.js` — campaign state machine, versioned save, Kestrel condition,
   sectors/events/replay, Emergency Bay 4 decision, endings (Specs §§5,17,19.4–19.7).
4. `12-menu.js` — landing + cinematic opening (Sequences A–F), interactive menu,
   settings/credits, accessibility (reduced motion, gamepad, focus-loss), `ext7()`.
5. `css/style.css` additions; `index.html` script tags + brand favicon.
6. Docs: `STORY_BIBLE.md`, `DIALOGUE_SCRIPT.md`, `CINEMATIC_SCRIPT.md`,
   `RACE_BRIEFINGS.md`, `RADIO_TRANSCRIPTS.md`, `NARRATIVE_CONTINUITY.md`,
   `ENDING_VARIATIONS.md`, `README.md`, `CHANGELOG.md`.
7. Rival fairness pass in `05` (gap clamp ±9–12 → ±3 with clamp, authored tops +
   difficulty multiplier applied in campaign/settings bridge).
8. Final verification only (Spec §12/§19.17 matrices), corrections, test report,
   commit + push to github.com/i-akshat/horizon-drift.

## 7. Must remain untouched

Terrain/erosion/clipmap generation, WFC town + interior mapping, road/kerb build,
tree instancing, car loft/driver/wheels, sky/water/post shaders, crowd/traffic
systems, existing control scheme and key bindings, garage roster data (Free Drive).
