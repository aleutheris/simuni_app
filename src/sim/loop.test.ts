import { describe, it, expect, vi } from 'vitest';
import { startTicker } from './loop';

describe('startTicker', () => {
  it('calls back per frame and stops cleanly', () => {
    vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame'] });
    const frames: number[] = [];
    const ticker = startTicker((dt) => frames.push(dt));

    vi.advanceTimersByTime(20); // one animation frame (~16 ms)
    expect(frames.length).toBeGreaterThanOrEqual(1);

    ticker.stop();
    const afterStop = frames.length;
    vi.advanceTimersByTime(100);
    expect(frames.length).toBe(afterStop); // no further frames once stopped

    vi.useRealTimers();
  });
});
