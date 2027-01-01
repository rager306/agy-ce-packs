# system-design-architecture

System-design and evolutionary-architecture rules for Compound Engineering workflows (`ce-brainstorm`, `ce-plan`, `ce-doc-review`, `ce-work`, `ce-code-review`, `ce-pov`, `ce-compound`): runtime-backed design, trust and durability contracts, and graph-ratcheted architecture fitness.

## Rules

- `data-driven-generalization-and-extensibility.md` — Separate stable engines from declarative profiles, catalogs, and policies via the Rule-of-3 / Anti-Inner-Platform gate, ban config/registry hub bypasses, keep generic cores domain-neutral, and enforce safe-externalization invariants.
- `runtime-backed-design-and-v1-scope.md` — Verify live runtime entrypoints before naming subsystems, enforce the PRD Demotion Rule, gate speculative V1 splits, separate Measured/Proposed/Approved SLOs, and enforce clean diagram views with `Buy / Cost / Evidence`.
- `trust-boundaries-and-durability-contracts.md` — Enforce server-side approval gates, channel-free secrets, identity-scoped tool availability, `ack-means-durable`, Two Ledgers, zero-downtime upgrade/hot-swap safety, and four-layer error/schema evolution.
- `graph-ratcheted-architecture-fitness.md` — Protect architectural boundaries with ratcheted zero-match graph checks (`[TOL]` vs `[NEW]`), `[check]`/`[review]` governance trades, mutation-tested code invariants, and recurring remarks turned into rules with proof.
