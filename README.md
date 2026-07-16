# Simuni

Simuni is a web-based, **educational physics-simulation playground**. The long-term vision: a
place to experiment with objects, physics, robots, electronics, and hardware — learning by
doing, and having fun while at it. It runs in the browser, with no install.

**Status:** early. The first milestone is a small **2D projectile** simulation (throw a ball,
change speed/angle/gravity, watch the arc). Everything else grows incrementally from there.

## Principles

- Start tiny; extend in vertical capability slices.
- **2D first**, architected to shift to **3D**.
- **Client-only** for now (static, deployed to GitHub Pages); a backend may come later, behind
  a clear boundary.
- Transparent, inspectable physics — the point is to *learn* from it.

## Tech (MVP)

TypeScript · React · Vite · Canvas 2D · a custom, swappable physics engine behind a
`PhysicsWorld` boundary. Rationale is in the ADRs (`ADR-260001` … `ADR-260004`).

## Governance

This project is governed by [`docs/governance/`](docs/governance/). Project-specific records
live under [`docs/governance/project/`](docs/governance/project/):

- Project instructions: [`project-instructions.md`](docs/governance/project/project-instructions.md)
- Architecture direction: [`evolution/roadmap.md`](docs/governance/project/evolution/roadmap.md)
- Decisions, requirements, contracts, epics: [`evolution/`](docs/governance/project/evolution/)

Start from [`CLAUDE.md`](CLAUDE.md) or [`docs/governance/README.md`](docs/governance/README.md).

## Develop

Requires Node 20+.

```bash
npm install      # install dependencies
npm run dev      # start the Vite dev server — open the printed URL
npm test         # unit + contract tests (Vitest)
npm run typecheck
npm run build    # static production build → dist/
npm run preview  # serve the production build locally
```

### Structure

- `src/physics/` — the `PhysicsWorld` boundary + the custom mini-integrator (no DOM/UI).
- `src/render/` — the `Renderer` boundary + the Canvas 2D renderer.
- `src/sim/` — the fixed-step loop and `Simulation` orchestration.
- `src/ui/` — React controls, readout, and the canvas host.
- `src/app/` — the app shell.

Dependency direction is `app → ui → sim → {physics, render}`; `physics` and `render` never
import UI. Pushing to `main` builds and publishes to GitHub Pages
(`.github/workflows/deploy.yml`).
