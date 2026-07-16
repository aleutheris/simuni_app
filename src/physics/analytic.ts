/**
 * Closed-form projectile solution (flat ground, launched from y=0, no drag).
 * Used to verify the integrator (contract test) and to show predicted values in
 * the UI. Kept in `physics` because it is domain math, not rendering or UI.
 */
export interface LaunchParams {
  speed: number; // m/s
  angleDeg: number; // degrees from horizontal
  gravity: number; // m/s^2 (positive magnitude)
}

const toRad = (deg: number): number => (deg * Math.PI) / 180;

export const analyticRange = ({ speed, angleDeg, gravity }: LaunchParams): number =>
  gravity <= 0 ? Infinity : (speed * speed * Math.sin(2 * toRad(angleDeg))) / gravity;

export const analyticMaxHeight = ({ speed, angleDeg, gravity }: LaunchParams): number => {
  if (gravity <= 0) return Infinity;
  const vy = speed * Math.sin(toRad(angleDeg));
  return (vy * vy) / (2 * gravity);
};

export const analyticFlightTime = ({ speed, angleDeg, gravity }: LaunchParams): number =>
  gravity <= 0 ? Infinity : (2 * speed * Math.sin(toRad(angleDeg))) / gravity;
