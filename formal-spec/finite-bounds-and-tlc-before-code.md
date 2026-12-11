---
title: "Use small finite bounds and run headless TLC before implementing concurrent protocol code"
applies_when:
  - planning or implementing a critical concurrent protocol, consensus/locking loop, or multi-step transaction flow with a `.tla` model
  - modifying an existing `.tla` specification or `.cfg` model configuration
tags: [tlc, tla, verification, formal-spec]
status: working-rule
---

Run TLC model checking before writing or changing the corresponding concurrent implementation, starting with minimal finite bounds so checks finish in seconds:

- Constrain every unbounded domain (IDs, counters, queue lengths, retries) to small finite sets first (for example, `Actors = {A1, A2}`, `MaxItems = 2..3`) and verify `TypeOk` plus core safety invariants before expanding bounds.
- Run TLC directly from the command line (`java -cp tla2tools.jar tlc2.TLC -config Model.cfg Model.tla`, see `research/code-to-tla-and-tlc-cli.md`) rather than assuming an IDE MCP server is available.
- Re-run TLC after every behavioral edit to a `.tla` file; if TLC reports a counterexample trace, treat it as a real specification or design defect until disproven.

**Exception:** Non-behavioral comment/formatting edits, or simple sequential codepaths where unit tests and `proptest` already cover all state transitions without a formal TLA+ model.
