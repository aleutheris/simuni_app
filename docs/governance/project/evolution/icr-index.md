# ICR Index

Single source of truth for Interface Change Request status. ICRs are an **append-only audit
log** — never moved, never deleted (`artifact-model.md`). List `Open` requests first. Load
before opening individual ICRs.

## Index

_No ICRs yet._ The PhysicsWorld boundary is still `Proposed`; once it is `Active`, any change to
it is raised here using
`docs/governance/generic/templates/interface-change-request.template.md`.

| ID | Title | Status | Record | Related | Notes |
| --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — |

## Tracking Rules

Keep synchronized with `icr/`. ICRs progress `Open → Approved → Implemented`; `Rejected` and
`Withdrawn` are terminal. Never delete a row; an approved ICR's effect lands in the contract it
modifies.
