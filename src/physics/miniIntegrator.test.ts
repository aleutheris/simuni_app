import { describe, it, expect } from 'vitest';
import { createWorld } from './miniIntegrator';
import { analyticRange, analyticMaxHeight } from './analytic';

interface Landing {
  range: number;
  time: number;
  maxHeight: number;
}

/** Integrate a projectile at a fine dt until it crosses the ground; report landing. */
const simulate = (speed: number, angleDeg: number, gravity: number, dt = 1 / 2000): Landing => {
  const world = createWorld({ gravity: { x: 0, y: -gravity } });
  const angle = (angleDeg * Math.PI) / 180;
  const id = world.addBody({
    position: { x: 0, y: 0 },
    velocity: { x: speed * Math.cos(angle), y: speed * Math.sin(angle) },
    mass: 1,
  });
  let prev = world.getBody(id).position;
  let time = 0;
  let maxHeight = 0;
  for (let i = 0; i < 5_000_000; i += 1) {
    world.step(dt);
    time += dt;
    const p = world.getBody(id).position;
    maxHeight = Math.max(maxHeight, p.y);
    if (p.y <= 0 && p.y <= prev.y) {
      const f = prev.y === p.y ? 0 : prev.y / (prev.y - p.y);
      return { range: prev.x + f * (p.x - prev.x), time: time - dt + f * dt, maxHeight };
    }
    prev = p;
  }
  throw new Error('projectile did not land');
};

describe('mini-integrator', () => {
  it('matches the analytic range within 1%', () => {
    const { range } = simulate(25, 45, 9.81);
    const expected = analyticRange({ speed: 25, angleDeg: 45, gravity: 9.81 });
    expect(Math.abs(range - expected) / expected).toBeLessThan(0.01);
  });

  it('matches the analytic apex height within 1%', () => {
    const { maxHeight } = simulate(30, 60, 9.81);
    const expected = analyticMaxHeight({ speed: 30, angleDeg: 60, gravity: 9.81 });
    expect(Math.abs(maxHeight - expected) / expected).toBeLessThan(0.01);
  });

  it('is deterministic: identical inputs give identical output', () => {
    expect(simulate(20, 50, 9.81)).toEqual(simulate(20, 50, 9.81));
  });

  it('mass does not affect the trajectory in a vacuum', () => {
    const gravity = { x: 0, y: -9.81 };
    const light = createWorld({ gravity });
    const heavy = createWorld({ gravity });
    const init = (mass: number) => ({ position: { x: 0, y: 0 }, velocity: { x: 5, y: 20 }, mass });
    const a = light.addBody(init(1));
    const b = heavy.addBody(init(1000));
    for (let i = 0; i < 200; i += 1) {
      light.step(1 / 120);
      heavy.step(1 / 120);
    }
    expect(light.getBody(a).position).toEqual(heavy.getBody(b).position);
  });
});
