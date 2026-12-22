---
title: "Define explicit state transitions, Sans-I/O seams, and consistency contracts"
applies_when:
  - introducing or modifying a state machine (FSM), workflow engine, or pipeline stage
  - crossing a sync-to-async or async-to-sync boundary (queues, channels, locks, subprocesses, RPC)
  - designing stateful writers, distributed locks, outbox publishers, or idempotent retries
tags: [fsm, concurrency, async, consistency, contracts]
status: working-rule
---

Make process lifecycles, state transitions, and write-authority handoffs explicit contracts rather than implicit control flow scattered across handlers.

- **Single transition authority & unrepresentable illegal states:** Route all `.state`/`.status` mutations through one transition module with exhaustive `(state, event)` handling and explicit terminal states (`completed`, `failed`, `cancelled`, `timed_out`). Parse boundary inputs into tagged unions rather than structs with loosely coupled optional fields.
- **Sans-I/O determinism seam:** Keep pure FSM transition logic isolated from direct network/disk I/O, wall-clock reads, unseeded RNG, and unordered map iteration so transitions are unit-testable and replayable deterministically.
- **Write authority, fencing & idempotency:** Serialize concurrent writes to the same entity key (per-key mailbox, CAS `version`, or `FOR UPDATE`) instead of unserialized races or a single global mutex; pair correctness-critical distributed locks with monotonic fencing tokens checked at storage; guard at-least-once mutations with deterministic idempotency keys + unique constraints; and use a transactional outbox or single-journal commit instead of separate DB commit + broker publish dual writes.
- **Paired boundary assertions & completeness envelopes:** Enforce key invariants at two independent boundaries (e.g. write + readback) and return explicit `Complete`/`Partial`/`Stale` status rather than failing open on degraded reads.

**Exception:** Single-shot synchronous CLI scripts or stateless CRUD pass-through handlers with no background tasks, queues, or persisted state transitions.
