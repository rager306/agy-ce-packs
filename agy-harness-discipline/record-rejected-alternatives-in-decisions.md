---
title: "Record rejected alternatives and rationale in architecture decisions and check them before re-proposing refactors"
applies_when:
  - authoring an ADR, architecture plan, design spec, or docs/solutions record that chooses between competing designs
  - proposing a structural refactor, storage migration, protocol change, or dependency swap in an existing codebase
  - reviewing a PR or plan that re-introduces an abstraction or coupling pattern previously ruled out
tags: [architecture, adr, decisions, rationale, planning]
status: settled
---

Capture not only what was chosen, but what was explicitly rejected and why, so future agents and engineers do not re-litigate closed tradeoffs.

- Every ADR, architectural plan, or durable solution record that makes a non-obvious design choice should name 1–3 rejected alternatives alongside the concrete failure mode or constraint that ruled each one out.
- Before proposing a structural refactor, module boundary change, or dependency swap, scan existing ADRs, `docs/solutions/`, and pack rules for prior decisions touching the same subsystem; if a proposed approach was previously rejected, state what underlying constraint changed before proceeding.
- Keep rejected-alternative entries concise and falsifiable (the specific failure mode, invariant violated, or measured cost), not vague preference statements.

**Exception:** Straightforward local refactors, bug fixes, or mechanical cleanups where no competing architectural direction was evaluated.
