# Epic Index

Single source of truth for **epic state** and **priority ordering** (rows in priority order).
Task states live inline in each epic file, not here. States and scoring: `epic-process.md`.
Priority score = `(User value + Urgency + Risk reduction) / Effort`.

## Index

| Priority | ID | Title | State | Record | Score | Related | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | EPIC-260001 | 2D Projectile MVP — throw a ball in the browser | Ready | [EPIC-260001.md](epics/EPIC-260001.md) | 7.0 | ADR-260001..4; REQ-FR/QR/OR/CR-2600xx; physics-world-contract | Ready 2026-07-16; 9 tasks implemented & self-verified (typecheck/tests/build green), In Review. Awaiting implementation-review gate → Done. |

Score detail (EPIC-260001): User value 5, Urgency 5, Risk reduction 4, Effort 2 → (5+5+4)/2 = 7.0.

## Tracking Rules

Keep synchronized with `epics/`. An epic is never archived — a `Done` epic's brief is frozen in
place. Reprioritize periodically; coding begins only when an epic is `Ready`.
