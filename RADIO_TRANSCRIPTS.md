# HORIZON DRIFT — RADIO TRANSCRIPTS

In-game source: `js/10-story-data.js > radio`, triggered from real telemetry in
`js/11-campaign.js` (never from timers alone). Rules (Spec §17.9): brief, actionable,
subtitled on screen, throttled (4–20 s per type), never long confessions mid-corner,
essential evidence never exists only as a radio line.

| Trigger (real event) | Line |
|---|---|
| Race start | "All right. Clean run, honest trace. Bring it back whole." |
| Sector completed (each 200-pt sector) | "Sector did not lie. Yours will not either." |
| Wet race start (R3/R4) | "Wet road ahead — braking starts earlier than your instincts say." |
| Sustained slide (lat. slip > 6 m/s for 1 s) | "Rear is light. Ease off, gather it up, drive out." |
| Rival alongside/proximity pace pressure | "Car alongside. Leave the room, take the position back on the straight." |
| Off-road > 1.2 s | "Off the line — grass is costing you everything. Rejoin when it is safe." |
| Contact (collision shake spike) | "Contact. Check the car when you can." |
| Braking with the recorded fault (Race 5, first time) | "Front-left is pulling under braking again. Note it, log it, keep it smooth." |
| Finish | "Run logged. Bring her in easy." |

Fault distinction (Spec §19.3): the on-screen warning for the story fault reads
"FRONT-LEFT BRAKE FAULT — car pulls left under braking… this is the recorded fault,
not a temperature warning." Tyre/brake temperatures are **not simulated** in this build
and are therefore never displayed (no fake telemetry).
Dialogue volume slider controls radio blip level; music ducks to 32% during scenes.
