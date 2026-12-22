---
title: "Avoid blocking async executors and propagate tracing spans across spawned Rust tasks"
applies_when:
  - writing or reviewing Tokio or async Rust services, workers, or pipeline stages
  - calling synchronous I/O, SQLite, filesystem, or CPU-heavy code from an async Rust function
  - spawning background tasks (`tokio::spawn`), streams, or channel workers in Rust
tags: [rust, async, tokio, tracing, performance]
status: settled
---

Prevent Tokio worker starvation and broken distributed traces across async task boundaries in Rust workspaces.

- **Never block async worker threads:** Offload synchronous filesystem/DB calls, blocking locks (`std::sync::Mutex` held across work or `.await`), and CPU-bound loops via `tokio::task::spawn_blocking` (or dedicated worker pools) with bounded concurrency.
- **Propagate spans explicitly across spawns and channels:** Plain `tokio::spawn(fut)` detaches from the current `tracing::Span`; always attach context via `tracing::Instrument::instrument(fut, tracing::Span::current())` (or carry explicit span/trace IDs across channel messages) so child task logs remain correlated with the parent request or pipeline run.
- **Use bounded channels and explicit shutdown:** Prefer `tokio::sync::mpsc::channel(cap)` over unbounded channels for pipeline stages, and handle cancellation/shutdown tokens cleanly so spawned tasks never leak on error paths.

**Exception:** Pure synchronous Rust binaries or test fixtures with no async runtime, and sub-millisecond `std::sync::Mutex` critical sections that never cross an `.await` point.
