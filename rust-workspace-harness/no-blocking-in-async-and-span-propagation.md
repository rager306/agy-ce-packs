---
title: "Avoid blocking async executors, lock-across-await, and detached Rust spawns"
applies_when:
  - writing or reviewing Tokio or async Rust services, workers, or pipeline stages
  - calling synchronous I/O, SQLite, filesystem, or CPU-heavy code from an async Rust function
  - spawning background tasks (`tokio::spawn`), mutexes, streams, or channel workers in Rust
tags: [rust, async, tokio, tracing, concurrency]
status: settled
---

Prevent Tokio worker starvation, lock deadlocks, orphaned tasks, and broken distributed traces across async task boundaries in Rust workspaces.

- **Never block async worker threads:** Offload short synchronous filesystem/DB calls via `tokio::task::spawn_blocking`, CPU-bound loops via `rayon` (or bounded pools), and persistent blocking loops via dedicated `std::thread::spawn` (never wrap infinite loops in `spawn_blocking`, which exhausts the blocking pool and hangs runtime shutdown).
- **Never hold sync locks across `.await`:** Keep `std::sync::Mutex` / `parking_lot` guards strictly within synchronous non-async helpers; for shared pipelined I/O clients, prefer a dedicated owner task behind a bounded `tokio::sync::mpsc::channel(cap)` over `Arc<tokio::sync::Mutex<_>>`.
- **Use structured `JoinSet` and propagate spans:** Prefer `tokio::task::JoinSet` (aborts/drains children cleanly) over detached `tokio::spawn`, and attach `tracing::Instrument::instrument(fut, tracing::Span::current())` (or carry trace IDs in channel messages) so child task logs remain correlated with the parent run.

**Exception:** Pure synchronous Rust binaries or test fixtures with no async runtime, and sub-millisecond `std::sync::Mutex` critical sections that never cross an `.await` point.
