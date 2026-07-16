import { useCallback, useMemo, useRef, useState } from 'react';
import { Controls } from '../ui/Controls';
import { Readout } from '../ui/Readout';
import { SimCanvas } from '../ui/SimCanvas';
import { DEFAULT_PARAMS, Simulation } from '../sim';
import type { SimParams, SimStats } from '../sim';
import './App.css';

const EMPTY_STATS: SimStats = {
  timeS: 0,
  maxHeightM: 0,
  rangeM: null,
  flightTimeS: null,
  landed: false,
  flying: false,
};

export function App() {
  const simulation = useMemo(() => new Simulation(), []);
  const [params, setParams] = useState<SimParams>(DEFAULT_PARAMS);
  const [showTrace, setShowTrace] = useState(true);
  const [stats, setStats] = useState<SimStats>(EMPTY_STATS);
  const paramsRef = useRef(params);
  paramsRef.current = params;

  const onStats = useCallback((next: SimStats) => setStats(next), []);
  const onLaunch = useCallback(() => simulation.launch(paramsRef.current), [simulation]);
  const onReset = useCallback(() => {
    simulation.reset();
    setStats(EMPTY_STATS);
  }, [simulation]);

  return (
    <div className="app">
      <header className="app__header">
        <h1>Simuni</h1>
        <p>Throw a projectile — set speed, angle, and gravity, then launch.</p>
      </header>
      <main className="app__main">
        <SimCanvas simulation={simulation} showTrace={showTrace} onStats={onStats} />
        <aside className="app__panel">
          <Controls
            params={params}
            onChange={setParams}
            onLaunch={onLaunch}
            onReset={onReset}
            showTrace={showTrace}
            onToggleTrace={setShowTrace}
          />
          <Readout stats={stats} params={params} />
        </aside>
      </main>
      <footer className="app__footer">Simuni · educational physics playground</footer>
    </div>
  );
}
