# UPSTREAM INTEGRATION NOTES — definitive-upgrade branch vs origin/main

origin/main (v1.12.0 tags, active) is **ahead** of the workspace snapshot this branch
was built from (local v2 zip). Upstream already contains: `STORY.md`, a 24.8 KB
`STORY_BIBLE.md` ("Horizon Drift — The Last Signal" canon, which supersedes this
branch's STORY_BIBLE.md interpretation), `CINEMATIC_PLAN.md`, mission-board campaign
(5 sectors, 1-lap legs), story-intro panel, live garage preview, and
`js/09-story-audio.js` with sampled engine recordings (`sounds/engines/*.ogg`,
`window.HD_AUDIO` incl. Elena pace-car). **Do not merge this branch wholesale** —
it would duplicate/regress those systems. Port only the additive pieces:

| Branch piece | Upstream status | Port action |
|---|---|---|
| `sounds/music/the-last-horizon.mp3` + music states/ducking (09) | No soundtrack file on main | Add as separate music bus inside upstream 09 (element playback, state factors menu/garage/dialogue-duck/race-out). Do not replace HD_AUDIO engine graph. Confirm license metadata first. |
| Cinematic opening A–F + landing logo (`12-menu.js`) | Story-intro panel exists; no camera sequence found | Port camera sequences + skip/replay + brand lockup; keep upstream story panel as the post-cinematic menu state. |
| Settings persistence, reduced-motion, gamepad (`12-menu.js`, `09`) | Error/mute exists; check main for settings store | Port only if absent: validated `hd-settings-v1`, quality switching, gamepad polling, shake/reduced-motion scaling. |
| Test Report separation + event log + sector splits (`11-campaign.js`) | Mission board + results exist (check format) | Port the three-column pace/mechanical/evidence report + event log onto upstream results; keep upstream 1-lap sector structure. |
| Transform replay (bounded samples, 3 cams) | Not on main (check) | Port recorder/playback module; ensure it never mutates campaign state. |
| Rival fairness clamp (±3 m/s) | Main 05 differs (24.7 KB) | Compare first; apply only if main still uses wide hidden catch-up. |
| Plant 4 sign + Bay 7 dressing (`12-menu.js`) | Check main scenery | Additive props; safe to port standalone. |
| Docs (dialogue/briefings/radio/continuity/endings) | Main has STORY_BIBLE/STORY/CINEMATIC_PLAN | Reconcile against main's Last Signal bible before copying any text; upstream canon wins. |
| Branch `STORY_BIBLE.md`, `09-story-audio.js`, `11-campaign.js` (whole) | Superseded duplicates | **Do not port wholesale.** Reference implementation only. |

Branch verified on the v2 snapshot (see TEST_REPORT.md on this branch); upstream
main was left untouched by this work (no force-push, no overwrite).
