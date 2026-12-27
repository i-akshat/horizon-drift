# HORIZON DRIFT — FINAL TEST REPORT (Spec §12 / §19.17 matrices)

Environment: OpenCode in-app Chromium (headless software GL), 1280×900 viewport,
Windows. Headless frame rate ~3–4 fps at full post load — **not** representative of
GPU hardware; no FPS claim is made for real devices. All JS passes `node --check`.
Zero uncaught console errors across every run below.

## Passed (observed in the running game)
- Landing → cinematic opening (Plant 4 night shots + Kestrel hero orbit seen), SKIP → menu state.
- Story flow: prologue dialogue → Chapter 1 briefing (conditions/target/Kestrel condition) → START RACE.
- Racing: countdown, campaign chip + objective, sector radio, slip radio, nitro pickup (+drift),
  wet/off-road handling paths exercised, minimap.
- Finish → **Test Report**: pace (target/clock/place of 12, best lap, sectors) separated from
  mechanical condition and evidence integrity; event log (overtakes/contacts).
- **Replay**: enter (replaying=true, bar visible), exit restores report/state.
- Service Kestrel: cosmetic service message shown; brake fault (when open) unchanged.
- Race 4 → report (fault revealed after continue) → Act IV scene → **Emergency Bay 4 decision**
  panel (both plain-language options) → CONTINUE → Chapter 5 briefing (choice saved `go`).
- **Ending B** epilogue panel from saved state (fault OPEN line, Monday receipt text).
- Settings: music slider persists to `hd-settings-v1` (0.5 verified in storage); credits panel shows.
- Garage (existing v2 UI) opens and picks cars in Free Drive context.
- Save: campaign progress (`hd-campaign-v1`) persists across reloads (next/choice/fault/ending probed).

## Partial / API-assisted (honest limits)
- Races were finished with a test autopilot + progress jumps (`mine=begin+1805`) and chapter
  jumps (`HD.campaign.jumpToChapter`) rather than full natural plays in the harness.
- Ending A ("stop") rendered via `forceEnding('A')` path sharing `showEnding()`; the STOP
  button itself uses the same handler family as the verified GO button but was not clicked end-to-end.
- Screenshot tool in this harness clicks viewport-centre before capture; a few mid-flow
  screenshots therefore show post-click states. Probes (DOM/state) were used as primary evidence.

## Not tested / blocked
- Audible music output (autoplay policy + headless): element/state machine exercised,
  loudness not verified by ear. Waveform analysis done offline (see CHANGELOG).
- Gamepad input: no physical/gamepad device in harness; code path reviewed, hot-plug safe.
- Natural full playthroughs of all 5 races at race pace; 60 FPS on target hardware; mobile layout.
- Tyre/brake temperature: **not simulated — deliberately not displayed** (no fake telemetry).

## Known limitations
- Story Mode locks paint/body-scale/SPEC to Kestrel each frame; garage kit meshes may still
  show visually in Story if picked mid-session (functional lock holds; cosmetic edge case).
- Logo is the supplied raster master (1.4 MB PNG); vector master/variants still owed (brand handoff).
- Music license metadata unknown (no ID3); confirm rights before commercial release.
- Rival rubber-band reduced but not zero (±2.4–3 m/s authored clamp remains for field coherence).

## Defects found & fixed during verification
1. `Float32Array.set(a,b,c)` misuse in particle spawns (v2 base) — RangeError froze loop at speed. Fixed.
2. Missing `new` on helicopter `BoxGeometry` — class constructor TypeError. Fixed in monolith lineage.
3. Campaign finish latch re-fired Test Report over scenes/decision every ~1 s. Fixed (mode-gated latch + tracking stop).
4. Report/scene panel overlap (scene did not hide report). Fixed (`hidePanel()` in `showScene`).
5. Ending could render under the main-menu panel. Fixed (campaign `showPanel` hides menu panels).
6. Race started via API stayed in landing state → car permanently locked. Fixed (`HD.menu.toGame()` on `beginRace`).
7. Replay sample guard rejected low-FPS recordings. Fixed (game-clock-based sampling, ≥4 samples).
8. Report hard-coded "of 4" with a 12-car field. Fixed (`rivals.length+1`).
