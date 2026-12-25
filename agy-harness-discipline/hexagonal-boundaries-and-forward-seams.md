---
title: "Preserve hexagonal/onion boundaries, anti-corruption forward seams, and anti-bloat discipline"
applies_when:
  - designing, refactoring, or reviewing module boundaries, domain logic, ports, or infrastructure adapters
  - integrating an unstable, evolving, or replaceable external upstream API, storage backend, or protocol
  - proposing a new dependency, crate, extension, or abstraction layer during planning or code review
tags: [architecture, hexagonal, ports-and-adapters, anti-bloat]
status: settled
---

Keep domain cores independent of transport, UI, and storage adapters, isolate unstable upstreams behind thin seams, and reject unjustified dependency weight.

- **Enforce hexagonal/onion directionality:** Domain and core modules must never import infrastructure, transport, CLI, or UI adapters. Adapters depend inward on explicit port traits/interfaces; wire concrete implementations only at composition roots so pipelines flow end-to-end without bypassed ports or disconnected stages.
- **Wrap unstable upstreams behind thin anti-corruption ports (forward seams):** When an external service, schema, or backend may be swapped or upgraded later, translate its raw DTOs and error semantics at the adapter edge instead of leaking vendor types into domain models or downstream callers.
- **Apply an explicit anti-bloat weight gate:** Before introducing a heavy dependency, framework, or generic abstraction, verify that its build time, binary/context weight, and maintenance surface are justified by a concrete current requirement rather than speculative future scale; prefer small, composable, zero- or low-dependency seams.
- **Check intent vs. evidence on boundaries:** Verify declared layer constraints (such as `ARCHITECTURE.md`, ADRs, or `deny.toml`) against actual AST imports so architectural drift is caught before it calcifies.

**Exception:** Throwaway prototypes isolated outside production crates/packages and explicitly marked for deletion.
