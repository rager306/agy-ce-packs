# formal-spec

Prescriptive specification, concurrency-modeling, and TLA+ / TLC rules for services, state machines, locks, and distributed protocols. Complements code-level verification (`rust-workspace-harness` / `proptest` / `loom` / `Kani` / `Verus`) by catching contract and race-condition bugs before implementation begins.

## Rules

- `concurrency-outcomes-explicit.md` — Define explicit race outcomes for every concurrent interaction on shared state before implementing code.
- `english-spec-is-source-of-truth.md` — Keep the English behavioral spec as the source of truth and update it before formal models or code when logic changes.
- `model-what-not-how.md` — Model state transitions, atomicity boundaries, and invariants ("what") rather than implementation mechanics ("how").
- `tla-primed-or-unchanged-and-typeok.md` — Require every TLA+ action branch to prime or list every variable in `UNCHANGED`, and define a `TypeOk` invariant.
- `finite-bounds-and-tlc-before-code.md` — Start TLC with small finite bounds and verify safety invariants before writing or changing concurrent code.

## Reference Storage

- `research/code-to-tla-and-tlc-cli.md` — Code-to-TLA+ abstraction mapping, pitfall checklist, and headless `tla2tools.jar` CLI commands (no IDE MCP required).
