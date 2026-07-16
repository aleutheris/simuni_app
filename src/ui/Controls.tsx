import { GRAVITY_PRESETS, RANGES } from '../sim';
import type { SimParams } from '../sim';

interface Props {
  params: SimParams;
  onChange: (next: SimParams) => void;
  onLaunch: () => void;
  onReset: () => void;
  showTrace: boolean;
  onToggleTrace: (value: boolean) => void;
}

interface Range {
  min: number;
  max: number;
  step: number;
}

const decimalsFor = (step: number): number => (step < 0.1 ? 2 : step < 1 ? 1 : 0);

function NumberSlider(props: {
  label: string;
  unit: string;
  value: number;
  range: Range;
  onChange: (v: number) => void;
}) {
  const { label, unit, value, range, onChange } = props;
  return (
    <label className="field">
      <span className="field__label">
        {label}
        <b>
          {value.toFixed(decimalsFor(range.step))} {unit}
        </b>
      </span>
      <input
        type="range"
        min={range.min}
        max={range.max}
        step={range.step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

export function Controls({ params, onChange, onLaunch, onReset, showTrace, onToggleTrace }: Props) {
  const set = (patch: Partial<SimParams>): void => onChange({ ...params, ...patch });
  return (
    <div className="controls">
      <NumberSlider
        label="Speed"
        unit="m/s"
        value={params.speed}
        range={RANGES.speed}
        onChange={(v) => set({ speed: v })}
      />
      <NumberSlider
        label="Angle"
        unit="°"
        value={params.angleDeg}
        range={RANGES.angleDeg}
        onChange={(v) => set({ angleDeg: v })}
      />
      <NumberSlider
        label="Gravity"
        unit="m/s²"
        value={params.gravity}
        range={RANGES.gravity}
        onChange={(v) => set({ gravity: v })}
      />
      <div className="presets">
        {GRAVITY_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            className="preset"
            onClick={() => set({ gravity: preset.value })}
          >
            {preset.label}
          </button>
        ))}
      </div>
      <label className="toggle">
        <input
          type="checkbox"
          checked={showTrace}
          onChange={(e) => onToggleTrace(e.target.checked)}
        />
        Trajectory trace
      </label>
      <div className="actions">
        <button type="button" className="primary" onClick={onLaunch}>
          Launch
        </button>
        <button type="button" onClick={onReset}>
          Reset
        </button>
      </div>
    </div>
  );
}
