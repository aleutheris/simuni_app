import { describe, it, expect, vi } from 'vitest';
import { createCanvas2DRenderer } from './canvas2dRenderer';
import { makeFake2DContext } from '../test/fakeCanvas';
import type { Scene } from './types';

const scene: Scene = {
  bodies: [{ center: { x: 10, y: 5 }, radius: 1, color: '#fff' }],
  trail: [
    { x: 0, y: 0 },
    { x: 5, y: 4 },
    { x: 10, y: 5 },
  ],
  groundY: 0,
  landing: { x: 20, y: 0 },
};

const renderer = (ctx: ReturnType<typeof makeFake2DContext>) => {
  const canvas = document.createElement('canvas');
  vi.spyOn(canvas, 'getContext').mockReturnValue(ctx as unknown as CanvasRenderingContext2D);
  return createCanvas2DRenderer(canvas);
};

describe('Canvas 2D renderer', () => {
  it('draws ground, trail, ball, and landing without error', () => {
    const ctx = makeFake2DContext();
    renderer(ctx).render(scene);
    expect(ctx.calls).toContain('fillRect'); // background clear
    expect(ctx.calls).toContain('arc'); // ball + landing marker
    expect(ctx.calls.filter((c) => c === 'stroke').length).toBeGreaterThan(1);
  });

  it('resize re-reads the surface without error', () => {
    expect(() => renderer(makeFake2DContext()).resize()).not.toThrow();
  });
});
