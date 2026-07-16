# Simuni — Architecture Direction (roadmap)

A short, living narrative of where the architecture is heading. Not an index and not a
per-item record. When a direction hardens into a decision, record an ADR and link it here.

## Current shape (MVP)

A client-only **React + TypeScript + Vite** SPA deployed to **GitHub Pages**, wrapped around a
**framework-agnostic simulation core**:

- `physics` behind a **PhysicsWorld** boundary — custom mini-integrator today
  (ADR-260004, `physics-world-contract`).
- `render` behind a **Renderer** boundary — Canvas 2D today (ADR-260003).
- `sim` — a fixed-step loop orchestrating `physics` ↔ `render`.
- `ui` — React, chrome only (controls/panels); it must not drive the physics step.

No backend, no persistence, no accounts (ADR-260001, REQ-CR-260001).

## Near-term direction

- Ship **EPIC-260001** (2D projectile MVP).
- Add further 2D capabilities as vertical slices (multiple bodies, simple collisions, a
  pendulum/constraint). Each may pressure the PhysicsWorld boundary (via an ICR) or motivate
  adopting a real 2D engine.

## Pending / bigger decisions (record as ADRs when they harden)

- **2D → 3D shift:** introduce a 3D `Vec` and a WebGL/Three.js renderer behind the existing
  boundaries; decide whether to adopt a physics engine (e.g., Rapier) at that point.
- **External physics engine vs. extending the custom one** — trigger: collisions, constraints,
  or performance needs.
- **Introducing a backend** (logging, processing, persistence, accounts) — a new boundary,
  recorded with an ADR + ICR when a concrete need appears.
- **Broader domains from the long-term vision** (electronics, robots, hardware) — each likely
  its own module/domain behind its own boundary.

## Principles anchoring the direction

Start tiny. Keep `physics`/`render` framework-agnostic and swappable. Every boundary change is
ICR-gated. Grow by vertical capability slices, not by broad technical layers.
