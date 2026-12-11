---
title: "Define the exact outcome of every concurrent race on shared state in the specification"
applies_when:
  - specifying a feature where two or more actors can mutate the same resource concurrently
  - designing or reviewing lock, lease, reservation, transaction, queue, or ledger state transitions
  - planning an asynchronous or multi-worker workflow with shared files, databases, or graph state
tags: [concurrency, formal-spec, race-condition, tla]
status: settled
---

Whenever two or more actors can attempt overlapping operations on the same resource (for example, concurrent bookings, parallel worker claims, optimistic SHA-256 writes, or duplicate webhooks), explicitly state the required outcome of the race in the specification before coding:

- Name the conflict resolution policy (strict serialization, compare-and-swap / version rejection, idempotent merge, or winner-takes-all with deterministic tie-breaker).
- State what the losing actor observes (typed retryable error, stale-version conflict, or no-op) and what invariants must hold across partial failures, retries, and crash-restart boundaries.
- If a formal model (TLA+) is used, encode the race explicitly so TLC fails whenever an undefined interleaving violates mutual exclusion, conservation, or monotonicity invariants.

**Exception:** Single-actor sequential scripts, pure read-only queries, and stateless CRUD transforms with no shared mutable state.
