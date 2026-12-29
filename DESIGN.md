# DESIGN.md — Horizon Drift Design System

## 1. Visual Identity
- **Theme:** Industrial proving-ground motorsport. High-contrast dark slate surfaces, warm signal orange (`#ff5733`) primary actions, amber (`#f3b56c`) mechanical highlights, and cyan (`#38bdf8`) telemetry accents.
- **Avoid:** Generic purple gradients, glowing everything, glassmorphism on every surface, and cluttered HUD readouts.

## 2. Design Tokens (`src/ui/design-system/tokens.css`)
| Token | Value | Usage |
|---|---|---|
| `--hd-surface-world` | `#05080d` | Deep backdrop |
| `--hd-surface-panel` | `rgba(11, 17, 25, 0.92)` | Menus, modals, telemetry cards |
| `--hd-surface-elevated` | `rgba(21, 31, 44, 0.95)` | Hover/active cards |
| `--hd-text-primary` | `#f4f1ea` | Primary copy & headings |
| `--hd-text-secondary` | `#b8c7d4` | Subtitles & descriptions |
| `--hd-text-muted` | `#8ea1b2` | Metadata & hints |
| `--hd-accent-primary` | `#ff5733` | Primary CTAs, active borders |
| `--hd-accent-amber` | `#f3b56c` | Mechanical specs, best lap |
| `--hd-accent-cyan` | `#38bdf8` | Weather, telemetry, active focus |
| `--hd-state-danger` | `#ef4444` | Brake fault, exit/destructive actions |
| `--hd-state-ok` | `#34d399` | Nominal status |
| `--hd-focus-ring` | `3px solid #ffd08a` | Keyboard focus indicator |

## 3. Typography
- **Display:** `Saira Condensed` (titles, speed readout, modal headers)
- **Interface:** `Space Grotesk` (buttons, labels, body copy)
- **Telemetry:** `JetBrains Mono` (tabular numbers, lap times, temperatures, FPS/draw calls)

## 4. Layout & Accessibility
- Minimum interactive target height: `44px`.
- Visible `:focus-visible` outline on all interactive elements.
- Three HUD tiers: `Engineer` (full), `Visor` (essential), `Minimal` (clean).
- Responsive breakpoints: desktop (`>= 920px`), tablet (`600px–919px`), mobile (`<= 600px`).
