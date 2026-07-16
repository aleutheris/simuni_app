import { describe, it, expect } from 'vitest';
import { Simulation } from './simulation';
import { analyticFlightTime } from '../physics';

const run = (sim: Simulation): void => {
  for (let i = 0; i < 100_000 && sim.getStats().flying; i += 1) sim.advance(1 / 120);
};

describe('Simulation', () => {
  it('starts idle and reports no landing', () => {
    const s = new Simulation().getStats();
    expect(s.flying).toBe(false);
    expect(s.landed).toBe(false);
    expect(s.rangeM).toBeNull();
  });

  it('lands and reports a flight time close to analytic', () => {
    const sim = new Simulation();
    sim.launch({ speed: 20, angleDeg: 45, gravity: 9.81 });
    run(sim);
    const s = sim.getStats();
    expect(s.landed).toBe(true);
    const expected = analyticFlightTime({ speed: 20, angleDeg: 45, gravity: 9.81 });
    expect(Math.abs((s.flightTimeS as number) - expected) / expected).toBeLessThan(0.02);
  });

  it('reset clears state and stops flying', () => {
    const sim = new Simulation();
    sim.launch({ speed: 20, angleDeg: 45, gravity: 9.81 });
    sim.advance(1 / 120);
    sim.reset();
    const s = sim.getStats();
    expect(s.flying).toBe(false);
    expect(s.landed).toBe(false);
    expect(s.timeS).toBe(0);
    expect(sim.getScene(true).trail.length).toBe(1);
  });

  it('a horizontal launch from ground lands almost immediately (range ~ 0)', () => {
    const sim = new Simulation();
    sim.launch({ speed: 20, angleDeg: 0, gravity: 9.81 });
    run(sim);
    const s = sim.getStats();
    expect(s.landed).toBe(true);
    expect(s.rangeM as number).toBeLessThan(1);
  });
});
