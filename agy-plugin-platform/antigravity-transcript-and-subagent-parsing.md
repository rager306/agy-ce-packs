---
title: "Parse Antigravity transcripts using JSON-unwrapped tool args, FIFO GENERIC correlation, and SYSTEM_SDK subagent detection"
applies_when:
  - writing or editing Antigravity transcript parsers, session auditors, or Stop/PreInvocation hooks
  - extracting tool calls, failures, or compaction checkpoints from transcript.jsonl
  - classifying root sessions vs spawned subagents or swarm workers
tags: [antigravity, transcripts, telemetry, subagents]
status: settled
---

Live Antigravity `transcript.jsonl` records differ from generic chat-log formats and evolve across versions; parsers must match the live wire schema and fail safely on transient locks.

- Recognize both `source: "SYSTEM"` and `source: "SYSTEM_SDK"` on line-0 `SYSTEM_MESSAGE` headers when identifying subagent and `/swarm` transcripts so auditors and hooks never misclassify subagents as root sessions.
- Unwrap JSON-encoded string values in `PLANNER_RESPONSE.tool_calls[].args` via `JSON.parse`, correlate tool results across `GENERIC` steps with a FIFO queue, extract failures from structured `status`/`error` fields (excluding `read_file` outputs and timestamp headers), and strip `# Resuming from a compaction` boilerplate from `CHECKPOINT` records before truncation.
- Attach an `EPIPE` error handler to `process.stdout` in streaming CLI scripts, never overwrite persisted hook state on transient read failures (such as Windows file locks), and include live-schema fixtures in unit tests.

**Exception:** Legacy compatibility fixtures in unit tests may test older synthetic shapes alongside a live-schema fixture.
