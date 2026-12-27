# HORIZON DRIFT — DIALOGUE SCRIPT

> Reference implementation scripts from the definitive-upgrade branch, merged into main for preservation.
> Canonical story bible on main is `STORY_BIBLE.md` (The Last Signal); where presentation differs (lap structure), the bible + `CINEMATIC_PLAN.md` win.

Source of truth in-game: `js/10-story-data.js` (`HD_STORY.scenes`). This document mirrors it.
Delivery notes follow the Spec §17.3 voice bible. Essential plot facts never live only in
optional lines; skipping a scene applies the same state changes (`js/11-campaign.js`).

## PROLOGUE — "The Place That Made Us" (90–150 s target, skippable)
- **MEERA:** "Gate closes at six. The review team gets the run, the trace, and the inspection record. That is what we can give them."
- **ARJUN:** "And if they like what they see?"
- **MEERA:** "Then they consider the unit. That is all I can promise."
- **RAGHAV:** "You always did ask for the part of the answer nobody can give you."
- **ARJUN:** "I learned here."
- **RAGHAV:** "You learned the easy bits here."
- *(action)* Raghav checks the front-left assembly one more time. His hand pauses at the stamped reference — and does not go on.

## AFTER RACE 1 — ACT I "A Number in the Margin"
- **ARJUN:** "That number on the trace. It is the same one stamped on the bracket."
- **RAGHAV:** "It is a drawing reference."
- **ELENA:** "Then the drawing should agree with the part."
- **RAGHAV:** "It does."
- **ELENA:** "The dimensions do. I asked about the reference."
- *(action)* Elena saves the raw trace separately from the summary. Nobody comments on that either.

## AFTER RACE 2 — ACT II "The Old Photograph"
- **ARJUN:** "You signed this."
- **ELENA:** "Yes."
- **ARJUN:** "Knowing the trace was open?"
- **ELENA:** "I signed the clearance that was put in front of me. I should have asked why the discrepancy was not attached."
- **ARJUN:** "That is not the same as answering me."
- **ELENA:** "No. It is not."

## AFTER RACE 3 — ACT III "What the Ledger Says"
- **KAVITA:** "The amended sheet has this number. The parts ledger has another. Look at the dates."
- **RAGHAV:** "The drawing I received carried the amended number."
- **KAVITA:** "Did you see the original ledger?"
- **RAGHAV:** "No."
- **KAVITA:** "Did you ask for it?"
- **RAGHAV:** "No."
- **RAGHAV:** "I checked the bracket. I did not check the history."
- **MEERA:** "Power to Bay 7 is cut at ten to six, people. Whatever this becomes, it becomes by then."

## AFTER RACE 4 — ACT IV "Emergency Bay 4" (quiet beat first; no live-race interruption)
- *(action)* The car ticks as it cools. Nobody speaks for a moment.
- **ELENA:** "I signed the clearance."
- **RAGHAV:** "I built the replacement."
- **ELENA:** "I should have stopped the review."
- **RAGHAV:** "I should have stopped the work."
- **ARJUN:** "Then we stop pretending the report is finished."
- **KAVITA:** "The fault stays open on the record either way. What changes is whether the run ends here — or at the gantry, with it attached."
- → **Decision UI** (exact wording in `js/10-story-data.js > decision`): FILE THE FAULT — STOP THE TEST /
  CONTINUE TO THE GANTRY. No moral labels, no timer.

## AFTER RACE 5 — ACT V "The Signal" (only on the continue path)
- **ELENA:** "The pace result is recorded."
- **KAVITA:** "The fault is still open."
- **RAGHAV:** "And the fabrication record is attached."
- **ARJUN:** "Then send all of it."
- **ELENA:** "All of it."
- Arjun's closing line *"At least this time, the record is true"* is held for the epilogue
  card only (Spec §17.6 — do not repeat it in trailers/loading/every ending).

## EPILOGUE — "After the Noise"
Imagery over text: workers take personal objects; Raghav labels the part himself;
Elena's signature remains; the ledger page is filed where the next engineer will find it.
Ending-specific paragraphs: see `ENDING_VARIATIONS.md`.
