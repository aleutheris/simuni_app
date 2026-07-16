import { describe, it, expect, vi } from 'vitest';
import { act, render } from '@testing-library/react';
import { SimCanvas } from './SimCanvas';
import { Simulation } from '../sim';

describe('SimCanvas', () => {
  it('advances the simulation and reports stats while running', () => {
    vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame'] });
    const sim = new Simulation();
    sim.launch({ speed: 20, angleDeg: 45, gravity: 9.81 });
    const onStats = vi.fn();

    render(<SimCanvas simulation={sim} showTrace onStats={onStats} />);
    act(() => {
      vi.advanceTimersByTime(200); // several animation frames
    });

    expect(onStats).toHaveBeenCalled();
    vi.useRealTimers();
  });
});
