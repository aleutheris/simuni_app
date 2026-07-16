import { analyticRange, analyticMaxHeight, analyticFlightTime } from '../physics';
import { toLaunchParams } from '../sim';
import type { SimParams, SimStats } from '../sim';

interface Props {
  stats: SimStats;
  params: SimParams;
}

const fmt = (n: number | null, digits = 1): string => {
  if (n === null) return '—';
  if (!Number.isFinite(n)) return '∞';
  return n.toFixed(digits);
};

function Stat(props: { label: string; value: string; unit: string; hint: string }) {
  const { label, value, unit, hint } = props;
  return (
    <div className="stat">
      <span className="stat__label">{label}</span>
      <span>
        <span className="stat__value">{value}</span> {unit}
        <span className="stat__hint"> · {hint}</span>
      </span>
    </div>
  );
}

export function Readout({ stats, params }: Props) {
  const lp = toLaunchParams(params);
  const timeValue = stats.flying ? stats.timeS : stats.flightTimeS;
  return (
    <div className="readout">
      <Stat label="Range" value={fmt(stats.rangeM)} unit="m" hint={`≈ ${fmt(analyticRange(lp))} predicted`} />
      <Stat
        label="Max height"
        value={fmt(stats.maxHeightM)}
        unit="m"
        hint={`≈ ${fmt(analyticMaxHeight(lp))} predicted`}
      />
      <Stat
        label="Flight time"
        value={fmt(timeValue)}
        unit="s"
        hint={`≈ ${fmt(analyticFlightTime(lp))} predicted`}
      />
    </div>
  );
}
