/** Public surface of the `sim` module. */
export { Simulation } from './simulation';
export type { SimStats } from './simulation';
export { startTicker } from './loop';
export type { Ticker } from './loop';
export {
  DEFAULT_PARAMS,
  GRAVITY_PRESETS,
  RANGES,
  FIXED_DT,
  toLaunchParams,
} from './constants';
export type { SimParams, GravityPreset } from './constants';
