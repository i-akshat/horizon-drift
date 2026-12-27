# HORIZON DRIFT — ENDING VARIATIONS

Selection logic (`js/11-campaign.js > computeEnding`): reads only saved state —
Emergency Bay 4 choice + Race 5 result. Full prose in-game: `js/10-story-data.js > endings`.

## Ending A — The Honest Stop
- **Condition:** player chose FILE THE FAULT at Emergency Bay 4 (Race 5 not driven).
- Evidence sealed and submitted complete; final leg marked NOT ATTEMPTED.
- Plant closes 6:00 PM. No miracle, no coward framing — stopping is a complete decision.

## Ending B — The Complete Record
- **Condition:** player continued, and Race 5 pace met its target (≤3:30 total or P2+ of 12).
- Pace strengthens the unit's case; brake fault remains OPEN and assembly quarantined.
- Plant still closes on schedule; specialist unit may be considered separately.
- Never states the factory or all 450 jobs were saved.

## Ending C — The Unfinished Signal
- **Condition:** player continued, pace target missed.
- Commercial case weakened; truth still submitted whole; crew does not regret telling it.
- Sad, specific, dignified — honesty is never framed as pointless.

## Shared invariants (all endings)
Plant closes. Evidence survives. Receipt ≠ approval. Pace ≠ safety.
Monday-morning epilogue reflects the actual choice/results stored in the save
(condition %, fault state, per-race results shown in the epilogue card).
