/**
 * Canvas 2D implementation of the Renderer boundary (ADR-260003). Maps world
 * metres (y-up) to canvas pixels (y-down) at a fixed pixels-per-metre chosen from
 * the surface size so a typical throw fits, then draws the scene. Handles HiDPI.
 */
import type { Point, RenderBody, Renderer, Scene } from './types';

const REFERENCE_WORLD_WIDTH_M = 140; // fit ~this many metres across the canvas
const MARGIN = { left: 56, right: 24, bottom: 44, top: 24 };
const COLORS = {
  bg: '#0f1420',
  grid: '#1b2740',
  ground: '#33507a',
  ball: '#ffd166',
  trail: '#4cc9f0',
  landing: '#ef476f',
  text: '#8496b3',
};

interface Camera {
  ppm: number;
  origin: Point;
  width: number;
  height: number;
}

const pixelRatio = (): number =>
  typeof window !== 'undefined' && window.devicePixelRatio ? window.devicePixelRatio : 1;

const cssSize = (canvas: HTMLCanvasElement): { w: number; h: number } => ({
  w: canvas.clientWidth || 900,
  h: canvas.clientHeight || 500,
});

const computeCamera = (canvas: HTMLCanvasElement): Camera => {
  const { w, h } = cssSize(canvas);
  const ppm = (w - MARGIN.left - MARGIN.right) / REFERENCE_WORLD_WIDTH_M;
  return { ppm, origin: { x: MARGIN.left, y: h - MARGIN.bottom }, width: w, height: h };
};

const worldToPx = (cam: Camera, p: Point): Point => ({
  x: cam.origin.x + p.x * cam.ppm,
  y: cam.origin.y - p.y * cam.ppm,
});

const syncBackingStore = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): void => {
  const ratio = pixelRatio();
  const { w, h } = cssSize(canvas);
  canvas.width = Math.round(w * ratio);
  canvas.height = Math.round(h * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0); // draw in CSS pixels
};

const clear = (ctx: CanvasRenderingContext2D, cam: Camera): void => {
  ctx.fillStyle = COLORS.bg;
  ctx.fillRect(0, 0, cam.width, cam.height);
};

const drawXTicks = (ctx: CanvasRenderingContext2D, cam: Camera, groundPxY: number): void => {
  ctx.fillStyle = COLORS.text;
  ctx.strokeStyle = COLORS.grid;
  ctx.lineWidth = 1;
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  for (let m = 0; m <= REFERENCE_WORLD_WIDTH_M; m += 20) {
    const x = worldToPx(cam, { x: m, y: 0 }).x;
    ctx.beginPath();
    ctx.moveTo(x, groundPxY);
    ctx.lineTo(x, groundPxY + 6);
    ctx.stroke();
    ctx.fillText(`${m} m`, x, groundPxY + 20);
  }
};

const drawGround = (ctx: CanvasRenderingContext2D, cam: Camera, groundY: number): void => {
  const y = worldToPx(cam, { x: 0, y: groundY }).y;
  ctx.strokeStyle = COLORS.ground;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, y);
  ctx.lineTo(cam.width, y);
  ctx.stroke();
  drawXTicks(ctx, cam, y);
};

const drawTrail = (ctx: CanvasRenderingContext2D, cam: Camera, trail: Point[]): void => {
  if (trail.length < 2) return;
  ctx.strokeStyle = COLORS.trail;
  ctx.lineWidth = 2;
  ctx.beginPath();
  trail.forEach((p, i) => {
    const px = worldToPx(cam, p);
    if (i === 0) ctx.moveTo(px.x, px.y);
    else ctx.lineTo(px.x, px.y);
  });
  ctx.stroke();
};

const drawBody = (ctx: CanvasRenderingContext2D, cam: Camera, body: RenderBody): void => {
  const c = worldToPx(cam, body.center);
  const r = Math.max(4, body.radius * cam.ppm);
  ctx.fillStyle = body.color ?? COLORS.ball;
  ctx.beginPath();
  ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
  ctx.fill();
};

const drawLanding = (ctx: CanvasRenderingContext2D, cam: Camera, landing: Point): void => {
  const p = worldToPx(cam, landing);
  ctx.strokeStyle = COLORS.landing;
  ctx.fillStyle = COLORS.landing;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
  ctx.lineTo(p.x, p.y - 16);
  ctx.stroke();
};

export const createCanvas2DRenderer = (canvas: HTMLCanvasElement): Renderer => {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  let camera = computeCamera(canvas);
  syncBackingStore(canvas, ctx);

  const resize = (): void => {
    syncBackingStore(canvas, ctx);
    camera = computeCamera(canvas);
  };

  const render = (scene: Scene): void => {
    clear(ctx, camera);
    drawGround(ctx, camera, scene.groundY);
    drawTrail(ctx, camera, scene.trail);
    if (scene.landing) drawLanding(ctx, camera, scene.landing);
    for (const body of scene.bodies) drawBody(ctx, camera, body);
  };

  return { render, resize };
};
