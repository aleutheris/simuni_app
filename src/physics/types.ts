/**
 * PhysicsWorld — the physics module boundary (physics-world-contract).
 *
 * Consumers (`sim`, and through it `render`) depend only on this surface, never
 * on a concrete engine, so the initial mini-integrator can later be swapped for a
 * real engine — and 2D can grow to 3D — without touching UI code. Changes to this
 * surface are ICR-gated (framework.md §3).
 */
import type { Vec } from './vec';

export type BodyId = number;

export interface BodyInit {
  position: Vec;
  velocity: Vec;
  mass: number;
  radius?: number;
}

/** Read-only snapshot returned for rendering — never a live reference. */
export interface BodySnapshot {
  position: Vec;
  velocity: Vec;
}

export interface WorldConfig {
  gravity: Vec;
}

export interface PhysicsWorld {
  addBody(body: BodyInit): BodyId;
  /** Advance every body by exactly `dt` seconds. Deterministic: no clock, no RNG. */
  step(dt: number): void;
  getBody(id: BodyId): BodySnapshot;
}

/** Factory form named by the contract: createWorld(config). */
export type CreateWorld = (config: WorldConfig) => PhysicsWorld;
