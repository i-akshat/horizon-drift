# HORIZON DRIFT — CINEMATIC SCRIPT (real-time 3D only; no video anywhere)

> Reference implementation from the definitive-upgrade branch (opening now live via `js/10-cinematic-detail.js`).
> Canonical production plan on main is `CINEMATIC_PLAN.md`.

Implementation: `js/12-menu.js` (Sequences A–F), `js/11-campaign.js` (scenes/decision/endings).
Camera ownership: menu module writes the camera only in landing/cinematic/menu states;
`drive()` owns it in game. Skip = any key/click after 0.7 s (except modifiers); skip always
applies the same state transitions as finishing. Reduced-motion: shots shorten ×0.5 and lock off.

## Opening — "The Last Horizon" (Spec §3)
| Seq | Shot | Camera | Sound |
|---|---|---|---|
| A Darkness | Near-black, one distant factory light, dust motes (ambient system) | Static wide on Plant 4 (WFC town) | Soundtrack fades in after first gesture; factory ambience distinct |
| B Vanguard Plant 4 | Layered industrial town, lit windows, practicals, haze, mountain silhouettes | Slow push-in toward the plant | Music continues under ambience |
| C The machine awakens | Project Kestrel #04 (actual player car, unaltered) | Low hero orbit, find-the-detail framing on the front-left/stamped reference | Music; engine silent |
| D The road | Mountain loop revealed: kerbs, lake, ridges | High dolly along the route | Music builds |
| E Title reveal | — | Road holds | Logo lockup + THE FACTORY'S FINAL LAP timed to the composition's first swell (not forced to an arbitrary timestamp) |
| F Interactive menu | World stays live behind UI (slow hero orbit) | Menu orbit around Kestrel | Continue (save-aware, disabled with reason), Story Campaign, Free Drive, Garage, Settings, Credits, Replay Opening |

## Chapter cinematics (Spec §5/§17.6 — scenes BETWEEN races only)
1. **The Last Shift / Access Road** — prologue dialogue in Bay 7 framing; stamped reference noticed, unexplained.
2. **The Benchmark / Ridge** — Act I: trace-vs-bracket exchange; Elena saves raw trace separately.
3. **The Warning Light / Cloud Line** — Act II: old photograph comparison; Elena discloses she signed first.
4. **The Hardest Choice / North Descent** — Act III ledger reveal; then Race 4 wet descent; Act IV quiet beat, separate responsibility statements, Emergency Bay 4 decision (no timer, no moral labels, no music steering the choice).
5. **The Glorious Burn / Gantry** — Act V quiet procedural upload; three report categories signed; epilogue imagery (Monday morning).

Camera language used: dolly push-ins, slow orbits, low-angle hero, establishing wides, trackside
broadcast cuts (`B` in Free Drive). No teleporting cuts except on shot boundaries; stillness is used
deliberately (Act IV opening beat).
