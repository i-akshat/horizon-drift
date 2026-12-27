# HORIZON DRIFT — NARRATIVE CONTINUITY LEDGER

## Timeline
4:15 PM story start → Race 1 shakedown → Race 2 benchmark → Race 3 wet test →
Race 4 north descent (fault revealed after finish) → Emergency Bay 4 decision →
Race 5 final leg (continue path only) → evidence submission → 6:00 PM plant closes →
Monday-morning epilogue (receipt acknowledged). 5:55 PM flash-forward and the
0.14 s / 12 s homologation figures are checklist-sourced context (see STORY_BIBLE flags);
they are not contradicted by anything playable.

## Knowledge order (enforced by scene sequence in js/11-campaign.js)
| Beat | Player learns | Who knows what, when |
|---|---|---|
| Prologue | Closure facts; final test purpose | Raghav recognises the stamped reference (shown, unexplained) |
| After R1 | Trace number == bracket stamp | Elena suspects process failure; asks for raw data |
| After R2 | Elena signed the old clearance | Elena discloses voluntarily; Raghav recognises drawing number |
| After R3 | Amended sheet ≠ parts ledger | Raghav admits he never checked the ledger/history |
| After R4 | Front-left brake fault is real | Elena + Raghav each state responsibility; player decides |
| After R5 | Complete record submitted | Fault remains open; pace recorded separately |

Rules: no character states a finding before its beat; Dev Malik (deceased driver) is
never confused with Devendra Rao (electrician); the fault is never hinted as resolved.

## Prop continuity
Stamped bracket reference: detail (Prologue) → question (Act I) → old photograph (Act II)
→ ledger mismatch (Act III) → signed record (Act V/ending). Brass key & setup notebook:
Bay 7 framing props in prologue/garage dressing. Signed clearance: Act II → Act IV → ending.
Labelled brake assembly: quarantined in every ending; Raghav labels it himself (Epilogue B/C).

## State dimensions (never merged — Spec §17.7)
1. Safety/mechanical: brake fault open from Race 4 reveal in ALL routes.
2. Evidence integrity: full trace+records submitted in all endings.
3. Pace/commercial: varies with Race 5 result; never alters 1 or 2.
Ending selection reads exactly these three from save state (`computeEnding()` in 11-campaign.js).

## Save schema (hd-campaign-v1)
version, next chapter (0–5), choice, brakeFault, ending, condition %, dirt, damage zones,
per-race results {place,total,bestLap,target}, seenIntro. Settings are separate
(`hd-settings-v1`). Restarting a race never clears condition or the fault.
Free Drive writes neither save.
