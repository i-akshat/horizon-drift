# DESIGN.md — Horizon Drift Design System

This is the visual source of truth for menus, garage, campaign, HUD, telemetry, loading and story surfaces. The live Deccan Ridge world remains the visual anchor. Components may vary by context, but the identity and interaction rules below stay stable.

## Brand and art direction

Horizon Drift is an industrial mountain proving-ground racing experience rooted in the Deccan Ridge and monsoon conditions. It should feel engineered, atmospheric and human. Compose around the road, machine, weather and the next player decision. Make the UI feel like race control instrumentation rather than a generic dashboard.

Use cinematic composition with readable negative space. Favor asphalt, mineral, paint, brushed metal and restrained signal color. Use light to reveal surfaces, not to decorate every edge. Preserve regional specificity through original environment art and story; do not use cultural motifs as generic decoration.

Do not copy K95 or another reference brand. Avoid generic purple gradients, glow on every surface, glass panels on every component, sci-fi microcopy without meaning, template landing-page layouts, busy motion behind telemetry and fake controls.

## Color tokens

The values below match `src/ui/design-system/tokens.css`. Use tokens in new UI; do not introduce near-duplicate colors without a documented semantic need.

| Token | Value | Meaning |
|---|---|---|
| `--hd-surface-world` | `#05080d` | World/deep backdrop |
| `--hd-surface-panel` | `rgba(11, 17, 25, 0.92)` | Menus, modals and cards |
| `--hd-surface-elevated` | `rgba(21, 31, 44, 0.95)` | Selected/raised surface |
| `--hd-text-primary` | `#f4f1ea` | Main copy |
| `--hd-text-secondary` | `#b8c7d4` | Supporting copy |
| `--hd-text-muted` | `#8ea1b2` | Metadata, only when contrast remains sufficient |
| `--hd-accent-primary` | `#ff5733` | Primary action and active state |
| `--hd-accent-amber` | `#f3b56c` | Mechanical warmth, best/record state |
| `--hd-accent-cyan` | `#38bdf8` | Telemetry, weather, focus context |
| `--hd-state-danger` | `#ef4444` | Critical warning and destructive action |
| `--hd-state-ok` | `#34d399` | Nominal/confirmed state |
| `--hd-focus-ring` | `3px solid #ffd08a` | Keyboard focus |

Use color with labels, iconography or shape so state is not color-only. Red is reserved for danger; amber is not a generic accent on every card.

## Typography

- **Saira Condensed:** display headlines, speed and compact motorsport labels.
- **Space Grotesk:** navigation, body, controls and interface descriptions.
- **JetBrains Mono:** times, telemetry, units, IDs and technical metadata.
- **Noto Sans Devanagari:** Hindi interface and story content; preserve the Latin display wordmark.

Keep headings short and decisive. Use sentence case for explanatory content. Avoid excessive tracking in Hindi and do not force condensed Latin styling onto Devanagari. Use tabular numerals for values that update.

## Layout and responsive behavior

Use a clear hierarchy: place/scene, current task, primary action, supporting information. Keep critical race feedback within a predictable HUD zone that does not obscure road apexes or controls. Menus must maintain a stable action location and predictable reading order.

Breakpoints: desktop `>=920px`, tablet `600–919px`, mobile `<=600px`. Reflow cards and controls rather than shrinking text to unreadable sizes. Account for safe-area insets and landscape touch layouts. Aim for 44 px minimum interactive targets.

## Components

- **Buttons:** one clear primary action per decision surface; secondary actions visibly quieter; destructive actions distinct; show disabled, pressed and busy states.
- **Panels/cards:** use elevation to communicate grouping; reserve orange edge/highlight for selected or active content.
- **Garage:** vehicle name and meaningful specs lead; camera and customization controls remain discoverable and keyboard reachable.
- **HUD:** stable positions, clear units, readable contrast against day/night/rain, restrained feedback. Engineer / Visor / Minimal tiers progressively remove detail while preserving safety-critical signals.
- **Telemetry:** mono numerals, consistent units, explicit labels and no layout jump as values change.
- **Story:** preserve character voice and reading order; typography and camera support the moment rather than compete with it.
- **Loading/errors:** state actual work and recovery. Never represent a timer as real asset or shader progress.
- **Hindi:** validate glyph shaping, line breaks, button width, digits, punctuation and fallback with actual content.

## Motion

GSAP owns coordinated DOM choreography. The established Three.js loop owns the game world and camera. CSS owns short, simple state transitions that do not overlap properties owned by GSAP. The isolated R3F showroom owns only its own scene presentation.

Prefer motivated movement: reveal, focus, confirm, transition. Keep menu reveals around 0.35–0.65 seconds and do not hide player information behind a timeline. Respect `prefers-reduced-motion`; provide an immediate stable end state. No competing animation systems on one element/property. See [animation specification](documentation/ANIMATION_AND_CINEMATOGRAPHY.md).

## Surfaces, materials and graphics

World materials must support changing sun, night, wetness and rain. Validate paint, road, glass, vegetation and water in those actual conditions. Reserve high-intensity highlights for focal points. Keep stylized art consistent across procedural and authored GLB assets. A new shader requires fallback, device compatibility, quality tier and performance evidence.

## Accessibility and quality bar

All interactive controls need semantic names, visible `:focus-visible`, keyboard operation and usable touch behavior. Dialogs manage focus and can be closed. Avoid relying on animation or color alone to explain state. Test reduced motion, English and Hindi, narrow viewport and high contrast. Check motion over actual gameplay footage and inspect world graphics in a real browser; a successful bundle is not visual signoff.

## Reference policy

References provide principles, not ready-made identity. Record source and the principle being adapted, then make an original project-specific implementation. Asset source/license review is separate from visual inspiration review. Detailed records live in `documentation/DESIGN_REFERENCE_RESEARCH.md` and `documentation/ASSET_LICENCE_REGISTER.md`.
