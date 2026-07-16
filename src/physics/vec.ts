/**
 * Vec — the canonical world-space vector for Simuni's physics.
 *
 * It is an interface (not a fixed tuple) so the planned 2D→3D shift is additive:
 * adding an optional `z` later widens this type without breaking existing call
 * sites (physics-world-contract, ADR-260004). Pure and dependency-free.
 */
export interface Vec {
  x: number;
  y: number;
}

export const vec = (x: number, y: number): Vec => ({ x, y });

export const add = (a: Vec, b: Vec): Vec => ({ x: a.x + b.x, y: a.y + b.y });

export const scale = (a: Vec, s: number): Vec => ({ x: a.x * s, y: a.y * s });

/** a + b*s — one fused step, handy for `position += velocity*dt`. */
export const addScaled = (a: Vec, b: Vec, s: number): Vec => ({
  x: a.x + b.x * s,
  y: a.y + b.y * s,
});

/** Linear interpolation from a to b by t ∈ [0,1]. */
export const lerp = (a: Vec, b: Vec, t: number): Vec => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
});
