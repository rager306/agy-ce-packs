---
title: "Verify every user-facing feature across config, entrypoints, runtime wiring, and tests before claiming completion"
applies_when:
  - implementing or wiring a new CLI command, MCP tool, API endpoint, hook, or plugin capability
  - reviewing a PR or diff that introduces a new module, handler, or configuration flag
  - planning multi-unit work that connects storage, core logic, and an external interface
tags: [verification, wiring, architecture, completeness]
status: settled
---

Every new capability must be verified end-to-end along the full **Intent -> Registration -> Runtime Wiring -> Test Proof** chain before work is marked complete.

- Confirm that the new module, handler, flag, or tool is actually registered in live configuration, routing tables, CLI dispatchers, or manifests — not left as an unreferenced helper.
- Exercise the live entrypoint path in automated tests (happy path plus at least one error or boundary path), rather than testing only isolated helper functions in a vacuum.
- When a plan specifies user-facing behavior or external contracts, verify the delivered behavior matches the stated contract and flag any unverified requirement explicitly as `UNVERIFIED`.

**Exception:** Multi-PR staged delivery where an explicit milestone plan defers entrypoint registration to a named follow-up unit, and the current PR description states that the capability is intentionally unwired.
