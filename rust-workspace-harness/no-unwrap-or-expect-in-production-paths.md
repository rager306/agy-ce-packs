---
title: "Propagate fallible results with typed errors instead of unwrap or expect in non-test Rust code"
applies_when:
  - writing or reviewing non-test Rust library, CLI, server, or MCP handler code
  - parsing untrusted input, files, JSON, network payloads, or environment variables in Rust
  - refactoring error handling or panic paths in Rust crates
tags: [rust, error-handling, panic-safety, reliability]
status: settled
---

Production Rust paths must handle failure explicitly rather than aborting the process on unexpected input or I/O errors.

- Propagate fallible operations with `?`, explicit `Result`/`Option` combinators, or typed domain errors (`thiserror`/`anyhow` at binary boundaries) instead of `.unwrap()`, `.expect()`, `panic!()`, or unchecked slice indexing (`slice[i]`).
- Never unwrap deserialization, filesystem, network, clock, or UTF-8 conversion results in runtime handlers, parsers, or library APIs.
- Where a non-fallible invariant holds statically (such as a hardcoded constant regex or pre-checked non-empty slice), prefer compile-time guarantees (`const`, `OnceLock`) or `.expect("<exact invariant>")` stating why failure is impossible.

**Exception:** Test modules (`#[cfg(test)]`), integration tests under `tests/`, benchmarks, and throwaway examples.
