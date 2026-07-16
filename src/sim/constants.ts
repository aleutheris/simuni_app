/** Simulation tuning constants, parameter ranges, and gravity presets. */
import type { LaunchParams } from '../physics';

export const FIXED_DT = 1 / 120; // seconds per physics step (determinism)
export const MAX_FRAME_DT = 0.25; // clamp real frame dt to avoid a spiral of death
export const BALL_RADIUS_M = 0.8; // visual only; physics treats the body as a point
export const MAX_TRAIL_POINTS = 4000;

export interface SimParams {
  speed: number; // m/s
  angleDeg: number; // degrees from horizontal
  gravity: number; // m/s^2 (magnitude)
}

export const DEFAULT_PARAMS: SimParams = { speed: 25, angleDeg: 45, gravity: 9.81 };

export const RANGES = {
  speed: { min: 0, max: 50, step: 0.5 },
  angleDeg: { min: 0, max: 90, step: 1 },
  gravity: { min: 0, max: 20, step: 0.01 },
} as const;

export interface GravityPreset {
  label: string;
  value: number;
}

export const GRAVITY_PRESETS: GravityPreset[] = [
  { label: 'Earth', value: 9.81 },
  { label: 'Moon', value: 1.62 },
  { label: 'Mars', value: 3.72 },
];

export const toLaunchParams = (p: SimParams): LaunchParams => ({
  speed: p.speed,
  angleDeg: p.angleDeg,
  gravity: p.gravity,
});
