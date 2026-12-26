# The Last Signal — Cinematic Production Plan

This document translates the definitive story into a practical cutscene sequence for the existing browser-based Three.js game. It is designed for AI-generated video and in-engine camera work. **No Blender is required.**

## Non-negotiable campaign rhythm

**Menu → Start the Adventure → Prologue cinematic → Race 1 → result → Act II cinematic → Race 2 → result → Act III cinematic → Race 3 → result → Act IV cinematic → Race 4 → result/choice → (Act V cinematic → Race 5 → final result) → ending cinematic → credits.**

A race is a protected gameplay block. Once a race starts, there are no act cards, garage screens, story choices, forced dialogue scenes, or full-screen videos until the finish/withdrawal state. Radio warnings that are essential to driving remain short, readable, and non-blocking.

Each cinematic has:
- A scene ID and one clear narrative purpose.
- A beginning, reveal, emotional beat, and next-race handoff.
- Subtitles and a transcript for every spoken line.
- Skip and replay controls, with the first viewing skippable.
- A fallback still/title-card sequence if a video fails to load.
- Audio ducking and restoration through the existing audio master.
- A clear next action; never auto-start the next race after a cutscene.

## Visual production approach

Use a hybrid workflow:
1. **AI-generated video** for establishing shots, human close-ups, factory atmosphere, memory fragments, and emotional epilogues.
2. **Existing Three.js world** for shots that must show the exact Kestrel, exact track, race weather, and game state.
3. **UI compositing** for maps, inspection records, timestamps, telemetry, chapter titles, and subtitles.

Do not generate AI footage of the exact car in a way that creates continuity errors. Use AI video for atmosphere and people; use the in-game model for Kestrel beauty shots and all shots that transition directly into gameplay. Avoid text baked into generated video—add titles and subtitles in HTML/CSS so spelling and localization remain controllable.

## Scene list

### C00 — “The Place That Made Us” (Prologue, 90–120 seconds)
**Placement:** after the player selects START THE ADVENTURE, before Race 1.

1. Black. A clock ticks. Factory ambience breathes into the mix.
2. Slow tracking shot through Plant 4: empty line, labelled tools, shift board, workers packing personal objects.
3. Meera gives the closure and evaluation briefing. The opportunity is real but not a promise.
4. Bay 7: Raghav checks Kestrel's front corner. Arjun finds his father's brass key and opens the old tool cabinet.
5. Elena arrives with the audit tablet; she establishes the evaluation rules.
6. Kestrel cover reveal. Match cut from the bracket's stamped number to an old reference on Elena's tablet.
7. Raghav: “You don't owe this place a miracle, Arjun. Just bring the truth back in one piece.”
8. Title: HORIZON DRIFT — THE LAST SIGNAL.
9. Transition to Race 1 grid. Player presses START RACE.

### C01 — “A Number in the Margin” (after Race 1, 45–70 seconds)
- Show actual race classification and elapsed time first.
- Kestrel stops in the service apron. The first trace is saved.
- A component reference does not match the summary record.
- Elena requests the raw data. Raghav says he built to the drawing he was given.
- Nikhil watches the telemetry replay.
- Handoff: DECCAN RIDGE / RACE 02 — THE BENCHMARK.

### C02 — “The Old Photograph” (after Race 2, 60–90 seconds)
- Elena opens the old Dev Malik test file.
- The old front-left assembly resembles Kestrel's bracket.
- Elena admits she signed the clearance after the fatal wet-weather test and that the file had unanswered questions.
- Arjun asks why she stayed silent. Elena: “I told myself the review was complete because the form said it was complete.”
- Raghav recognizes the drawing number but asks for the original fabrication sheet.
- Handoff: CLOUD LINE / RACE 03 — THE RECORD.

### C03 — “What the Ledger Says” (after Race 3, 60–90 seconds)
- Kavita compares the amended inspection entry with the archived parts ledger.
- The serial discrepancy is visible; no explanatory villain reveal.
- Raghav admits he fabricated the bracket from an old drawing he believed was corrected and did not demand archived verification.
- Meera reports that backup power is being disconnected early.
- Handoff: NORTH QUARRY / RACE 04 — THE LINE YOU DO NOT CROSS.

### C04 — “Emergency Bay 4” (after Race 4, 75–110 seconds)
- Begin with the actual race result and fault state.
- Rain on the car. The front-left brake trace and temperature remain visible.
- Elena admits her old sign-off. Raghav admits his fabrication decision.
- Arjun is given two clearly described choices:
  - FILE THE FAULT — STOP THE TEST.
  - CONTINUE TO THE GANTRY — COMPLETE THE FINAL LEG WITH THE FAULT ATTACHED.
- Neither option is described as cowardice or heroism.
- If stopping, branch to Ending A.
- If continuing, show the Act V briefing and player-confirmed START RACE 05.

### C05 — “The Signal” (after Race 5, 60–90 seconds)
- Show final classification, pace target, and evidence integrity separately.
- The report terminal receives the telemetry.
- Elena signs the old clearance into the record; Raghav signs the fabrication record; Arjun signs as driver.
- The terminal confirms receipt, not certification or rescue.
- Branch to Ending B if pace target met; Ending C if missed.

### E00 — “After the Noise” (ending/epilogue, 60–100 seconds)
Create a shared base montage with small ending-specific inserts:
- The plant gate closes.
- Workers collect personal belongings and exchange practical contact details.
- Kestrel's front-left assembly is labelled and stored.
- The old report and new trace enter the archive.
- Nikhil starts a clean ledger: “What we know. What we don't. What we must never assume.”
- Final image: a work light over an empty Bay 7 bench, switched off by a human hand.

Ending A: Arjun stops at Emergency Bay 4; emphasize that he protected people and preserved the evidence.
Ending B: the pace target is met; the specialist unit earns a separate review, not a guaranteed rescue.
Ending C: the target is missed; the evidence is still received, but the commercial case is weaker.

## Race identity and transition cards

| Race | Identity | Transition title | Visual / sound signature |
|---|---|---|---|
| 1 | Shakedown | A Number in the Margin | Amber factory light, metal resonance, warm road |
| 2 | Pace duel | The Old Photograph | Huge ridge horizon, crosswind, clean engine note |
| 3 | Fog precision | What the Ledger Says | Forest layers, fog, muffled sound, close radio |
| 4 | Wet-brake pressure | Emergency Bay 4 | Rain, quarry walls, brake warning, restrained score |
| 5 | Final evidence run | The Signal | Gantry lights, deepening dusk, plant ambience |

Keep each transition visually and sonically distinct. The route remains connected; the mood, weather, framing, and musical language change.

## AI asset generation checklist

Generate separate short clips rather than one long video:
- Plant exterior at late afternoon.
- Empty assembly line and worker belongings.
- Bay 7 workshop inserts: hands, tools, brass key, notebook, weld inspection.
- Arjun and Raghav two-shot / close-ups.
- Elena with audit tablet and archival photograph.
- Old test archive as physical paper, not readable generated text.
- Rain on Kestrel-like bodywork only as atmospheric insert; use actual game model for exact vehicle shots.
- Gantry at dusk and factory lights switching off.
- Quiet worker departure and empty workshop epilogue.

Maintain a character reference sheet for each human character (face, hair, clothing, age range, posture, lighting). Generate 5–8 second shots and edit them together. Do not ask an AI video model to render long dialogue scenes with exact lip-sync and precise text; add dialogue/subtitles in post or use voice-over.

## Audio plan

- Commission or generate an original score with clear rights.
- Preserve the existing engine recordings and game audio.
- Duck engine/wind/tire layers during full-screen cinematics; restore smoothly before the next race.
- Use factory ambience, fluorescent hum, metal cooling, distant rain, paper movement, and restrained low-frequency score.
- Use subtitles by default. Voice acting can be added later without changing scene structure.
- Every spoken line must also exist as an on-screen transcript.

## Implementation plan

### Phase 1 — story state and scene controller
Create a small cinematic controller separate from driving physics. It owns scene IDs, current campaign stage, skip/replay, subtitles, video fallback, and transition to the next briefing. Do not modify the race simulation unless a specific integration point requires it.

### Phase 2 — opening
Replace the current static story gate with a proper title screen and START THE ADVENTURE action. Play C00, then open the existing Race 1 briefing. Keep Practice separate.

### Phase 3 — post-race scenes
Connect existing mission-complete events to C01–C04. The event must be raised only after the race result is recorded. After the scene, show the next briefing; do not auto-start.

### Phase 4 — choice and endings
Persist the Emergency Bay choice, pace result, skipped/withdrawn legs, and report integrity. Route to C05 and the correct epilogue. Never fabricate a successful race result for a skipped leg.

### Phase 5 — polish
Add original music, subtitles, accessible skip controls, reduced-motion option, replay gallery, localization-ready text, and quality settings for video resolution.

## Technical guardrails

- Keep the driving loop and controls unchanged during a race.
- A cinematic may temporarily own the camera only while gameplay is paused.
- Restore camera mode, HUD, audio, keyboard state, and visibility state after every scene.
- Handle browser autoplay restrictions: video/audio starts only after the player's click on START THE ADVENTURE.
- If a video is missing or fails, show a still sequence with the same subtitles and scene duration controls.
- Respect reduced motion and mobile viewport sizes.
- Do not store large video blobs in localStorage. Store only campaign progress and scene completion flags.
- Do not auto-advance from a cinematic into a race; require a visible player action.
