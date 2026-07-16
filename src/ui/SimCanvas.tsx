import { useEffect, useRef } from 'react';
import { createCanvas2DRenderer } from '../render';
import { Simulation, startTicker } from '../sim';
import type { SimStats } from '../sim';

interface Props {
  simulation: Simulation;
  showTrace: boolean;
  onStats: (stats: SimStats) => void;
}

const STATS_INTERVAL_S = 0.1;

/**
 * Hosts the canvas and runs the animation loop: each frame it advances the
 * simulation and renders it. React re-renders never drive the physics step — the
 * loop reads the latest `showTrace` from a ref (REQ-QR-260001).
 */
export function SimCanvas({ simulation, showTrace, onStats }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const showTraceRef = useRef(showTrace);
  showTraceRef.current = showTrace;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const renderer = createCanvas2DRenderer(canvas);
    const observer = new ResizeObserver(() => renderer.resize());
    observer.observe(canvas);

    let sinceStats = STATS_INTERVAL_S;
    const ticker = startTicker((dt) => {
      simulation.advance(dt);
      renderer.render(simulation.getScene(showTraceRef.current));
      sinceStats += dt;
      if (sinceStats >= STATS_INTERVAL_S) {
        onStats(simulation.getStats());
        sinceStats = 0;
      }
    });
    return () => {
      ticker.stop();
      observer.disconnect();
    };
  }, [simulation, onStats]);

  return <canvas ref={canvasRef} className="sim-canvas" aria-label="Projectile simulation" />;
}
