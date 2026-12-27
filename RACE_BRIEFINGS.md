# HORIZON DRIFT — RACE BRIEFINGS & TEST REPORTS

In-game source: `js/10-story-data.js > briefings`, rendered by `js/11-campaign.js`.
Briefings are also the player-facing delivery of §17.8 (title, purpose, objective, conditions).

| # | Title | Sub | Conditions | Target (3 laps) | Objective |
|---|---|---|---|---|---|
| 1 | The Last Shift | Access Road — Shakedown | Dry, afternoon | none (complete) | Complete the run. Learn the car. Bring the trace back whole. |
| 2 | The Benchmark | Ridge — Elena Vance | Dry | 3:50 total (or P2+ of 12) | Match benchmark pace — clock and position both count. |
| 3 | The Warning Light | Cloud Line — Wet Test | Rain, golden hour | 4:10 total | Complete the wet test; earlier braking, smoother steering. |
| 4 | The Hardest Choice | North Descent — Wet, Fading Light | Rain, golden hour | 4:20 total | Bring the car down intact; report pedal feel exactly. |
| 5 | The Glorious Burn | Gantry — Final Evaluation Leg | Clear, golden hour | 3:30 total | Complete the final leg with the fault recorded. |

Speaker lines (one per briefing, voice-locked):
1. MEERA — "Gate closes at six. The review team gets the run, the trace and the inspection record. That is what we can give them."
2. ELENA — "I will not slow down to make anyone feel better. Drive your own corners, Arjun."
3. KAVITA — "Rain on the ridge from now on. The road will tell you before the dashboard does. Listen to it."
4. RAGHAV — "Front-left has felt wrong since the descent started. I am not signing anything until we look at it properly."
5. ARJUN — "Then we send all of it."

## Test Report (after every race — Spec §17.8, Catalog §4.3)
Three columns, never merged:
- **PACE** — finish position, total time vs target, best lap, top speed, sector splits (200-pt marks).
- **MECHANICAL CONDITION** — Kestrel condition %; from Race 4 onward: front-left brake fault OPEN.
- **EVIDENCE INTEGRITY** — what's attached to the submission (trace / fabrication record / open fault).
Plus a timestamped event log (overtakes, contacts, off-road), and actions: Continue ▸ next act,
Watch Replay, Service Kestrel (cosmetic only), Retry (condition persists), Quit to Menu.
Footer on every report: *"A report receipt is not approval. A benchmark result is not proof a fault is resolved."*
