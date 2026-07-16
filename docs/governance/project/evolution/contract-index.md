# Contract Index

Single source of truth for boundary-contract status. Load before opening individual contracts
(index-first rule). Status values and archival: `artifact-model.md`.

## Index

| ID | Title | Status | Record | Related | Notes |
| --- | --- | --- | --- | --- | --- |
| physics-world-contract | PhysicsWorld module boundary | Active | [physics-world-contract.md](contracts/physics-world-contract.md) | ADR-260004, ADR-260003; REQ-QR-260001; EPIC-260001 | Ratified 2026-07-16; implemented + contract-tested. Changes now require an ICR. |

## Tracking Rules

Keep synchronized with `contracts/`. A `Proposed` contract may be revised freely; once `Active`,
changes require an ICR (`framework.md` §3). On a terminal status, move to `contracts/superseded/`
with a tombstone here, per `artifact-model.md`.
