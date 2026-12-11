---
title: "Keep the English behavioral specification as the source of truth for formal models and code"
applies_when:
  - writing or updating a formal TLA+ specification alongside a design doc or RFC
  - resolving a counterexample or error trace produced by TLC model checking
  - modifying protocol behavior or state-machine invariants during implementation or review
tags: [formal-spec, specification, tla, design]
status: settled
---

Treat the plain-English behavioral specification as the single source of truth for system behavior:

- When TLC produces an error trace or review exposes an ambiguity, disambiguate the behavior in the English specification first, then propagate the change down into the TLA+ model and implementation.
- Do not silently patch a TLA+ model or production code to make a check pass while leaving the specification contradictory or silent on the edge case.
- Treat pure prose/formatting edits to the specification as non-behavioral; any change to preconditions, transitions, error states, or invariants requires re-checking the formal model (when present) and updating tests.

**Exception:** Exploratory reverse-engineering spikes modeling legacy undocumented code (`from-source`), provided confirmed findings are back-ported into a tracked specification before production changes ship.
