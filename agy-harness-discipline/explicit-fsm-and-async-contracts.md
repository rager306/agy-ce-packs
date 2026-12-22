---
title: "Define explicit state transitions, terminal states, and sync-async boundary contracts"
applies_when:
  - introducing or modifying a state machine (FSM), workflow engine, or pipeline stage
  - crossing a sync-to-async or async-to-sync boundary (queues, channels, locks, subprocesses, RPC)
  - diagnosing pipeline stalls, deadlocks, orphaned tasks, or dropped work items
tags: [fsm, concurrency, async, contracts, architecture]
status: working-rule
---

Make process lifecycles and sync/async handoffs explicit contracts rather than implicit control flow scattered across handlers.

- **Explicit transitions and terminal states:** Document and enforce valid `from -> to` transitions plus every terminal state (`completed`, `failed`, `cancelled`, `timed_out`) so no task or state can stall indefinitely without a reachable exit.
- **Bounded concurrency and backpressure:** Use bounded queues, semaphores, or explicit concurrency caps at every async handoff; reject or apply backpressure deterministically when downstream consumers saturate instead of accumulating unbounded memory.
- **Cancellation and idempotency contracts:** Specify how cancellation and timeouts propagate across spawned work and ensure retryable boundaries are idempotent or fenced by an explicit token/epoch.
- **Separate sync and async ownership:** Never hide blocking I/O, heavy CPU work, or long-held mutexes inside an async scheduler thread; isolate blocking work behind dedicated executors with explicit timeouts.

**Exception:** Single-shot synchronous CLI scripts with no background tasks, queues, or persisted state transitions.
