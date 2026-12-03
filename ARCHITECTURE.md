# System Architecture & Domain Invariants

> **Agent Directive:** This document is a factual map of existing module boundaries, canonical names, and hard invariants. Use it strictly to place new files correctly and avoid illegal dependencies during **Phase 1 (Green)**. Do NOT refactor existing code to match ideal patterns unless explicitly instructed in a dedicated refactoring task.

## 1. Directory Map & Dependency Rules

- `game-of-life/` — Conway's Game of Life implementation (HTML/CSS/JavaScript).
  - `index.html` — Web page entry point. **Forbidden imports:** external frameworks (React, Vue, etc.).
  - `style.css` — Visual styling. **Forbidden imports:** JavaScript.
  - `script.js` — Game logic and UI interaction. **Forbidden imports:** server-side APIs, external game engines.
  - `__tests__/` — Jest test files mirroring `game-of-life/` structure.
  - Configuration files (`.eslintrc.js`, `.prettierrc`, `jest.config.js`, `package.json`) — Tool configuration only.

- `specs/` — Specification lifecycle (draft, active, history). **Forbidden imports:** source code from `game-of-life/`.

- `.githooks/` — Versioned Git hooks. **Forbidden modifications:** by agents unless explicitly instructed.

## 2. Canonical Domain Glossary

- **Grid:** Two-dimensional array of cells representing the game state. Indexed as `grid[row][column]`.
- **Cell:** Boolean state: `true` (alive) or `false` (dead). Immutable within a generation.
- **Generation:** Discrete time step where all cells update simultaneously based on neighbor counts.
- **Neighbors:** The eight cells surrounding a given cell (Moore neighborhood). Edge cells have fewer neighbors.
- **Rules:** Conway's Game of Life rules:
  1. **Survival:** Live cell with 2 or 3 live neighbors stays alive.
  2. **Death:** Live cell with fewer than 2 (underpopulation) or more than 3 (overpopulation) live neighbors dies.
  3. **Birth:** Dead cell with exactly 3 live neighbors becomes alive.

## 3. Non-Negotiable Invariants

1. **Grid representation:** Store grid state as a 2D array of booleans (`boolean[][]`). Never use 1D flattening or object representations for core logic.
2. **Immutable generations:** When computing next generation, create a new grid rather than mutating the existing one.
3. **Neighbor counting:** Count includes all eight adjacent cells (including diagonals). Edge cells have fewer neighbors (no wrap-around).
4. **Zero-player game:** No user input during simulation execution (only initial configuration and control commands).
5. **Vanilla JavaScript:** Use plain JavaScript (ES6+). No external UI frameworks (React, Vue, etc.) unless specified in a future spec.

## 4. Wiring & Entrypoints

- **Entrypoint:** `game-of-life/index.html` — Loads `style.css` and `script.js`.
- **Dependency wiring:** Manual inclusion via `<script>` and `<link>` tags; no module bundler or build step.
- **Test execution:** Jest via `npm test` (configured in `jest.config.js`).
- **Linting/formatting:** ESLint and Prettier via `npm run lint` and `npm run format`.