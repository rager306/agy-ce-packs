---
title: "Enforce architectural layer boundaries via Cargo crate separation and deny.toml bans instead of Markdown conventions"
applies_when:
  - structuring crates, workspace dependencies, or module boundaries in a multi-crate Rust repository
  - adding a new crate dependency to Cargo.toml across storage, domain, transport, or CLI layers
  - reviewing Rust architecture PRs for cyclic coupling, layer leaks, or forbidden cross-layer imports
tags: [rust, architecture, cargo, boundaries, cargo-deny]
status: settled
---

Encode architectural layering in the compiler and dependency graph so forbidden imports fail deterministically at build or CI time rather than relying on prose guidelines.

- Keep lower layers (such as storage, core domain, or wire schemas) in separate workspace crates that do not depend on higher layers (such as HTTP/RPC transport, CLI entrypoints, or UI adapters), letting `cargo check` reject upward or cyclic dependencies automatically.
- Where a workspace shares external crates or internal layers with strict isolation requirements (for example, forbidding async runtimes, network clients, or heavyweight serializers inside a pure core crate), encode the prohibition in `deny.toml` (`[bans]`) and verify it in CI with `cargo deny check -L error`.
- Document the short rationale for non-obvious crate boundaries or bans in a comment or ADR so agents do not bypass the boundary by moving code into a shared catch-all crate.

**Exception:** Single-crate binaries or prototypes with no multi-layer workspace layout, where Rust module visibility (`pub(crate)`) is sufficient until the crate splits.
