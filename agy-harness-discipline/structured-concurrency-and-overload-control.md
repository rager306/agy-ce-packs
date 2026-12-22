---
title: "Enforce structured concurrency, bounded queues, and retry budgets"
applies_when:
  - spawning background tasks, worker pools, goroutines, or async subtasks
  - configuring queues, channels, outbound client timeouts, retries, or load shedding
  - diagnosing leaked background tasks, queue backlogs, or retry amplification storms
tags: [concurrency, backpressure, retries, overload, reliability]
status: settled
---

Prevent orphan background tasks, memory collapse under latency spikes, and multi-layer retry storms across concurrent services and pipelines.

- **Structured concurrency (zero orphan spawns):** Bind every spawned background task to a lexical supervision scope (`JoinSet`, `TaskGroup`, `errgroup`, or explicit supervisor) with error propagation and orderly shutdown draining; never drop task handles in fire-and-forget spawns.
- **Bounded queues and concurrency admission:** Never leave internal queues, channels, or per-request fan-out unbounded (by Little's Law, latency spikes amplify queue depth linearly into OOM/FD exhaustion). Enforce explicit queue/semaphore bounds and fast load shedding (HTTP 503 or CoDel/LIFO sojourn-time dropping) under saturation.
- **Calibrated timeouts and single-layer retry token buckets:** Set explicit connect + request timeouts on every outbound RPC/HTTP/DB client. Retry at a single stack layer (never independently across N layers causing k^N amplification) using capped exponential backoff with jitter and a local retry token bucket rather than unbounded retries or untested modal circuit breakers.
- **Isolate fast sync paths from slow async work:** Offload slow I/O, LLM extraction, or background consolidation off synchronous critical paths into dedicated bounded executors.

**Exception:** Short-lived single-threaded batch scripts with no concurrent task spawning, internal queues, or outbound retry loops.
