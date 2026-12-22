---
title: "Propagate correlation IDs and structured lifecycle telemetry across every process and FSM boundary"
applies_when:
  - designing or modifying background workers, pipelines, queues, or multi-step jobs
  - implementing or refactoring state machines (FSMs), orchestrators, or async task spawners
  - reviewing observability, tracing, or logging changes for a service or CLI pipeline
tags: [observability, tracing, logging, fsm, telemetry]
status: working-rule
---

Every process, background job, and state machine must remain reconstructible end-to-end from structured logs and traces alone without guessing which events belong together.

- **Emit complete lifecycle events:** Log structured start/spawn, state transition (`state_from -> state_to`), retry, cancellation, timeout, and terminal completion/failure records with duration and outcome.
- **Preserve correlation across every boundary:** Propagate explicit correlation context (`run_id`, `trace_id`, `span_id`, and `parent_span_id` where nested) across thread spawns, async tasks, queues, IPC/RPC calls, and subprocess invocations so traces never fracture into orphaned fragments.
- **Export machine-ingestible traces:** Emit structured JSON/OpenTelemetry-compatible spans or events so runtime evidence tools (such as `repowise evidence add traces.json` or OTel collectors) can attribute latency and errors back to exact functions and routes.
- **Audit for logging blind spots:** Verify error returns, early exits, dropped channels, and background cleanup paths emit correlated failure records instead of silently vanishing.

**Exception:** Pure in-memory leaf helper functions with zero I/O, concurrency, or state-machine transitions, and ultra-hot tight inner loops where per-iteration logging would distort latency (aggregate counts/timings at the enclosing stage boundary instead).
