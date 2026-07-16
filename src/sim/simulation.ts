/**
 * Simulation — orchestrates a PhysicsWorld through a fixed timestep and exposes a
 * render Scene plus live stats. It owns no rendering and no React; the UI reads
 * from it each animation frame, so UI re-renders never drive the physics step
 * (REQ-QR-260001). A CreateWorld is injected, so a stub engine can be substituted.
 */
import { createWorld as defaultCreateWorld, lerp } from '../physics';
import type { BodyId, CreateWorld, PhysicsWorld, Vec } from '../physics';
import type { Point, Scene } from '../render/types';
import { BALL_RADIUS_M, FIXED_DT, MAX_FRAME_DT, MAX_TRAIL_POINTS } from './constants';
import type { SimParams } from './constants';

export interface SimStats {
  timeS: number;
  maxHeightM: number;
  rangeM: number | null;
  flightTimeS: number | null;
  landed: boolean;
  flying: boolean;
}

const GROUND_Y = 0;

const crossingFraction = (prevY: number, currY: number, groundY: number): number => {
  const denom = prevY - currY;
  return denom === 0 ? 0 : (prevY - groundY) / denom;
};

export class Simulation {
  private world: PhysicsWorld | null = null;
  private bodyId: BodyId = 0;
  private prev: Vec = { x: 0, y: 0 };
  private curr: Vec = { x: 0, y: 0 };
  private accumulator = 0;
  private alpha = 0;
  private time = 0;
  private maxHeight = 0;
  private trail: Point[] = [];
  private landing: Point | null = null;
  private flying = false;

  constructor(private readonly createWorld: CreateWorld = defaultCreateWorld) {}

  launch(params: SimParams): void {
    const angle = (params.angleDeg * Math.PI) / 180;
    const velocity: Vec = {
      x: params.speed * Math.cos(angle),
      y: params.speed * Math.sin(angle),
    };
    this.world = this.createWorld({ gravity: { x: 0, y: -params.gravity } });
    this.bodyId = this.world.addBody({ position: { x: 0, y: 0 }, velocity, mass: 1 });
    this.resetTrackers();
    this.flying = true;
  }

  reset(): void {
    this.world = null;
    this.resetTrackers();
  }

  private resetTrackers(): void {
    this.prev = { x: 0, y: 0 };
    this.curr = { x: 0, y: 0 };
    this.accumulator = 0;
    this.alpha = 0;
    this.time = 0;
    this.maxHeight = 0;
    this.trail = [{ x: 0, y: 0 }];
    this.landing = null;
    this.flying = false;
  }

  /** Advance by real elapsed time; runs zero or more fixed physics steps. */
  advance(realDtS: number): void {
    if (!this.world || !this.flying) return;
    this.accumulator += Math.min(realDtS, MAX_FRAME_DT);
    while (this.accumulator >= FIXED_DT) {
      this.stepOnce();
      this.accumulator -= FIXED_DT;
      if (!this.flying) break;
    }
    this.alpha = this.flying ? this.accumulator / FIXED_DT : 0;
  }

  private stepOnce(): void {
    const world = this.world as PhysicsWorld;
    this.prev = this.curr;
    world.step(FIXED_DT);
    this.time += FIXED_DT;
    this.curr = world.getBody(this.bodyId).position;
    this.maxHeight = Math.max(this.maxHeight, this.curr.y);
    this.pushTrail(this.curr);
    if (this.curr.y <= GROUND_Y && this.curr.y <= this.prev.y) this.land();
  }

  private land(): void {
    const t = crossingFraction(this.prev.y, this.curr.y, GROUND_Y);
    const point = lerp(this.prev, this.curr, t);
    this.landing = { x: point.x, y: GROUND_Y };
    this.time += (t - 1) * FIXED_DT; // trim overshoot back to the exact crossing
    this.curr = this.landing;
    this.pushTrail(this.landing);
    this.flying = false;
  }

  private pushTrail(p: Vec): void {
    this.trail.push({ x: p.x, y: p.y });
    if (this.trail.length > MAX_TRAIL_POINTS) this.trail.shift();
  }

  getScene(showTrail: boolean): Scene {
    const center = this.flying ? lerp(this.prev, this.curr, this.alpha) : this.curr;
    return {
      bodies: [{ center, radius: BALL_RADIUS_M, color: '#ffd166' }],
      trail: showTrail ? this.trail : [],
      groundY: GROUND_Y,
      landing: this.landing,
    };
  }

  getStats(): SimStats {
    return {
      timeS: this.time,
      maxHeightM: this.maxHeight,
      rangeM: this.landing ? this.landing.x : null,
      flightTimeS: this.landing ? this.time : null,
      landed: this.landing !== null,
      flying: this.flying,
    };
  }
}
