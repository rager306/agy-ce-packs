---
title: "Gate hooks with calibrated decision models only in gray zones under prefix-stable, fail-safe contracts"
applies_when:
  - integrating a calibrated decision model such as gemini-decision-2 into hooks, watchers, or memory pipelines
  - writing or reviewing v1beta/decisions API clients, prompts, thresholds, or choice criteria
  - designing hybrid deterministic-plus-semantic safety gates or compaction triggers
tags: [antigravity, decision-model, hooks, prompt-cache, security]
status: settled
---

Calibrated decision models complement deterministic rules; they must never replace deterministic security floors, stall hot paths, or bust active session prompt caches.

- **Gray-zone-only gating (`0ms / $0` fast path):** Run deterministic regex, AST, allowlist, or size checks first. Invoke a decision model only on ambiguous gray-zone candidates or detached background workers, and never allow a model to weaken hard deterministic floors (secret/PEM blocks, `denyPaths`/`denyCommands`, `sensitive-file` prompts, or `allowFrom`/`requireTag` sender gates).
- **Prefix stability and single-prefill batching:** Never mutate session model, `/effort`, or system instructions mid-session from hooks (which invalidates the prompt prefix cache). When evaluating multiple questions or items against the same context, batch them into one `v1beta/decisions` request so the input prefill is paid once.
- **Exact wire contract and asymmetric calibration:** For `v1beta/decisions` `choice` questions, pass option maps under `criteria` (never `choices`), use explicit catch-all keys without positional bias (avoid `"none_of_the_above"`), apply cost-asymmetric probability thresholds (lower threshold to block/escalate high-cost hazards, strictly higher threshold to auto-downgrade), require finite non-null confidence and risk scores before downgrading any gate, apply spread-aware low-confidence escalation (fail-safe keep borderline diagnostics/learnings or hold security downgrades when confidence is narrow), and never backfill un-triaged overflow items into execution when triage inspects only a bounded prefix.
- **Bounded deadlines, model fallback cascade, and non-secret shared config:** Clamp request timeouts strictly inside remaining hook headroom, drain response bodies inside the timeout `try/finally` block, and cascade once from `gemini-decision-2` to `gemini-decision-1` on HTTP `404`/`429` only when sufficient deadline headroom remains. Update hook deadline-watchdog fallbacks to the deterministic decision (`force_ask`/`deny`) once deterministic checks complete so timeouts never fail open on flagged calls, and define explicit fallback semantics (fail-closed to `force_ask` on security gates; fail-open to deterministic behavior on productivity hooks). Read shared config (`~/.gemini/config/decision.json` / `~/.omp/agent/decision.json`) via `apiKeyEnv` indirection with optional user-global-only `apiKeyEnvFile` fallback (absolute or `~/...`, `<= 64 KiB`, `0600`, safe no-eval `.env` parser; never loaded from repo-local `.agents/*`) — refuse literal `apiKey` fields and redact secrets before any network I/O.

**Exception:** Offline shadow-evaluation scripts may compare models across full transcripts when explicitly invoked by a human operator outside live hooks.
