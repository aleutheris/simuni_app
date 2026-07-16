# Contract: `physics-world-contract` `PhysicsWorld module boundary`

A boundary contract — the standing agreement at the physics/simulation interface. Changes to it
require an ICR (`framework.md` §3). Status values: see `artifact-model.md`.

- Contract file: `physics-world-contract.md`
- Status: `Active` (ratified 2026-07-16 — implemented by the mini-integrator and covered by the contract test in EPIC-260001)
- Type: `service interface` (internal module surface)
- Owner: `Project owner` (physics module)

## Interface Governed

The `physics` module surface consumed by the simulation loop and the renderer: create a world
with gravity, add bodies, advance the world by a fixed timestep, and read body state for
rendering. It deliberately excludes rendering, DOM, and UI concerns.

## Provider and Consumers

- Provider: the `physics` module (initial implementation: the custom mini-integrator, ADR-260004).
- Consumers: `sim` (advances the world each fixed step) and `render` (reads body state to draw).

## Contract Definition

Proposed surface — a **dimension-agnostic** vector type `Vec` (2D today, 3D-ready), so the
2D→3D shift is an additive change rather than a breaking one:

- `createWorld(config: { gravity: Vec }): PhysicsWorld`
- `world.addBody(body: { position: Vec; velocity: Vec; mass: number; radius?: number }): BodyId`
- `world.step(dt: number): void` — advances every body by exactly `dt` (a fixed step).
- `world.getBody(id: BodyId): { position: Vec; velocity: Vec }` — a read-only snapshot for rendering.

Invariants that must hold:

- `step` is deterministic w.r.t. its inputs — no wall-clock reads, no RNG, no hidden global state;
  identical inputs and step sequence produce identical output.
- Units are SI: metres, seconds, m/s, m/s², kg.
- `Vec` is an interface (not a fixed 2-tuple), so adding a `z` component is additive.
- MVP semantics are intentionally minimal: **no collisions or constraints yet** — those are
  additive extensions governed by future ICRs.

## Compatibility and Versioning

- Versioning strategy: semantic versioning of the boundary.
- Backward-compatibility guarantees: additive methods/fields are **minor**; any change to an
  existing signature or to `step`/snapshot semantics is **major** and requires an ICR. Consumers
  may rely on `step(dt)` plus read-only body snapshots remaining stable across minor versions.

## Verification

- Contract test: an analytic projectile check (range, flight time, apex) within tolerance for a
  known angle/speed/gravity.
- Substitutability test: a stub `PhysicsWorld` implementing the same surface wires into
  `sim`/`render` unchanged (supports REQ-QR-260001).

## Traceability

- Related requirements: `REQ-FR-260001, REQ-QR-260001, REQ-QR-260002`
- Related ADRs: `ADR-260004, ADR-260003`
- Change requests (ICRs): `n/a (initial draft)`
