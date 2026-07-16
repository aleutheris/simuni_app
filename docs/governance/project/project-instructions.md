# Software Project Instructions — Simuni

Project-instantiated governance. Foundational policy is **not** duplicated here — see
`docs/governance/generic/process/framework.md` (values/behavior), `framework-reference.md`
(engineering depth), `artifact-model.md` (record model), and `epic-process.md` (planning).
This file records project instantiation details only.

## 1. Project Profile

- Project name: `Simuni`
- Governance version: `v2.0.0` (adopted 2026-07-06)
- Goal: a web-based, **educational physics-simulation playground** where learners experiment
  with objects and physics — and, over time, robots, electronics, and hardware — and have fun
  doing it. First milestone: a small **2D projectile** simulation. Grow incrementally by
  vertical capability slices; keep the architecture ready for a later 2D→3D shift and an
  eventual optional backend.
- Primary users: learners, educators, and hobbyists experimenting with physics in the browser.
  Expectation: zero install, runs client-side, immediate visual feedback.
- Constraints: pure client-side for now (no backend); must deploy to **GitHub Pages** (static
  assets, repo-subpath base URL); **2D first, 3D-ready**; keep the MVP very small.

## 2. Architecture Instantiation

- Major modules and responsibilities:
  - `physics` — integrates motion; owns the **PhysicsWorld** boundary. Framework-agnostic TS,
    no DOM/UI. Initial implementation: a custom mini-integrator.
  - `render` — draws world state onto a Canvas 2D surface; owns the **Renderer** boundary;
    kept rendering-technology-agnostic so a 3D/WebGL renderer can replace it.
  - `sim` — the fixed-step simulation loop (update + render) wiring `physics` ↔ `render`.
  - `ui` — React components: controls/panels (parameters, launch/reset) around the canvas.
  - `app` — shell/bootstrap: mounts the UI and sets the GitHub Pages base path.
- Module ownership map: single maintainer (project owner) for now.
- Allowed dependency directions: `app → ui → sim → {physics, render}`. `physics` and `render`
  depend on nothing app-specific; **`physics` must not import `render` or `ui`**. No cycles.
- Boundary contract catalog: **PhysicsWorld** (`physics-world-contract`, Proposed). **Renderer**
  boundary is planned; its contract is drafted when a second renderer/3D is imminent. No
  API/schema/event/config contracts yet (client-only).
- Behavior-oriented slicing: vertical slices by capability ("throw a projectile", later
  "collide two bodies", "build a pendulum") — each slice cuts through `physics` + `render` + `ui`.

## 3. Interface Governance Instantiation

- Project-specific approval authority: the **project owner** approves all ICRs.
- Required approval SLA: best-effort (solo project); no formal SLA.
- Contract versioning strategy: **semantic versioning** of each boundary. Additive
  methods/fields = minor; signature or semantics changes = major and require an ICR.
- ICR storage location: `docs/governance/project/evolution/icr/` (index: `icr-index.md`).

All contract changes must use `docs/governance/generic/templates/interface-change-request.template.md`.

## 4. Verification Instantiation

- Critical end-to-end flows: set speed/angle/gravity → launch → observe the expected arc and
  landing; **reset** returns to the initial state.
- Required boundary contracts to test: **PhysicsWorld** — deterministic fixed-step integration;
  analytic projectile check (range, flight time, apex) within tolerance.
- Integration points with highest failure risk: fixed-step sim loop ↔ variable render frame
  rate; physics-units → pixels coordinate mapping.
- Component/service checks: integrator step; unit/coordinate transforms.
- Optional unit-test focus: numerical integrator accuracy vs. the analytic solution.

## 5. Delivery Instantiation

- Branching constraints: short-lived branches, small commits, frequent integration; no
  long-lived branches.
- CI gates and blocking checks: typecheck + build + tests must pass; lint. (CI is set up within
  EPIC-260001.)
- Rollback strategy: static site — redeploy a previous commit's build to GitHub Pages.
- Observability minimum for release: a dev-mode diagnostics toggle (FPS, step count) that does
  not affect simulation results; no runtime telemetry until a backend exists.

## 6. Quality Gate Instantiation

Requirement taxonomy and record naming follow `framework-reference.md` §2 and `artifact-model.md`.

- Requirement ID allocation: the **project owner** assigns `REQ-XY-YYNNNN`, recorded in
  `requirement-index.md`.
- Portability acceptance checks: builds and runs from the GitHub Pages base path in current
  Chrome/Firefox/Safari; no server assumptions.
- Maintainability acceptance checks: `physics`/`render` are framework-agnostic; swapping the
  physics implementation touches **no** UI code (proven by the PhysicsWorld contract test).
- Observability acceptance checks: dev diagnostics render without altering simulation results.
- Contract-stability checks: no change to the PhysicsWorld boundary without an approved ICR.
- Readability and documentation checks: each module carries a one-paragraph purpose header;
  guardrails below hold.

Code cohesion defaults (required unless explicitly overridden with rationale):

- File size guardrail: `<= 200 lines`.
- Function size guardrail: `<= 30 lines where practical`.

## 7. Stack Addendum

- Language and runtime: **TypeScript**, modern browser (ES2020+).
- Frameworks and platform: **React + Vite**; **Canvas 2D** rendering.
- Data/storage choices: none (client-only); in-memory state; `localStorage` optional later.
- Infrastructure/deployment model: **Vite static build → GitHub Pages** (repo-subpath base path).

## 8. Evolution Tracking

The artifact structure from `artifact-model.md` is instantiated under
`docs/governance/project/evolution/` (`adr/`, `requirements/`, `icr/`, `contracts/`, `epics/`,
each with its index; plus `roadmap.md`) and `docs/governance/project/learnings/`
(`learning-index.md`). Naming, index-first loading, and archival follow `artifact-model.md`.

Project-specific instantiation:

- Decision cadence: create an ADR whenever a choice affects a module boundary, the stack, or a
  swap path (adopting a physics engine, moving to 3D, adding a backend).
- Review cadence for project instructions: revisit at each epic close and on a governance
  version change.
- Epic ownership: the **project owner** writes and maintains epics and their task checklists.

## 9. Loading Matrix Instantiation

Tiers and budget guardrails follow `framework.md` §8.

- Always-on (mandatory): `docs/governance/README.md`, `framework.md`, and **this**
  `project-instructions.md`.
- Usually referenced: `framework-reference.md`, `artifact-model.md`, `epic-process.md`,
  `evolution/roadmap.md`, and §7 Stack Addendum above.
- On-demand: requirements, ADRs, the PhysicsWorld contract, ICRs, epics, learnings, templates.
