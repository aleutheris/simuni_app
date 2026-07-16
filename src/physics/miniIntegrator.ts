/**
 * The initial PhysicsWorld: a minimal, transparent semi-implicit (symplectic)
 * Euler integrator (ADR-260004). Zero dependencies; the math is deliberately
 * visible for teaching. Units are SI throughout. Acceleration is gravity alone,
 * so — correctly — mass does not affect the trajectory in a vacuum.
 */
import type { Vec } from './vec';
import { addScaled } from './vec';
import type {
  BodyId,
  BodyInit,
  BodySnapshot,
  CreateWorld,
  PhysicsWorld,
} from './types';

interface Body {
  position: Vec;
  velocity: Vec;
  mass: number;
  radius: number;
}

export const createWorld: CreateWorld = ({ gravity }) => {
  const bodies: Body[] = [];

  const addBody = (init: BodyInit): BodyId => {
    bodies.push({
      position: { ...init.position },
      velocity: { ...init.velocity },
      mass: init.mass,
      radius: init.radius ?? 0,
    });
    return bodies.length - 1;
  };

  // Semi-implicit Euler: update velocity first, then advance position with the
  // new velocity. More stable under gravity than explicit Euler, one line each.
  const step = (dt: number): void => {
    for (const b of bodies) {
      b.velocity = addScaled(b.velocity, gravity, dt);
      b.position = addScaled(b.position, b.velocity, dt);
    }
  };

  const getBody = (id: BodyId): BodySnapshot => {
    const b = bodies[id];
    return { position: { ...b.position }, velocity: { ...b.velocity } };
  };

  return { addBody, step, getBody } satisfies PhysicsWorld;
};
