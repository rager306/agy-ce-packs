# rust-workspace-harness

Prescriptive build, lint, error-handling, and verification rules for Rust workspaces and multi-crate repositories.

## Rules

- `cancel-safe-select-and-drain-contracts.md` — Keep `tokio::select!`/`timeout` loops cancel-safe and isolate side-effecting mutations from client-disconnect drops.
- `crate-scoped-cargo-iteration.md` — Scope `cargo check`, `clippy`, and `test` to affected crates during iteration.
- `quiet-cargo-deny-and-bounded-test-output.md` — Pass `-L error` to `cargo deny` and keep test/build stdout compact.
- `no-blocking-in-async-and-span-propagation.md` — Offload blocking work, avoid sync locks across `.await`, prefer `JoinSet`, and propagate `tracing::Span` across spawned tasks.
- `no-unwrap-or-expect-in-production-paths.md` — Propagate fallible results with typed errors instead of panicking in production paths.
- `minimal-rust-verification-ladder.md` — Pick the lightest verification tool (proptest, Miri, loom/shuttle, sanitizers, Kani/Verus) matching the failure mode.
- `enforce-layer-boundaries-in-workspace.md` — Enforce architectural layer boundaries via Cargo crate separation and `deny.toml` `[bans]` instead of prose conventions.
