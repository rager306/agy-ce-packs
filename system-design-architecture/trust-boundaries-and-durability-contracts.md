---
title: "Enforce trust boundaries, durability semantics, zero-downtime lifecycle, and four-layer contracts"
applies_when:
  - designing or reviewing authentication, authorization, approval flows, secret handling, or agent tool surfaces
  - implementing durable writes, background flushes, audit ledgers, hot-reload, or service restart and upgrade paths
  - defining boundary validation, domain error types, wire schemas, or backward-compatible config migrations
tags: [security, durability, lifecycle, contracts, error-handling]
status: settled
---

Encode trust, durability, and contract evolution boundaries in system structure rather than prose conventions or caller self-attestation.

- **Design trust and authority into the host boundary:** Classify risky actions before execution and trigger deterministic server-side escalation over an out-of-band human channel; never trust a caller-supplied confirmation boolean. Exclude secrets architecturally from untrusted or agent tool arguments and returns. Scope tool availability from `caller_identity x channel` (restrict personal OBO tools to private channels and run background jobs under dedicated service identity). Build script/command permission checks on static capability extraction with fail-closed `is_opaque` handling rather than raw-text regexes, and verify Defense-in-Depth (`>= 2` independent layers and control types).
- **Honor durability, Two Ledgers, and seamless lifecycle semantics:** Acknowledge writes only after data and recovery markers are durable from the owning flush (never from a counter or queue enqueue), apply byte-bounded backpressure, and do not abort accepted writes on client disconnect. Separate immutable content artifacts from append-only governance/trust/verification ledgers (**Two Ledgers**). On long-lived network services, pair graceful drain with listening-socket handoff or manager socket activation so restarts avoid connection-refused windows; for hot-reload, publish hash-keyed immutable versions and swap pointers atomically rather than mutating live state in place. Separate process `exit 0` from verified completion receipts (`cannot_verify` when evidence is missing).
- **Separate error layers and pin immutable contract versions:** Keep four distinct error homes: aggregated boundary input validation, construction invariants in validated newtypes, state-dependent typed error enums for branching, and cross-layer context wrapping. Publish frozen versioned schemas (consumers pin exact versions and never validate against mutable `/current`), and retain golden compatibility fixtures for every shipped configuration format so migrations prove identical behavior.

**Exception:** Single-process offline tools or libraries with no persistent store, network listener, credentials, or external consumers may mark inapplicable server-lifecycle or secret-channel clauses `N/A`.
