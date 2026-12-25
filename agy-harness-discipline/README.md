# agy-harness-discipline

Universal engineering, verification, search/output hygiene, subagent tiering, and longitudinal review rules for agent-assisted repositories.

## Rules

- `verify-e2e-wiring-before-claiming-done.md` — Prove end-to-end wiring from entrypoint to tests before claiming completion.
- `two-stage-verification-loop.md` — Run scoped checks during iteration and full workspace gates once at boundaries.
- `code-health-safeguard-before-ship.md` — Run Code Health safeguards at commit/PR boundaries before review on substantive code changes.
- `code-graph-and-bounded-outputs.md` — Route code navigation across `codebase-memory-mcp` and `repowise`, keep safe `repowise` init flags, and bound exploratory output.
- `explicit-fsm-and-async-contracts.md` — Define single transition authority, Sans-I/O seams, fencing/idempotency, and paired consistency contracts.
- `hexagonal-boundaries-and-forward-seams.md` — Enforce hexagonal/onion port directionality, anti-corruption forward seams for unstable upstreams, and anti-bloat weight discipline.
- `structured-concurrency-and-overload-control.md` — Enforce structured concurrency (zero orphan spawns), bounded queues, calibrated timeouts, and single-layer retry token buckets.
- `structured-trace-continuity-across-boundaries.md` — Propagate correlation IDs and structured lifecycle telemetry across every process and FSM boundary.
- `subagent-tier-and-cache-hygiene.md` — Match subagent model tier to task complexity, pre-schedule `/swarm` waves safely, and keep prompt caches warm.
- `verification-integrity-and-holdout-tests.md` — Reject pseudo-tests and assertion weakening, verify domain semantics/temporal rules before UI, and hand off unanchored candidates.
- `longitudinal-review-artifacts.md` — Store recurring repository reviews under the configured explainer root as manifest + Markdown + JSONL.
- `record-rejected-alternatives-in-decisions.md` — Capture rejected alternatives with concrete rationale in ADRs/plans and check them before re-proposing refactors.
