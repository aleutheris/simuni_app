/**
 * Animation-frame ticker: calls `onFrame(dtSeconds)` once per frame with the real
 * elapsed time. Browser-only (requestAnimationFrame); the Simulation it drives is
 * plain and fully testable without it.
 */
export interface Ticker {
  stop(): void;
}

export const startTicker = (onFrame: (dtSeconds: number) => void): Ticker => {
  let last = performance.now();
  let raf = requestAnimationFrame(function frame(now: number): void {
    // Guard against non-monotonic timestamps (clock adjustments, first frame):
    // elapsed time fed to the simulation is never negative.
    onFrame(Math.max(0, (now - last) / 1000));
    last = now;
    raf = requestAnimationFrame(frame);
  });
  return { stop: () => cancelAnimationFrame(raf) };
};
