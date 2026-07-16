# Requirement Index

Single source of truth for requirement status. Load before opening individual records
(index-first rule). IDs are `REQ-XY-YYNNNN`; status values and archival: `artifact-model.md`.

## Index

| ID | Title | Status | Record | Related | Notes |
| --- | --- | --- | --- | --- | --- |
| REQ-FR-260001 | Simulate and visualize 2D projectile motion | Proposed | [REQ-FR-260001.md](requirements/REQ-FR-260001.md) | ADR-260003, ADR-260004; EPIC-260001 | MVP core behavior |
| REQ-FR-260002 | User-adjustable launch parameters and controls | Proposed | [REQ-FR-260002.md](requirements/REQ-FR-260002.md) | ADR-260002; EPIC-260001 | Exact control set open in EPIC-260001 |
| REQ-QR-260001 | Swappable physics and rendering boundaries | Proposed | [REQ-QR-260001.md](requirements/REQ-QR-260001.md) | ADR-260002/3/4; EPIC-260001 | Anchors the boundaries |
| REQ-QR-260002 | Interactive client-side performance, deterministic physics | Proposed | [REQ-QR-260002.md](requirements/REQ-QR-260002.md) | ADR-260004; EPIC-260001 | Fixed step vs. render rate |
| REQ-OR-260001 | Static deployment to GitHub Pages | Proposed | [REQ-OR-260001.md](requirements/REQ-OR-260001.md) | ADR-260001; EPIC-260001 | Repo-subpath base URL |
| REQ-CR-260001 | Fully client-side, no runtime backend dependency | Proposed | [REQ-CR-260001.md](requirements/REQ-CR-260001.md) | ADR-260001; EPIC-260001 | Backend later via ADR+ICR |

## Tracking Rules

Keep synchronized with `requirements/`. `Proposed → Active` on ratification (target: epic Ready).
On a terminal status, move the record to `requirements/superseded/` with a tombstone here, per
`artifact-model.md`.
