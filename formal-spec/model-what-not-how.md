---
title: "Model state transitions and invariants (what) rather than implementation syntax (how)"
applies_when:
  - authoring or reviewing a TLA+ specification or state-machine design for a concurrent system
  - abstracting existing Rust, Go, TypeScript, or C++ concurrency code into a formal model
  - diagnosing TLC state-space explosion caused by overly granular modeling steps
tags: [tla, abstraction, formal-spec, modeling]
status: settled
---

Keep formal specifications at one clean behavioral abstraction level focused on observable state transitions and invariants, not line-by-line code translation:

- Abstract mutex-protected critical sections into a single atomic action unless lock acquisition ordering or deadlock itself is the property under test.
- Represent data structures by their mathematical equivalents (sequences for queues, sets for pools, functions/maps for tables) and use descriptive constant names (`State_Committed`, not `S2`).
- Make every hidden assumption or precondition an explicit guard inside the action rather than relying on implicit caller discipline.
- Reference `research/code-to-tla-and-tlc-cli.md` for standard primitive-to-TLA+ abstraction mappings.

**Exception:** Low-level lock-free algorithms or memory-ordering protocols where intermediate atomic steps are the exact interleavings being verified (and where code-level tools like `loom` or `Miri` also apply).
