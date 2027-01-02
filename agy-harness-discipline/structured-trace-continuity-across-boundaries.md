---
title: "Propagate correlation IDs and structured lifecycle telemetry across every process and FSM boundary"
applies_when:
  - designing or modifying background workers, pipelines, queues, or multi-step jobs
  - implementing or refactoring state machines (FSMs), orchestrators, failover/rotation paths, or async task spawners
  - reviewing observability, tracing, error handling, or logging changes for a service, library, or CLI pipeline
tags: [observability, tracing, logging, fsm, telemetry]
status: settled
---

Every process, background job, and state machine must remain reconstructible end-to-end from structured logs and telemetry alone — zero silent failures, zero `stderr`-only blind spots, and zero corrupted or ambiguous events.

- **Route all errors through structured telemetry (no `stderr` bypass or silent swallowing):** Never emit production errors, retry exhaustion, cleanup/purge failures, or budget/lease errors solely via raw `stderr` (`sys.stderr.write`, `console.error`, `eprintln!`, `std.sys.Stdio.eprintln`, `dbg`) outside the CLI or sink adapter itself, and never swallow failures in silent handlers (`except: pass`, `catch {}`, `let _ = ...`, Blood `catch { _ => () }`) without recording a correlated failure event.
- **Model telemetry as a typed boundary/effect in effectful and hexagonal code:** Keep raw I/O effects (`std.sys.Stdio` in Blood, raw stdout/stderr writers in other stacks) out of `core/` and `domain/` modules; pass a narrow structured telemetry port or typed effect (`needs { Telemetry }`) so tests and production sinks capture identical events without blind spots.
- **Preserve and refresh correlation across every boundary and failover:** Propagate explicit correlation context (`run_id`, `trace_id`, `span_id`, `parent_span_id`, `entity_id`) across spawns, queues, IPC/RPC, and subprocesses — and atomically refresh active sink context whenever failover or rotation switches a client, tenant, account, grant, or lease so post-rotation events never log stale IDs.
- **Emit non-overlapping timings, populated `duration_ms`, and distinct terminal outcomes:** Populate `duration_ms` on every completion event, keep stage timers mutually exclusive against wall time, and emit explicit terminal outcome codes separating deliberate pauses/budget halts (`paused_budget`) from real errors (`failed_*`) while preserving error details in `reason_code`.
- **Prevent payload truncation corruption and heartbeat noise floods:** Truncate individual string fields *before* JSON serialization within the full schema budget (never slice serialized JSON mid-token or clip `detail` below stage-timing fields), and emit one canonical wide event per unit of work instead of letting unmeasured heartbeat rows dominate telemetry storage.
- **Enforce mechanically with ratchets:** Back zero-blind-spot telemetry with automated probes/CI checks (e.g., `telemetry-probes.mjs --fail-on-new` or language lints) so new PRs cannot silently re-introduce `stderr` bypasses, swallowed errors, or core `Stdio` leaks.

**Exception:** Pure in-memory leaf helpers with zero I/O, concurrency, or state transitions; ultra-hot tight inner loops where per-iteration logging would distort latency (aggregate counts/timings at the enclosing stage boundary); and explicit best-effort scratch cleanup annotated with an ignore marker and documented failure tolerance.
