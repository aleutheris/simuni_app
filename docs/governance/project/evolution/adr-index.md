# ADR Index

Single source of truth for ADR status. Load this before opening individual ADRs (index-first
rule, `framework.md` §8). Status values and archival: `artifact-model.md`.

## Index

| ID | Title | Status | Record | Related | Notes |
| --- | --- | --- | --- | --- | --- |
| ADR-260001 | Client-only web app on GitHub Pages (no backend yet) | Accepted | [ADR-260001.md](adr/ADR-260001.md) | REQ-CR-260001, REQ-OR-260001; EPIC-260001 | Decided 2026-07-06 |
| ADR-260002 | Frontend stack — React + TypeScript + Vite | Accepted | [ADR-260002.md](adr/ADR-260002.md) | REQ-QR-260001; EPIC-260001 | Decided 2026-07-06 |
| ADR-260003 | Rendering — Canvas 2D now, 3D-ready renderer boundary | Accepted | [ADR-260003.md](adr/ADR-260003.md) | REQ-FR-260001, REQ-QR-260001; EPIC-260001 | Decided 2026-07-06 |
| ADR-260004 | Physics — custom mini-integrator behind swappable PhysicsWorld boundary | Accepted | [ADR-260004.md](adr/ADR-260004.md) | physics-world-contract; REQ-QR-260001; EPIC-260001 | Decided 2026-07-06 |

## Tracking Rules

Keep this index synchronized with `adr/`. Update status as ADRs progress. On a terminal status,
move the file to `adr/superseded/` and keep a tombstone row here, per `artifact-model.md`.
