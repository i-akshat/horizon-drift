# Animation and Cinematography Specification

## Ownership rules

| Domain | Owner | Rule |
|---|---|---|
| Race physics, car/world/camera frame updates | Existing Three.js simulation loop | Fixed timestep for physics; no React state per frame |
| DOM menus, dialog and short UI choreography | GSAP 3 | One timeline per interaction; scope and revert; reduced-motion path |
| Simple state styling and focus | CSS transitions | Only short visual state changes; never animate a property simultaneously in GSAP |
| Showcase orbit | Imperative pointer/wheel camera controls within the isolated R3F modal | Unmount/dispose on close; no race world state ownership |
| Long-form scroll | Native scrolling | ScrollTrigger only if a real scroll surface appears; no Lenis yet |
| Authored camera study | Offline Theatre.js prototype | Do not ship runtime until one sequence proves authoring and performance value |

Anime.js and animation template libraries remain deferred. Do not mix toolkits to imitate a reference. Honor `prefers-reduced-motion`, pause ambient motion when hidden, keep controls usable while animations run, and avoid blocking gameplay input behind decorative timelines.

## Beat sheet

| Moment | Direction and duration | Functional/reduced-motion behavior |
|---|---|---|
| 1 Startup | Brand mark and terrain reveal, 0.5–0.9 s | Static logo/state; no long forced wait |
| 2 Loading | Monotonic progress tied to named boot tasks | Report actual completed/total; indeterminate while task has no measurable progress; failure with retry |
| 3 Opening cinematic | Wide ridge establishes place, weather, road, then car | Skippable; skip immediately reaches same initialized state |
| 4 Landing transition | Hero camera settles, copy/CTA enter in stagger | Single opacity cut |
| 5 Main menu | One purposeful content reveal, 0.35–0.65 s | Content immediately visible |
| 6 Vehicle reveal | Selected machine eases into key light; no gratuitous spin | Show final pose |
| 7 Garage camera | Three authored inspection stops: front 3/4, side, rear 3/4 | Direct camera select, orbit available |
| 8 Vehicle selection | Selection confirms name/spec and current paint | Instant selected state, focus retained |
| 9 Mission briefing | Location, objective, conditions and stakes reveal in reading order | Complete readable panel immediately |
| 10 Dialogue | Speaker cue then line; pauses do not alter text | Show full line and keep advance control |
| 11 Countdown | 3/2/1/GO with audio sync and input lock policy | Minimal timing remains gameplay-critical; provide clear state |
| 12 Race start | GO cue, camera settles to race camera | No camera animation that impairs steering |
| 13 Drift scoring | Score delta and multiplier use restrained scale/slide | Stable text with semantic status |
| 14 Checkpoint | Compact sector/lap split pulse and delta | Immediate persistent split |
| 15 Completion | Finish camera only after control-safe transition | Always preserve result and input state |
| 16 Results | Rank, time, best/sector deltas and next action staged | All results immediately available |
| 17 Campaign progression | Mission result unlock and notebook change | Clear durable state, no hidden reward behind animation |
| 18 Ending | Three endings each hold one distinctive final composition | Skippable and replayable; captions/text remain available |

## Engineering details

Build related DOM motion as GSAP timelines inside a scoped `gsap.context()`; revert on teardown. For plain script IIFEs, retain timeline handles and clear intervals/timeouts/listeners when a surface closes. Do not set `clearProps` on a property owned by another system. Three.js camera moves should be data-driven and cancellable, with one camera authority and explicit completion/cancel paths. Loading must not use a clock to simulate progress; script network load, critical asset load and renderer initialization are separate tasks and should be labeled as such. Shader compilation is not complete merely because source was created: use a warm-up path where appropriate, and expose failure/fallback state.

## Waterline voice and camera direction

Cinematic beats use authored camera presets so the existing Three.js camera gives each chapter a different visual rhythm. Read-aloud is user initiated from a visible `HEAR LINE`, `HEAR RADIO`, or `HEAR SCENE` control. It uses the browser speech synthesis voice matching the selected English or Hindi language when available; it is optional, cancellable, and keeps the transcript visible. If speech synthesis is unavailable, the transcript and beat controls remain complete. Voice quality and installed voices vary by device, so this is accessibility and presentation support rather than a substitute for recorded character performances.

## Motion quality measures

Review at 60 Hz and a throttled/mobile profile: no input lock beyond intended countdown, no camera discontinuity, no layout shift in menus, no clipped Devanagari text, no unreadable text over weather, no duplicate animation after reopening, and correct final state on skip, pause, close and reduced-motion paths.
