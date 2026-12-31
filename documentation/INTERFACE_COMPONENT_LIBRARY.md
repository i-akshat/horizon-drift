# Interface Component Library Evaluation

## Product rule

Horizon Drift is a racing game with a Deccan Ridge identity, not a showroom for component demos. Build reusable components from the existing tokens in `src/ui/design-system/tokens.css`; keep semantics and state transitions stable across English and Hindi. Reuse interaction patterns only after checking keyboard, focus, touch, reduced motion, layout, dependencies and licensing.

## Component contract

- Buttons have a clear verb, visible focus, disabled/busy state and at least 44 px touch target where practical.
- Dialogs announce a title, keep keyboard focus inside while open, restore focus when closed, and expose an unambiguous escape/close path unless gameplay-critical.
- Cards separate decision content from decorative art; selection is conveyed with text/border/state, not color alone.
- Telemetry uses tabular mono numerals, consistent units and hierarchy; transient values must not cause layout jumps.
- Garage controls work by pointer, keyboard and touch; selecting a vehicle updates the authoritative vehicle state once.
- Campaign/briefing/notebook preserve reading order and do not require animation completion to read or advance.
- Loading and error surfaces state a real task, recovery action and current status.
- Hindi uses Noto Sans Devanagari or platform fallback; validate wrapping, digits and punctuation at each breakpoint.

## Resource review

| Resource | Useful question | Project disposition |
|---|---|---|
| ThreeUI | Does diegetic 3D UI improve an in-world control? | Research only; HUD remains 2D for legibility |
| ReactBits, Kokonut, Fancy Components, Feraui, Watermelon UI, 21st.dev, Aceternity, Skiper, Vengence UI, Motion Primitives | Which isolated transition/card interaction is reusable? | No wholesale adoption; check source/license and accessibility per borrowed pattern |
| Dice UI, Base UI | Can accessible primitives reduce custom dialog/menu risk? | Candidate for future focused comparison; no dependency until measured |
| Tailark | Does a responsive composition solve a real surface? | Inspiration only; landing and menu retain game art direction |
| Theatre.js | Is authored choreography materially faster and more editable? | Offline single-shot test only |
| ShaderGradient, Vanta, ScrollShaders | Does a background belong behind game content? | Reject as a substitute for the actual 3D environment |
| Webflow showcase, Supahero, Layers, OriginKit, Craftwork, Behance, Refero, MotionSites, Scrolltide, UberDesigner, K95 | What composition, contrast, motion pacing or framing principle can be learned? | Reference only; never reuse a complete branded design or asset |
| Coolors, TasteSkill, Awesome design-md | Can discovery challenge or expand our thinking? | Suggestion sources; DESIGN.md tokens remain canonical |

The individual resources have different licenses, maintenance histories and security properties. The table is a shortlist, not a license clearance. Before using code or assets, inspect the exact repository/page, license text, recent releases and dependency tree, then document the choice. Never infer permissive licensing from a public demo.

## Review checklist

For every new component: capture desktop/tablet/mobile states, keyboard path, Hindi state, empty/loading/error/selected state, reduced-motion state and contrast/focus check. Confirm it still uses Horizon Drift tokens, does not add an animation owner, and does not depend on a remote script at runtime. Record the source of inspiration in the research log and make the final implementation original.
