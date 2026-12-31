# AGENTS.md — Horizon Drift Engineering Charter

## 1. Product Identity
- **Title:** Horizon Drift
- **Setting:** Deccan Ridge mountain circuit, dynamic weather & time-of-day, 4-wheel brake thermal/wear simulation, and a 46-car garage.
- **Modes:** Circuit (3 laps with traffic), Time Attack (1 solo lap), Drift Test (1 solo lap).
- **Language Scope:** English and Hindi UI, telemetry labels, story text, and documentation. Hindi uses left-to-right Devanagari typography; preserve a clear English fallback.

## 2. Non-Negotiable Rules
1. Inspect existing source before editing.
2. Keep one authoritative Three.js runtime and one render/simulation loop.
3. Never call React `setState` on every animation frame; keep high-frequency telemetry in refs/external stores.
4. Keep fixed-timestep vehicle physics independent of display refresh rate.
5. Do not add Lenis to the full-screen driving canvas.
6. Respect `prefers-reduced-motion` and keyboard/focus accessibility.
7. Never fabricate test results or claim visual quality without verification.
8. Run `npm run typecheck`, `npm run test:unit`, `npm run build`, and `npm test` after changes.

## 3. Verification Commands
- `npm run dev` — Local Vite dev server
- `npm run typecheck` — TypeScript strict check
- `npm run test:unit` — Vitest unit & simulation tests
- `npm run build` — Production bundle to `dist/`
- `npm test` — Repository integrity, syntax, pause logic, and English-only checks
