import { describe, it, expect } from 'vitest';
import { Simulation } from '../sim/simulation';
import { analyticRange } from './analytic';
import type { CreateWorld, PhysicsWorld } from './types';

const runToLanding = (sim: Simulation, maxFrames = 100_000): void => {
  for (let i = 0; i < maxFrames && sim.getStats().flying; i += 1) {
    sim.advance(1 / 120);
  }
};

describe('PhysicsWorld contract', () => {
  it('drives a projectile whose range matches the analytic solution', () => {
    const sim = new Simulation();
    sim.launch({ speed: 30, angleDeg: 40, gravity: 9.81 });
    runToLanding(sim);
    const stats = sim.getStats();
    expect(stats.landed).toBe(true);
    const expected = analyticRange({ speed: 30, angleDeg: 40, gravity: 9.81 });
    expect(Math.abs((stats.rangeM as number) - expected) / expected).toBeLessThan(0.02);
  });

  it('accepts a stub PhysicsWorld wired into sim unchanged (substitutability)', () => {
    // A different "engine": constant-velocity, gravity-free. It satisfies the same
    // surface, so Simulation drives it with no changes — proving the boundary holds.
    const stubCreateWorld: CreateWorld = () => {
      let position = { x: 0, y: 0 };
      let velocity = { x: 0, y: 0 };
      const world: PhysicsWorld = {
        addBody: (b) => {
          position = { ...b.position };
          velocity = { ...b.velocity };
          return 0;
        },
        step: (dt) => {
          position = { x: position.x + velocity.x * dt, y: position.y + velocity.y * dt };
        },
        getBody: () => ({ position: { ...position }, velocity: { ...velocity } }),
      };
      return world;
    };

    const sim = new Simulation(stubCreateWorld);
    sim.launch({ speed: 10, angleDeg: 90, gravity: 9.81 });
    for (let i = 0; i < 120; i += 1) sim.advance(1 / 120); // ~1 s straight up

    const scene = sim.getScene(true);
    expect(scene.bodies[0].center.y).toBeGreaterThan(9);
    expect(sim.getStats().flying).toBe(true);
    expect(scene.trail.length).toBeGreaterThan(1);
  });
});
