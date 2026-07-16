/**
 * Renderer boundary (ADR-260003). The renderer consumes world-space geometry —
 * "draw these bodies at these coordinates" — and owns the world→pixel mapping. It
 * knows nothing about physics, React, or the DOM beyond its own surface, so a
 * WebGL/Three.js 3D renderer can replace the Canvas 2D one behind this surface.
 *
 * Its coordinate type is intentionally its own (not physics' Vec): the renderer is
 * an autonomous module, and `sim` maps physics snapshots into a Scene.
 */
export interface Point {
  x: number; // world metres, +x right
  y: number; // world metres, +y up
}

export interface RenderBody {
  center: Point;
  radius: number; // world metres (visual size)
  color?: string;
}

export interface Scene {
  bodies: RenderBody[];
  trail: Point[]; // world-space polyline of the path so far
  groundY: number; // world y of the ground plane
  landing: Point | null; // landing marker, once the body has landed
}

export interface Renderer {
  render(scene: Scene): void;
  /** Re-read the backing surface size (e.g. after a container resize). */
  resize(): void;
}
