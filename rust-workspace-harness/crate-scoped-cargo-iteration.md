---
title: "Scope cargo check, clippy, and test commands to affected crates during iteration before running workspace gates"
applies_when:
  - editing one or a few crates inside a multi-crate Rust workspace
  - debugging Rust compiler errors, clippy warnings, or failing unit tests
  - writing verification steps in a Rust implementation plan or review checklist
tags: [rust, cargo, workspace, verification]
status: settled
---

Iterate on the narrowest affected crate set before paying full-workspace compilation and test costs.

- During active edits, run `cargo check -p <crate>`, `cargo test -p <crate> <filter>`, and `cargo clippy -p <crate> --all-targets -- -D warnings`, fixing all reported diagnostics in one pass before re-running.
- Use read-only `cargo fmt --all -- --check` during iteration, and defer mutating `cargo fmt --all` plus full `--workspace` test and lint gates to commit, PR, or milestone boundaries.
- Do not re-run a clean `--workspace` build between edits that touch only documentation, comments, or isolated unit tests.

**Exception:** Refactors to shared workspace traits, derive macros, or core public types where downstream crate breakage must be checked immediately via `cargo check --workspace`.
