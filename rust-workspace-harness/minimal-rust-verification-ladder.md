---
title: "Select the lightest Rust verification tool that proves the target safety or concurrency invariant"
applies_when:
  - adding or changing unsafe Rust blocks, FFI boundaries, or custom memory layouts
  - implementing concurrent state machines, lock-free structures, async coordination, or binary parsers
  - planning verification strategy for high-assurance Rust modules
tags: [rust, verification, unsafe, concurrency, testing]
status: working-rule
---

Match the verification tool to the actual failure mode instead of relying on happy-path unit tests for memory or concurrency bugs — or over-engineering formal proofs for ordinary code.

- Use unit tests plus property-based tests (`proptest`) for pure business logic, parsers, encoders, and round-trip invariants.
- Run **Miri** on `unsafe` blocks, pointer arithmetic, and aliasing-sensitive data structures to catch undefined behavior directly.
- Use deterministic concurrency exploration (`loom` or `shuttle`) for lock-free primitives and multi-task interleavings, sanitizers (`ASan`/`TSan`) for FFI boundaries, and bounded model checking (`Kani`) or deductive proofs (`Verus`) only for small critical kernels with explicit formal specifications.

**Exception:** Safe sequential glue code and straightforward CRUD/CLI wiring where standard unit and integration tests cover all branches.
