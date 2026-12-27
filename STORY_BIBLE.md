# HORIZON DRIFT — STORY BIBLE (Canon)

Authority: Definitive Upgrade Specification §17 (canon lock) + Feature Catalog §1/§4
+ Brand Handoff + Remaining-Work Checklist §3. Where sources conflict, the conflict
is recorded below with the interpretation adopted in-game (owner may override).

## Identity
- Game title: **Horizon Drift**. Campaign: **The Factory's Final Lap**.
  §17.1 also calls the story identity "Horizon Drift — The Last Signal" — **conflict
  flagged**; in-game UI uses *The Factory's Final Lap* (majority of sources).
- Main-menu composition: **The Last Horizon** (soundtrack, `sounds/music/the-last-horizon.mp3`).
- Organisation/place: Vanguard Motors **Plant 4**, **Deccan Ridge** test route (WFC town at TX/TZ + lakeside loop).
- Hero vehicle: **Project Kestrel #04** — fixed in Story Mode; garage experimentation is Free-Drive-only.

## Timeline (locked)
- 4:15 PM — story begins. Crew attempts one final independent evaluation of Kestrel #04.
- 5:55 PM — flash-forward beat (checklist §3; represented in the opening cinematic's
  factory sequence framing, kept subtle). 0.14 s homologation margin is distinct from
  the 12-second finish window (checklist §3; not conflated with race targets in-game).
- 6:00 PM — **the plant closes in every ending. No ending guarantees 450 jobs or reverses closure.**
- Monday morning — epilogue: review team acknowledges *receipt*, not approval.

## The five races (scenes only BETWEEN races, never interrupting a live race)
1. The Last Shift / Access Road — shakedown (dry, afternoon)
2. The Benchmark / Ridge — Elena Vance benchmark (dry)
3. The Warning Light / Cloud Line — wet test begins (rain, golden hour)
4. The Hardest Choice / North Descent — wet descent; front-left brake fault
   **revealed after the finish**; Emergency Bay 4 decision follows the race
5. The Glorious Burn / Gantry — final leg (only if the player continues)

## Characters (voice lock — Spec §17.3)
- **Arjun Mehta** — returning driver, former junior chassis technician. Guarded →
  direct → calm/accountable. Notices physical details; plain statements; never an action hero.
- **Raghav Nair** — master fabricator. Made the replacement bracket from a drawing he
  believed corrected; never demanded archived verification. Dry workshop shorthand →
  deflection → precise admission ("I checked the bracket. I didn't check the history.").
- **Elena Vance** — test driver/auditor who signed the old clearance. Precise, procedural,
  competitive; responsibility stated without seeking absolution; never a villain.
- **Meera Joshi** — leads through closure without false promises. Plain, humane, direct.
- **Kavita Menon** — evidence-led; finds amended-sheet vs parts-ledger mismatch; stakes her name on it.
- **Devendra Rao** — maintenance electrician; backup-power shutdown timeline. **Never confused with Dev Malik.**
- **Dev Malik** — test driver killed in the old wet-weather accident; remembered as a person
  (habits, notes, colleagues' memories). Never a ghost/narrator/plot device. No invented family/recordings.

## The mechanical truth (locked)
- Replacement bracket discrepancies (amended number vs ledger; dimensions agree, reference does not).
- Old brake discrepancy never reconciled; obscured by an amended inspection record.
- Race 4 reveals the **front-left brake fault** under wet braking. It is a story-critical
  authored finding — distinct from tyre/brake temperature (not simulated in-game; see Test Report).
- Emergency Bay 4 choice (after Race 4): **FILE THE FAULT — STOP THE TEST** vs
  **CONTINUE TO THE GANTRY** (fault stays recorded; car never cleared safe).
- Final report always separates **pace / mechanical condition / evidence integrity**.
  A pace result never erases a safety finding. No secret mastermind, sabotage, or rescue.

## Endings (state-derived, never a single morality score)
- **A — The Honest Stop:** player files the fault at Emergency Bay 4; evidence sealed; no final leg.
- **B — The Complete Record:** continued, pace target/position met; fault still open; unit review may follow.
- **C — The Unfinished Signal:** continued, pace target missed; truth still submitted.
All three: plant closes 6:00 PM. Full texts: `ENDING_VARIATIONS.md` / `js/10-story-data.js`.

## Props with continuity (Spec §17.10)
Brass workshop key · handwritten setup notebook · shift board · old team photograph ·
stamped bracket reference (detail → question → photograph → ledger → signed record) ·
amended inspection sheet · archived parts ledger · signed clearance · labelled brake
assembly · work light over the empty bench.

## Persistent systems in-game (`js/11-campaign.js`)
- Kestrel condition (cosmetic damage + dirt, serviced between races) ≠ brake fault (never serviced away).
- Knowledge order is enforced by scene sequence; characters cannot reveal findings early.
- Save schema v1 (`hd-campaign-v1`): next chapter, choice, fault, ending, condition, per-race results.
- Free Drive and Garage never write campaign state.
