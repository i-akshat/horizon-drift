# The Factory’s Final Lap

The current expanded canon, the staged brake-investigation mystery, supporting cast, and implemented stop-or-continue ending are collected in [STORY_BIBLE.md](STORY_BIBLE.md). This outline preserves the earlier campaign foundation.

## Story promise

One prototype, one mountain route, and one run that has to be reported honestly. The story is about whether a factory can earn the right to repair its own mistake before the people who built it are sent home.

## Premise

Vanguard Plant 4 is due to close at six. A buyer has offered one last homologation review for Project Kestrel, a hybrid prototype assembled at Bay 7 from the crew’s work, salvaged parts, and a nearly empty development budget. If the car completes the Deccan Ridge benchmark inside the required pace window, the buyer must keep the plant and crew available for an independent safety inspection. It is a chance to keep 450 jobs in play, not a promise that every job is saved.

The run has to be made in Kestrel. Its chassis, patched hybrid system, and brake trace are the evidence under review. The course timing beams, onboard telemetry, and Arjun’s development-driver signoff must all agree. An aircraft or escort can move people or cargo; neither can produce this test record. A replacement car would answer a different question.

At first, Arjun believes the goal is to beat Elena’s pace car and bring the plant back from the edge. Then Kestrel’s warning data changes the question: is a fast result worth anything if the car is unsafe?

## The people

- **Arjun Mehta — driver and former chassis technician.** He knows the route from test days and knows the people whose signatures are hidden under Kestrel’s clear coat. He wants to protect them, but his arc is learning that protecting the crew also means telling the buyer exactly what failed.
- **Raghav — Bay 7’s senior fabricator.** After 38 years on the line, he has built and repaired Kestrel with the crew. He wants the car to buy them time. His fear is that the company will use one defect to erase years of work; his hard-earned lesson is that a concealed defect would erase their credibility too.
- **Elena Vance — buyer’s test driver and the rival.** She is responsible for establishing the benchmark and refusing an unsafe approval. Three years earlier, a driver died in a wet-braking test on this mountain. Elena pushes Arjun because the comparison has to be credible, and calls for an abort because she recognizes the danger. Beating Arjun is her assignment; getting the report right is her responsibility.
- **The 450 Plant 4 workers.** They are not a cheering crowd that guarantees a happy ending. Some wait by the apron; others have already packed their lockers. The telemetry may buy them a review. It cannot settle their lives by itself.

There is no villain with a secret plot. Management has a closure deadline, the buyer has a safety obligation, and Elena has a reason to be cautious. The pressure comes from those interests colliding in a short window.

## Campaign arc

The campaign is five connected race legs. Each leg ends on the same continuous mountain route, files its timing and position, then returns to a briefing and Kestrel inspection before the next start. The player never drops into the general garage between legs. Story time advances from 4:15 PM toward the six o’clock filing deadline; each race timer measures the leg just completed.

### Prologue — Bay 7, 4:15 PM

Raghav puts the last torque mark on Kestrel’s front suspension. The crew has patched the car together, but the front-left caliper bracket came from a wreck. Raghav tells Arjun to treat the warning as real. The plant’s closure notice is pinned over the outgoing shift roster. Arjun signs the test sheet because he knows the car and the route. The waiver gives the workshop one run, not a second attempt in another vehicle.

### Mission 1 — Shakedown / access road

The first sector is about getting Kestrel settled. Its tires are cold, the salvaged brake hardware is unproven, and the crew has gone quiet behind the pit wall. Raghav coaches Arjun through the first braking zone. Elena records the baseline from her silver safety coupe. Her first radio call is procedural; neither driver yet trusts the other’s data.

**Radio:** Raghav — “Cold slicks, Arjun. Warm them up before Sector One.”

### Mission 2 — The benchmark / ridge

Elena establishes the target on the exposed ridge. Arjun has to stay close enough for a meaningful comparison, then pass her cleanly if Kestrel has the pace. She does not yield to make his result look good. On the ridge sweeper she sees him hold the line without asking the damaged chassis for a miracle. Respect appears in her voice, but she still has to report whatever the car does next.

**Radio:** Elena — “Homologation clock is live. Stay inside my slipstream.”

### Mission 3 — Cloud line / forest

The route disappears into fog. A coolant-pressure warning joins the rising inverter temperature on Raghav’s screen. He tells Arjun to short-shift and keep the car smooth. Elena calls out the white guardrail reflectors. The crew’s repairs are holding so far; that does not mean the systems have passed.

**Radio:** Raghav — “Short-shift, Arjun. Don’t cook the windings on me.”

### Mission 4 — The hard choice / Quarry

Rain reaches the north descent. Under braking at Quarry Corner, the front-left trace drops and Kestrel pulls right. The rotor is cracked; the wheel still turns, but the brake no longer behaves predictably. Elena recognizes the pattern from the test that killed her colleague and calls for Arjun to stop at Emergency Bay 4.

Raghav wants the complete run because an unfinished file gives the buyer no reason to hold the closure. He also refuses to tell Arjun that the car is safe. Arjun must keep the fault in the telemetry and decide whether to continue with the compromised car. The act is not a test of courage: stopping is the safer choice, and continuing risks turning the earlier loss into a repeat.

**Radio:** Elena — “Box it now! I lost a driver here before.”

### Mission 5 — The gantry / return

Arjun takes the final sector with the warning visible. Raghav gives no victory speech; he calls the next corner and listens to the brake trace. Elena stays close enough to witness the finish. Crossing the gantry sends the full Kestrel data packet before six. It does not erase the fault or make the car certified.

**Radio:** Raghav — “Cells are melting! Spend every watt—leave nothing behind!”

## End states

- **Pace target met:** Kestrel crosses first. The performance target is met, but the brake fault blocks certification. Elena signs a report that includes both facts. The buyer’s review hold keeps Plant 4 available for inspection and repair; the crew has earned a chance, not a guaranteed contract.
- **Pace target missed:** Kestrel reaches the gantry, but misses the required benchmark. The fault trace is still filed, and Elena signs what she observed. The waiver does not force the buyer to delay closure. Raghav and Arjun have a complete record of the work, but no homologation result.
- **Emergency abort (planned):** Stopping before the gantry is the safest immediate outcome, but leaves the benchmark incomplete. Elena records the reason and prevents the car from being presented as safe. The plant’s waiver expires at six. This ending protects the driver while making the loss of the opportunity explicit. The current build has no selectable abort prompt yet.

No ending claims the 450 jobs are permanently saved or that a failed brake system has passed inspection. The finish matters because only a completed, timely record can force the next review.

## Tone and implementation boundary

Keep dialogue practical and brief. Let gaps, weather, the engine recordings, and the telemetry carry urgency. The browser build locks Story mode to Kestrel #04 and reserves the 46-car garage for Practice. It implements five linked race legs, a fresh mission briefing and inspection before each start, continuous rival placement, sampled car audio, and a final conditional report. Practice opens in the garage and the garage cannot interrupt an active run. Vehicle silhouettes and handling profiles differ by roadster, coupe, hypercar, track, rally, and drift setup. The story’s brake and cooling warnings remain narrative signals; rotor damage, brake-bias tuning, and coolant temperatures are not yet simulated.

Radio lines are on-screen transcripts, not recorded character performances. Story faults do not change the physical handling model yet; the game must not describe them as simulated damage until that changes.
