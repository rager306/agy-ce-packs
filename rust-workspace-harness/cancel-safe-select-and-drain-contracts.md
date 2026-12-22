---
title: "Keep tokio::select! loops cancel-safe and isolate side-effecting request drains"
applies_when:
  - writing or reviewing `tokio::select!`, `tokio::time::timeout`, or race loops in Rust
  - sending to channels, writing framed I/O, or acquiring async locks inside a select arm
  - handling client-cancelable HTTP/RPC/WebSocket request streams that mutate state
tags: [rust, tokio, cancel-safety, select, reliability]
status: settled
---

Dropping a Rust future cancels it synchronously at the current `.await` without rolling back prior side effects, causing silent data loss or partial-write corruption inside `select!` and `timeout` loops.

- **Never recreate non-cancel-safe futures inside a `select!` / `timeout` loop:** Avoid polling fresh `mpsc::Sender::send`, `SinkExt::send`, `AsyncWriteExt::write_all`, `AsyncReadExt::read_exact` / `read_to_end`, or `tokio::sync::Mutex::lock` directly inside loop arms. Use two-phase reservation/cursor APIs (`Sender::reserve()` + `Permit::send`, `write_all_buf` with `io::Cursor`) or pin the future outside the loop (`Box::pin` / `tokio::pin!`) and poll `&mut fut`.
- **Protect side-effecting mutations from client disconnect cancellation:** Do not await multi-step state mutations directly on a client-cancelable socket future where disconnect drops the handler mid-mutation; spawn onto a tracked `JoinSet`/worker with orderly drain, and avoid holding `tokio::sync::Mutex` across `.await` during multi-step state updates that leave invalid intermediate states on drop.
- **Verify cancel-safety explicitly:** Add regression tests that drop or time out critical `select!` / pipeline futures mid-flight and assert zero lost items and intact state invariants.

**Exception:** One-shot `select!` / `timeout` expressions outside loops where dropping an abandoned future and its buffered payload is explicitly intended and leaves no corrupted shared state.
