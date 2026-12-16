---
title: "Suppress duplicate-crate noise in cargo deny and bound verbose Rust build and test output"
applies_when:
  - running cargo deny, cargo audit, or dependency compliance checks in a Rust repository
  - running large Rust test suites or diagnostics in CI or an agent shell
  - writing or updating Rust Justfile recipes, scripts, or verification commands
tags: [rust, cargo-deny, cli-output, ci]
status: settled
---

Keep Rust verification commands high-signal so real failures surface immediately instead of being buried in verbose build or dependency trees.

- Always pass `-L error` to `cargo deny check` so duplicate-version dependency trees do not flood logs while real license, ban, source, and security advisory errors still fail with a non-zero exit code.
- Pass `-q` (or `--quiet`) to broad `cargo test` invocations so passing test lists stay compact while failing assertions and backtraces remain visible.
- Redirect verbose debug tracing (`RUST_LOG=debug` or full backtrace dumps) to a scratch file and inspect only failing spans rather than streaming megabytes to stdout.

**Exception:** Explicitly auditing duplicate crate versions (`cargo deny check bans` at default log level) when cleaning up `Cargo.lock`.
