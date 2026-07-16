import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import { makeFake2DContext } from './fakeCanvas';

// Without globals:true, Testing Library's auto-cleanup isn't registered — do it here
// so each test starts with a fresh DOM.
afterEach(() => {
  cleanup();
});

class ResizeObserverStub {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

const g = globalThis as unknown as {
  ResizeObserver?: unknown;
  requestAnimationFrame?: unknown;
  cancelAnimationFrame?: unknown;
};

g.ResizeObserver ??= ResizeObserverStub;
g.requestAnimationFrame ??= (cb: FrameRequestCallback): number =>
  setTimeout(() => cb(performance.now()), 16) as unknown as number;
g.cancelAnimationFrame ??= (id: number): void => clearTimeout(id);

// jsdom has no real canvas; hand back a call-recording stub so renderer code runs.
if (typeof HTMLCanvasElement !== 'undefined') {
  HTMLCanvasElement.prototype.getContext = (() =>
    makeFake2DContext()) as unknown as HTMLCanvasElement['getContext'];
}
